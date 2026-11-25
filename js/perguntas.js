/* Banco de perguntas do QuizMaster.
   Para adicionar um tema, crie um novo objeto em TEMAS com id, nome, descricao e perguntas.
   Em cada pergunta, "certa" é o índice da alternativa correta (começando em 0). */

const TEMAS = [
  {
    id: 'web', nome: 'Desenvolvimento web', descricao: 'HTML, CSS e JavaScript',
    perguntas: [
      { p: 'Qual tag HTML cria o maior título da página?', a: ['<title>', '<h1>', '<header>', '<big>'], certa: 1, exp: '<h1> é o título de nível mais alto; <title> aparece só na aba do navegador.' },
      { p: 'Qual propriedade CSS muda a cor do texto?', a: ['font-color', 'text-color', 'color', 'foreground'], certa: 2, exp: 'A propriedade é simplesmente "color".' },
      { p: 'Em JavaScript, qual palavra declara uma constante?', a: ['var', 'let', 'static', 'const'], certa: 3, exp: '"const" cria uma referência que não pode ser reatribuída.' },
      { p: 'O que o método array.push() faz?', a: ['Remove o último item', 'Adiciona itens ao final', 'Ordena o array', 'Junta dois arrays'], certa: 1, exp: 'push() adiciona um ou mais itens ao final e retorna o novo tamanho.' },
      { p: 'Qual valor de display coloca os filhos em linha e permite alinhá-los com justify-content?', a: ['block', 'inline', 'flex', 'table'], certa: 2, exp: 'display: flex ativa o Flexbox.' },
      { p: 'Qual atributo deixa um campo de formulário obrigatório?', a: ['required', 'needed', 'mandatory', 'validate'], certa: 0, exp: 'O atributo booleano "required" impede o envio com o campo vazio.' },
      { p: 'Qual é o resultado de typeof [] em JavaScript?', a: ['"array"', '"list"', '"object"', '"undefined"'], certa: 2, exp: 'Arrays são objetos; para testar use Array.isArray().' },
      { p: 'Para que serve a regra @media no CSS?', a: ['Importar fontes', 'Aplicar estilos conforme o tamanho da tela', 'Inserir vídeos', 'Criar animações'], certa: 1, exp: 'Media queries são a base do design responsivo.' },
      { p: 'Qual método converte um texto JSON em objeto?', a: ['JSON.parse()', 'JSON.stringify()', 'JSON.toObject()', 'Object.from()'], certa: 0, exp: 'parse() lê o texto; stringify() faz o caminho contrário.' },
      { p: 'Qual unidade CSS é relativa ao tamanho da fonte do elemento raiz?', a: ['px', 'em', 'rem', 'vh'], certa: 2, exp: 'rem = root em, baseado no font-size do <html>.' },
      { p: 'Qual evento dispara quando um formulário é enviado?', a: ['click', 'submit', 'send', 'change'], certa: 1, exp: 'O evento "submit" é disparado no elemento <form>.' },
      { p: 'O que o localStorage guarda?', a: ['Arquivos', 'Pares de chave e valor em texto', 'Cookies do servidor', 'Imagens em cache'], certa: 1, exp: 'Ele salva strings por chave e mantém os dados após fechar o navegador.' }
    ]
  },
  {
    id: 'logica', nome: 'Lógica de programação', descricao: 'Algoritmos e raciocínio',
    perguntas: [
      { p: 'Quanto é 7 % 3 (resto da divisão)?', a: ['0', '1', '2', '3'], certa: 1, exp: '7 dividido por 3 dá 2, com resto 1.' },
      { p: 'Qual estrutura repete um bloco enquanto uma condição for verdadeira?', a: ['if', 'while', 'switch', 'return'], certa: 1, exp: 'while executa enquanto a condição continuar verdadeira.' },
      { p: 'Se A = verdadeiro e B = falso, quanto vale A E B?', a: ['Verdadeiro', 'Falso', 'Depende', 'Erro'], certa: 1, exp: 'O "E" só é verdadeiro quando os dois lados são verdadeiros.' },
      { p: 'Qual é o próximo número: 2, 4, 8, 16, ...?', a: ['18', '24', '32', '64'], certa: 2, exp: 'Cada termo é o dobro do anterior.' },
      { p: 'Quantas vezes o laço "para i de 0 até 4" (com 4 incluído) executa?', a: ['3', '4', '5', '6'], certa: 2, exp: 'Os valores são 0, 1, 2, 3 e 4: cinco vezes.' },
      { p: 'Qual é o número binário 1010 em decimal?', a: ['8', '10', '12', '5'], certa: 1, exp: '1×8 + 0×4 + 1×2 + 0×1 = 10.' },
      { p: 'Uma variável booleana pode guardar quais valores?', a: ['Qualquer número', 'Só textos', 'Verdadeiro ou falso', 'Listas'], certa: 2, exp: 'Booleanos têm apenas dois valores possíveis.' },
      { p: 'Numa fila (FIFO), qual item sai primeiro?', a: ['O último que entrou', 'O primeiro que entrou', 'O maior', 'Um aleatório'], certa: 1, exp: 'FIFO = First In, First Out.' },
      { p: 'Numa pilha (LIFO), qual item sai primeiro?', a: ['O último que entrou', 'O primeiro que entrou', 'O menor', 'Um aleatório'], certa: 0, exp: 'LIFO = Last In, First Out, como uma pilha de pratos.' },
      { p: 'Qual é o resultado de NÃO (5 > 3)?', a: ['Verdadeiro', 'Falso', '5', '3'], certa: 1, exp: '5 > 3 é verdadeiro; a negação é falso.' },
      { p: 'Para achar um nome numa lista ordenada, qual busca costuma ser mais rápida?', a: ['Sequencial', 'Binária', 'Aleatória', 'Reversa'], certa: 1, exp: 'A busca binária divide a lista ao meio a cada passo.' }
    ]
  },
  {
    id: 'geral', nome: 'Conhecimentos gerais', descricao: 'Geografia, ciências e mais',
    perguntas: [
      { p: 'Qual é a capital do Brasil?', a: ['Rio de Janeiro', 'São Paulo', 'Brasília', 'Salvador'], certa: 2, exp: 'Brasília é a capital desde 1960.' },
      { p: 'Qual é o maior planeta do Sistema Solar?', a: ['Saturno', 'Júpiter', 'Netuno', 'Terra'], certa: 1, exp: 'Júpiter é o maior planeta do Sistema Solar.' },
      { p: 'Quantos estados tem o Brasil?', a: ['24', '25', '26', '27'], certa: 2, exp: 'São 26 estados, além do Distrito Federal.' },
      { p: 'Qual é a fórmula química da água?', a: ['CO2', 'H2O', 'O2', 'NaCl'], certa: 1, exp: 'Dois átomos de hidrogênio e um de oxigênio.' },
      { p: 'Qual é o maior oceano do planeta?', a: ['Atlântico', 'Índico', 'Pacífico', 'Ártico'], certa: 2, exp: 'O Pacífico é o maior e mais profundo.' },
      { p: 'Quantos minutos tem um dia?', a: ['1.440', '1.240', '3.600', '960'], certa: 0, exp: '24 horas × 60 minutos = 1.440.' },
      { p: 'Qual é a capital do Rio Grande do Sul?', a: ['Caxias do Sul', 'Pelotas', 'Porto Alegre', 'Santa Maria'], certa: 2, exp: 'Porto Alegre é a capital gaúcha.' },
      { p: 'Qual gás as plantas absorvem na fotossíntese?', a: ['Oxigênio', 'Gás carbônico', 'Nitrogênio', 'Hélio'], certa: 1, exp: 'Elas absorvem gás carbônico e liberam oxigênio.' },
      { p: 'Quantos lados tem um hexágono?', a: ['5', '6', '7', '8'], certa: 1, exp: 'Hexa = seis.' },
      { p: 'Em que continente fica o Egito?', a: ['Ásia', 'Europa', 'África', 'Oceania'], certa: 2, exp: 'O Egito fica no nordeste da África.' },
      { p: 'Qual é o ponto de ebulição da água ao nível do mar?', a: ['90 °C', '100 °C', '120 °C', '80 °C'], certa: 1, exp: 'Ao nível do mar a água ferve a 100 °C.' }
    ]
  }
];
