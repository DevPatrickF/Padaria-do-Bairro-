


// Seleciona o formulário pelo id "pedidos" e adiciona um evento quando ele for enviado
document.addEventListener("DOMContentLoaded", () => {
/* O DOMContentLoaded serve justamente para esperar o navegador carregar
 toda a estrutura HTML da página (as tags, os inputs, os botões, etc.) antes de o JavaScript tentar acessar esses elementos. pra n dar nenhum conflito*/

  // === FORM DE PEDIDOS ===
  document.getElementById("pedidos").addEventListener("submit", (e) => {
      e.preventDefault();// Evita que o formulário seja enviado de forma tradicional (recarregando a página)

    // Número da loja no WhatsApp (use o código do país + DDD + número)
    const numeroLoja = "5521965606229";


    // Coletando os valores preenchidos pelo usuário nos campos do formulário
    const nome = document.getElementById("nome").value;                 // Campo de texto "Nome"
    const email = document.getElementById("email").value;               // Campo de email "Email"
    const telefone = document.getElementById("telefone").value;         // Campo de telefone "Telefone"
    const endereco = document.getElementById("endereco").value
    const tipo = document.querySelector("input[name='tipo']:checked").value      // Radio selecionado "Tipo de pedido"
    const quantidade = document.getElementById('quantidade').value;     // Número de unidades
    const dataEntregaInput = document.querySelector("input[name='data_entrega']").value; // Data de entrega
    const observacoes = document.querySelector("textarea[name='observacoes']").value; // Observações adicionais
    

    //mudar valor de data para br

    let dataEntrega1 ="" //Variável que vai guardar a data formatada
    const partes = dataEntregaInput.split("-") //O .split() é um método de string em JS q quebra uma string em partes e retorna essas partes dentro de um array.
    dataEntrega1 = `${partes[2]}/${partes[1]}/${partes[0]}`// Reorganiza para DD/MM/YYYY


    // Monta a mensagem que será enviada para o WhatsApp
    let mensagem = ` *Novo Pedido Especial* \n\n`; // Cabeçalho do pedido com emojis
    mensagem += `*Nome:* ${nome}\n`;                   // Nome do cliente
    mensagem += `*Email:* ${email}\n`;                 // Email do cliente
    mensagem += `*Telefone:* ${telefone}\n`;         // Telefone do cliente
    mensagem += `*Endereço:* ${endereco}\n\n`   //endereço do cliente
    mensagem += `*Pedido:* ${tipo}\n`;                 // Tipo de pedido escolhido
    mensagem += `*Quantidade:* ${quantidade}\n`;       // Quantidade solicitada
    mensagem += `*Data de entrega:* ${dataEntrega1}\n\n`; // Data de entrega
    mensagem += `*Observações:* ${observacoes}\n`;     // Observações adicionais
   

    // Cria a URL do WhatsApp com a mensagem codificada
    const url = `https://wa.me/${numeroLoja}?text=${encodeURIComponent(mensagem)}`; /*encodeURIComponent(mensagem) → transforma caracteres especiais
     (como espaços, acentos, emojis) em formato seguro para URL.*/

    // Abre uma nova aba ou janela do navegador com o WhatsApp Web ou App, já com a mensagem pronta
    window.open(url, "_blank");
})

})//fecha o domcontentload


document.addEventListener("DOMContentLoaded", () => {

//FORM AVALIAÇÃO

  document.getElementById("form-avaliativo").addEventListener("submit", (e) => {
  //Se o formulário existir, adiciona um listener para o evento 'submit'.addEventListener("submit", (e) => {
      e.preventDefault(); // Evita o envio tradicional do form (recarregar a página)


    // Número do WhatsApp (coloque o real da sua loja/empresa)
    const numeroLoja = "5521965606229";

    // Pegar os valores do formulário
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const assunto = document.getElementById("assunto").value;
    const mensagem = document.getElementById("mensagem").value;

    // Montar o texto da mensagem
    let texto = `*Formulário de Avaliação* \n\n`;
    texto += `*Nome:* ${nome}\n`;
    texto += `*Email:* ${email}\n`;
    texto += `*Telefone:* ${telefone}\n`;
    texto += `*Assunto:* ${assunto}\n`;
    texto += `*Mensagem:* ${mensagem}\n`;

    // Criar link do WhatsApp
    const url = `https://wa.me/${numeroLoja}?text=${encodeURIComponent(texto)}`;

    // Abrir no WhatsApp
    window.open(url, "_blank");
})
})




 //FORM FEEDBACK


 // Aguarda o carregamento do HTML antes de rodar o script
document.addEventListener("DOMContentLoaded", () => {
    
    // Seleciona o formulário de feedback
    document.getElementById("form-feedback").addEventListener("submit", (e) => {
        e.preventDefault(); // impede o envio padrão do form (não recarrega a página)

        // Número do WhatsApp da loja
        const numeroLoja = "5521965606229"; // << coloque o número real da padaria aqui (com DDI e DDD) >>
        
        // Coletando os valores do formulário
        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const telefone = document.getElementById("telefone").value;
        const produtoServico = document.getElementById('select').value
        const avaliacao = document.querySelector("input[name='avaliacao']:checked").value
        const comentarios = document.querySelector("textarea").value;

        // Checkboxes                                                                       //condicao  se true :    se false
        const recomendaria = document.querySelectorAll(".termos input[type='checkbox']")[0].checked ? "✅ Sim" : "❌ Não";
        //document.querySelectorAll(".termos input[type='checkbox']") → seleciona todos os checkboxes que estão dentro da <section class="termos">.
        //O [0] pega o primeiro checkbox (no caso, o “👍 Recomendaria?”)
        //É uma propriedade booleana (true ou false).
        //Retorna true se a caixinha estiver marcada, ou false se não estiver.
        //Se o usuário marcou “👍 Recomendaria?”, a variável recomendaria vai receber "✅ Sim".
        const autoriza = document.querySelectorAll(".termos input[type='checkbox']")[1].checked ? "✅ Sim" : "❌ Não";
        //Se não marcou, vai receber "❌ Não".
        //[1] pega o segundo checkbox (o “📰 Autoriza publicação?”).
        /*[0] → primeiro checkbox (Recomendaria).
        [1] → segundo checkbox (Autoriza).
        .checked → verifica se está marcado.
        ? "✅ Sim" : "❌ Não" → define o texto dependendo da marcação.*/

        // Montando a mensagem formatada 
        let mensagem1 = `*Novo Feedback Recebido!*\n\n`;
        mensagem1 += `*Nome:* ${nome}\n`;
        mensagem1 += `*Email:* ${email}\n`;
        mensagem1 += `*Telefone:* ${telefone}\n`;
        mensagem1 += `*Produto/Serviço:* ${produtoServico}\n`;
        mensagem1 += `*Avaliação:* ${avaliacao}\n`;
        mensagem1 += `*Comentários:* ${comentarios}\n`;
        mensagem1 += `*Recomendaria:* ${recomendaria}\n`;
        mensagem1 += `*Autoriza publicação:* ${autoriza}\n`;

        // Criando o link para o WhatsApp
        const url = `https://wa.me/${numeroLoja}?text=${encodeURIComponent(mensagem1)}`;

        // Abre o WhatsApp em nova aba
        window.open(url, "_blank");
    });

})


// FORM CADASTRO

document.addEventListener("DOMContentLoaded", () => {
 document.getElementById("formCadastro").addEventListener("submit", (e) => {
      e.preventDefault(); // evita envio padrão do form

      // Número de destino (coloque o seu número com DDI e DDD)
      const numeroLoja = "5521965606229"; 

      // Pega os valores do formulário
      const nome = document.getElementById("nome").value;
      const email = document.getElementById("email").value;
      const telefone = document.getElementById("telefone").value;
      const endereco = document.getElementById("endereco").value;
      const cep = document.getElementById("cep").value;
    
      // Monta a mensagem                        //outro formato de montar o bloco de criar strings com variaveis
      let mensagem = `*Novo Cadastro*\n  
        *Nome:* ${nome}
        *Email:* ${email}
        *Telefone:* ${telefone}
        *Endereço:* ${endereco}
        *CEP:* ${cep}`; 

      // Link do WhatsApp
      const url = `https://wa.me/${numeroLoja}?text=${encodeURIComponent(mensagem)}`;

      // Abre o WhatsApp
      window.open(url, "_blank");
    })

})
