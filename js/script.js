/* QuizMaster — lógica do jogo. As perguntas ficam em js/perguntas.js */

const $ = (s) => document.querySelector(s);
const escapar = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Mostra trechos de código (como <h1>) com destaque, sempre escapados
const formatar = (t) => escapar(t).replace(/(&lt;[^&]+&gt;|\b\w+\(\)|\btypeof \[\])/g, '<code>$1</code>');
const PONTOS_BASE = 100, BONUS_MAX = 50, CIRC = 163.4;

const banco = {
  ler() { try { return JSON.parse(localStorage.getItem('quizmaster_ranking')) || []; } catch { return []; } },
  salvar(v) { try { localStorage.setItem('quizmaster_ranking', JSON.stringify(v)); } catch { /* sem storage */ } }
};

const jogo = { tema: null, perguntas: [], i: 0, pontos: 0, respostas: [], tempo: 20, restante: 20, timer: null, nome: '' };

function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function mostrar(id) {
  document.querySelectorAll('.tela').forEach((t) => { t.hidden = t.id !== id; t.classList.toggle('ativa', t.id === id); });
  window.scrollTo({ top: 0 });
}

// ---------- Início ----------
$('#temas').innerHTML = TEMAS.map((t, i) => `
  <label class="tema"><input type="radio" name="tema" value="${t.id}" ${i === 0 ? 'checked' : ''}>
    <span><b>${t.nome}</b><small>${t.descricao} · ${t.perguntas.length} perguntas</small></span></label>`).join('');

function renderRanking() {
  const r = banco.ler();
  $('#ranking').innerHTML = r.length ? r.map((x) => `<li><span>${escapar(x.nome)} <small>· ${escapar(x.tema)}</small></span><b>${x.pontos} pts</b></li>`).join('')
    : '<li class="nada">Ninguém jogou ainda. Seja o primeiro!</li>';
}

try { $('#nome').value = localStorage.getItem('quizmaster_nome') || ''; } catch { /* sem storage */ }

$('#form-inicio').addEventListener('submit', (e) => {
  e.preventDefault();
  jogo.nome = $('#nome').value.trim() || 'Jogador';
  try { localStorage.setItem('quizmaster_nome', jogo.nome); } catch { /* sem storage */ }
  iniciar();
});

function iniciar() {
  const temaId = document.querySelector('input[name="tema"]:checked').value;
  const qtd = Number(document.querySelector('input[name="qtd"]:checked').value);
  jogo.tema = TEMAS.find((t) => t.id === temaId);
  jogo.tempo = Number(document.querySelector('input[name="tempo"]:checked').value);
  // Sorteia as perguntas e embaralha as alternativas de cada uma
  jogo.perguntas = embaralhar(jogo.tema.perguntas).slice(0, qtd).map((q) => {
    const ordem = embaralhar(q.a.map((_, k) => k));
    return { ...q, a: ordem.map((k) => q.a[k]), certa: ordem.indexOf(q.certa) };
  });
  Object.assign(jogo, { i: 0, pontos: 0, respostas: [] });
  $('#pontos').textContent = 0;
  $('#tema-atual').textContent = jogo.tema.nome;
  mostrar('tela-pergunta');
  mostrarPergunta();
}

// ---------- Pergunta ----------
function mostrarPergunta() {
  const q = jogo.perguntas[jogo.i];
  $('#contagem').textContent = `${jogo.i + 1}/${jogo.perguntas.length}`;
  $('#barra').style.width = `${(jogo.i / jogo.perguntas.length) * 100}%`;
  $('#pergunta').innerHTML = formatar(q.p);
  $('#opcoes').innerHTML = q.a.map((alt, k) => `<button class="opcao" data-k="${k}"><span class="letra">${'ABCD'[k]}</span><span>${formatar(alt)}</span></button>`).join('');
  $('#feedback').className = 'feedback'; $('#feedback').innerHTML = '';
  $('#proxima').hidden = true;
  jogo.restante = jogo.tempo;
  jogo.inicio = performance.now();
  atualizarRelogio();
  clearInterval(jogo.timer);
  jogo.timer = setInterval(() => {
    jogo.restante--;
    atualizarRelogio();
    if (jogo.restante <= 0) responder(null);
  }, 1000);
  $('#opcoes .opcao').focus();
}

function atualizarRelogio() {
  $('#segundos').textContent = Math.max(0, jogo.restante);
  $('#arco').style.strokeDashoffset = CIRC * (1 - Math.max(0, jogo.restante) / jogo.tempo);
  $('.relogio').classList.toggle('alerta', jogo.restante <= 5);
}

function responder(k) {
  clearInterval(jogo.timer);
  const q = jogo.perguntas[jogo.i];
  const segundos = Math.min(jogo.tempo, (performance.now() - jogo.inicio) / 1000);
  const acertou = k === q.certa;
  const ganhos = acertou ? PONTOS_BASE + Math.round(BONUS_MAX * (1 - segundos / jogo.tempo)) : 0;
  jogo.pontos += ganhos;
  jogo.respostas.push({ q, k, acertou, segundos, ganhos });

  document.querySelectorAll('.opcao').forEach((b) => {
    const n = Number(b.dataset.k);
    b.disabled = true;
    if (n === q.certa) b.classList.add('certa');
    else if (n === k) b.classList.add('errada');
    else b.classList.add('apagada');
  });
  $('#pontos').textContent = jogo.pontos;
  const fb = $('#feedback');
  fb.className = `feedback ${acertou ? 'ok' : 'nok'}`;
  fb.innerHTML = `${acertou ? `Acertou! +${ganhos} pontos` : k === null ? 'Tempo esgotado!' : 'Resposta errada.'}<small>${formatar(q.exp)}</small>`;
  $('#proxima').textContent = jogo.i + 1 < jogo.perguntas.length ? 'Próxima pergunta' : 'Ver resultado';
  $('#proxima').hidden = false;
  $('#proxima').focus();
}

$('#opcoes').addEventListener('click', (e) => {
  const b = e.target.closest('.opcao'); if (!b || b.disabled) return;
  responder(Number(b.dataset.k));
});
// Teclas A, B, C, D ou 1-4 respondem; Enter avança
document.addEventListener('keydown', (e) => {
  if ($('#tela-pergunta').hidden || e.target.matches('input')) return;
  const mapa = { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 };
  const k = mapa[e.key.toLowerCase()];
  if (k !== undefined && $('#proxima').hidden) responder(k);
});
$('#proxima').addEventListener('click', () => {
  jogo.i++;
  if (jogo.i < jogo.perguntas.length) mostrarPergunta(); else finalizar();
});

// ---------- Resultado ----------
function finalizar() {
  $('#barra').style.width = '100%';
  const total = jogo.perguntas.length;
  const acertos = jogo.respostas.filter((r) => r.acertou).length;
  const pct = Math.round((acertos / total) * 100);
  const media = jogo.respostas.reduce((s, r) => s + r.segundos, 0) / total;

  $('#res-pontos').textContent = jogo.pontos;
  $('#res-acertos').textContent = `${acertos}/${total}`;
  $('#res-pct').textContent = `${pct}%`;
  $('#res-tempo').textContent = `${media.toFixed(1).replace('.', ',')}s`;
  $('#res-frase').textContent = pct === 100 ? `Gabaritou, ${jogo.nome}!` : pct >= 70 ? `Mandou bem, ${jogo.nome}!` : pct >= 40 ? `Bom treino, ${jogo.nome}. Dá pra melhorar!` : `Não desanime, ${jogo.nome}. Tente de novo!`;
  $('#revisao').innerHTML = jogo.respostas.map((r) => `
    <li class="${r.acertou ? 'ok' : 'nok'}"><b>${formatar(r.q.p)}</b>
      <small>${r.k === null ? 'Sem resposta' : `Sua resposta: ${formatar(r.q.a[r.k])}`}${r.acertou ? '' : ` · Certa: ${formatar(r.q.a[r.q.certa])}`}</small></li>`).join('');

  const ranking = banco.ler();
  ranking.push({ nome: jogo.nome, tema: jogo.tema.nome, pontos: jogo.pontos, data: Date.now() });
  ranking.sort((a, b) => b.pontos - a.pontos);
  banco.salvar(ranking.slice(0, 5));
  renderRanking();
  mostrar('tela-resultado');
}

$('#jogar-de-novo').addEventListener('click', iniciar);
$('#voltar').addEventListener('click', () => mostrar('tela-inicio'));

renderRanking();
