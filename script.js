//AULA 24
// Dados básicos
const nomePadaria = "Padaria do Bairro"; // define o nome da padaria (const: valor imutável)
const endereco = "Rua Central, 123"; // define o endereço da padaria
const telefone = "(21)3051-5153"; // define o telefone de contato

// Exibir no HTML
document.getElementById("dadosPadaria").innerText =
  `${nomePadaria} - ${endereco} - Tel: ${telefone}`; // seleciona o elemento com id 'dadosPadaria' e insere um texto com nome, endereço e telefone






//boas vindas
document.getElementById("entrar").addEventListener("click", () => { // adiciona listener ao botão com id 'entrar'
  let nome = document.getElementById("nomeCliente").value; // pega o valor digitado no input 'nomeCliente'
  if (nome.trim() === "") { // verifica se o campo está vazio (remove espaços nas pontas antes da checagem)
    alert("Digite seu nome!"); // se vazio, mostra alerta pedindo o nome
    return; // interrompe a execução da função
  }
  document.getElementById("mensagem").innerText = `Bem-vindo(a), ${nome}!`; // exibe a mensagem de boas-vindas no elemento com id 'mensagem'
}); // fim do listener do botão 'entrar'


//carrinho


// Declara um array vazio que vai guardar cada item comprado (nome e preço).
let carrinho = [];

// Guarda o valor total da compra. Começa em 0.
let totalCarrinho = 0;

// Seleciona TODOS os botões que têm a classe .comprar (um NodeList tipo um array de elementos).
document.querySelectorAll(".comprar").forEach(btn => { //forEach vai percorrer cada elemento dessa lista
  //Nesse caso, cada elemento é um botão, e o parâmetro btn representa um desses botões dentro do loop.
  //Ou seja: Na 1ª volta, btn é o primeiro botão com classe comprar. Na 2ª volta, btn é o segundo botão com classe comprar. E assim por diante.
  // Para cada botão encontrado, adiciona um "escutador" de clique.
  btn.addEventListener("click", () => {
    // Lê diretamente do HTML (atributos data-*) o nome do produto...
    let produto = btn.dataset.produto;  // equivale a ler data-produto="..."

    // ...e o preço. dataset.preco vem como string; parseFloat converte para número.
    // IMPORTANTE: o valor em data-preco deve usar ponto como separador decimal (ex: "15.00").
    let preco = parseFloat(btn.dataset.preco); // equivale a ler data-preco="..."

    // Adiciona o item no array do carrinho como um objeto { nome, preco }.
    carrinho.push({produto, preco});

    // Soma o preço do item ao total acumulado.
    totalCarrinho += preco;

    // Cria um <li> para mostrar o item na lista do carrinho (na UL).
    let li = document.createElement("li");

    // Define o texto do <li> com nome e preço formatado com 2 casas decimais.
    li.textContent = `${produto} - R$ ${preco.toFixed(2)}`;

    // Insere o <li> na <ul id="listaCarrinho"> do HTML.
    document.getElementById("listaCarrinho").appendChild(li);

    // Atualiza o total exibido no <span id="totalCarrinho"> com 2 casas.
    document.getElementById("totalCarrinho").innerText = totalCarrinho.toFixed(2);
  });
});


// Seleciona o botão "Limpar Carrinho" e escuta o clique.
document.getElementById("removerTodos").addEventListener("click", () => {
  // Esvazia o array (remove todos os itens).
  carrinho = [];

  // Zera o total.
  totalCarrinho = 0;

  // Limpa visualmente a lista no HTML (remove todos os <li>).
  document.getElementById("listaCarrinho").innerHTML = "";

  // Atualiza o total mostrado para 0.00.
  document.getElementById("totalCarrinho").innerText = "0.00";
});


// nao fazer nada aqui
let produto = {
  nome: "Bolo de Chocolate", // nome do produto
  preco: 15, // preço do produto
  estoque: 10 // quantidade em estoque
}; // define um objeto 'produto' com propriedades nome, preco e estoque

let cliente = {
  nome: "Carla", // nome do cliente
  telefone: "21988887777", // telefone do cliente
  pontos: 20 // pontos de fidelidade do cliente
}; // define um objeto 'cliente' com nome, telefone e pontos

let pedido = {
  cliente: cliente.nome, // referencia o nome do cliente para o pedido
  itens: [produto], // lista de itens (aqui contendo o objeto 'produto' criado acima)
  total: produto.preco, // total do pedido (aqui simplificado como preço do único item)
  status: "Em preparo" // status atual do pedido
}; // cria um objeto 'pedido' que representa um pedido simples

console.log(pedido); // imprime o objeto 'pedido' no console para depuração/visualização








// função genérica para calcular um item
function calcularItem(nome, preco, idInput, idResultado) { 
  // Declaração da função `calcularItem` que recebe:
  // `nome` (string) — nome do produto,
  // `preco` (number) — preço unitário,
  // `idInput` (string) — id do input onde o usuário coloca a quantidade,
  // `idResultado` (string) — id do elemento onde será exibido o resultado.

  let qtd = parseInt(document.getElementById(idInput).value) 
  // Pega o elemento do DOM com id `idInput` e lê seu `.value` (uma string).
  // `parseInt(...)` tenta converter essa string para inteiro.
  // Se a conversão falhar (retorna NaN, que é false), o `|| 0` garante que `qtd` seja 0.
  // Observação: se o elemento não existir, `document.getElementById(idInput)` dará `null`
  // e acessar `.value` causará um erro — seria bom checar se o elemento existe.
  // Também: se permitir decimais, usar `parseFloat` ou `Number()` em vez de `parseInt`.
  // E é recomendável passar radix: `parseInt(..., 10)`.

  // Se não for número ou for menor ou igual a zero, sai da função
  if (isNaN(qtd) || qtd <= 0) { 
       return; //nao acontece nada
}

  let subtotal = qtd * preco;
  // Calcula o subtotal multiplicando a quantidade pelo preço unitário.
  // Coerção: se `preco` for string numérica, JS tenta converter; melhor garantir que `preco` seja number.

  // regra de desconto apenas para pão
  let desconto = (nome === "Pão" && qtd > 5) ? subtotal * 0.1 : 0;  //se for verdade multiplica por 0.1 que equivale 10%, se false por 0 que nao da nada
  // Calcula o desconto usando operador ternário:
  // Se `nome` for exatamente "Pão" (comparação case-sensitive e acento importante)
  // e `qtd` for maior que 5, então desconto = 10% do subtotal (`subtotal * 0.1`).
  // Caso contrário, desconto = 0.
  // Observação: cuidado com correspondência exata de strings ("Pão" ≠ "pão").
  // Se quiser tolerância, normalize: `nome.toLowerCase() === 'pão'` (atenção ao acento).

  let total = subtotal - desconto;
  // Subtrai o desconto do subtotal para obter o total final.

  let taxaEntrega = 5.00 //taxa de entrega aula26

  let totalComTaxa = total + taxaEntrega //taxa de entrega com produto aula 26

  document.getElementById(idResultado).innerText =
    `${nome}: ${qtd} x R$ ${preco.toFixed(2)} = R$ ${subtotal.toFixed(2)} | Desconto: R$ ${desconto.toFixed(2)} | Total: R$ ${total.toFixed(2)} | Taxa de Entrega R$ ${taxaEntrega} | Total com Entrega: R$ ${totalComTaxa.toFixed(2)}` ;
  // Seleciona o elemento com id `idResultado` e atualiza seu `innerText` com uma string formatada.
  // Usa template literal (``) e `${...}` para inserir valores calculados.
  // `toFixed(2)` formata números com duas casas decimais (retorna string).
  // `innerText` é seguro contra injeção de HTML (exibe texto puro).
  // Novamente: se o elemento `idResultado` não existir, isso dará erro — valdar os elementos é importante.
}








  // Pega o elemento <button> cujo id é "btnTopo" e armazena na constante btnTopo aula 24 
  const btnTopo = document.getElementById('btnTopo');

  // Adiciona um "ouvinte" que executa a função quando o botão for clicado
  btnTopo.addEventListener('click', () => {
    // Rola a janela para a posição x=0, y=0 — ou seja, vai para o topo da página
    // Esta versão é instantânea (sem animação)
    window.scrollTo(0, 0);
  }); // fecha o addEventListener




  //formulario de pedidos.












