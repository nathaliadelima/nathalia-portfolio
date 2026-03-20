alert("Bem-vindo(a) ao meu portfólio!");

const projetos = [
  {
    titulo: "Sistema de Produtos com Classes",
    tags: ["HTML", "CSS", "JavaScript"],
    descricao:
      "Projeto em JavaScript focado em orientação a objetos, onde criei uma estrutura de produtos e eletrônicos com herança. O sistema permite organizar informações como nome, preço e garantia, além de exibir os dados de forma dinâmica no console.",
    linkProjeto:
      "https://nathaliadelima.github.io/product-system-oop-javascript/",
    linkCodigo:
      "https://github.com/nathaliadelima/product-system-oop-javascript",
  },
  {
    titulo: "Validação Completa de Formulário",
    tags: ["HTML", "CSS", "JavaScript"],
    descricao:
      "Formulário mais completo com validação de nome, e-mail, telefone e senha. Utiliza expressões regulares para garantir que os dados estejam no formato correto antes do envio.",
    linkProjeto:
      "https://nathaliadelima.github.io/form-validation-complete-javascript/",
    linkCodigo:
      "https://github.com/nathaliadelima/form-validation-complete-javascript",
  },

  {
    titulo: "Lista de Tarefas",
    tags: ["HTML", "CSS", "JavaScript"],
    descricao:
      "Aplicação simples de lista de tarefas onde é possível adicionar novos itens dinamicamente na página. Trabalha com manipulação do DOM e interação do usuário.",
    linkProjeto: "https://nathaliadelima.github.io/todo-list-javascript/",
    linkCodigo: "https://github.com/nathaliadelima/todo-list-javascript",
  },

  {
    titulo: "Jogo da Velha",
    tags: ["HTML", "CSS", "JavaScript"],
    descricao:
      "Implementação de um jogo da velha utilizando JavaScript. O usuário pode jogar alternando entre X e O, com possibilidade de reiniciar a partida.",
    linkProjeto: "https://nathaliadelima.github.io/tic-tac-toe-javascript/",
    linkCodigo: "https://github.com/nathaliadelima/tic-tac-toe-javascript",
  },

  {
    titulo: "Sistema de Pedidos de Pizza",
    tags: ["HTML", "JavaScript"],
    descricao:
      "Sistema interativo onde o usuário seleciona sabores de pizza e recebe uma resposta imediata via alert. Trabalha com eventos de clique e funções.",
    linkProjeto:
      "https://nathaliadelima.github.io/pizza-order-system-javascript/",
    linkCodigo:
      "https://github.com/nathaliadelima/pizza-order-system-javascript",
  },

  {
    titulo: "Validação de Formulário",
    tags: ["HTML", "JavaScript"],
    descricao:
      "Formulário com validação de dados utilizando JavaScript. O sistema verifica campos obrigatórios, tamanho do nome e formato de e-mail antes de permitir o envio.",
    linkProjeto: "https://nathaliadelima.github.io/form-validation-javascript/",
    linkCodigo: "https://github.com/nathaliadelima/form-validation-javascript",
  },

  {
    titulo: "Sistema de Veículos",
    tags: ["HTML", "JavaScript"],
    descricao:
      "Aplicação em JavaScript utilizando classes e herança para representar diferentes tipos de veículos, como carros e motos. O projeto demonstra conceitos como reutilização de código e personalização de métodos.",
    linkProjeto:
      "https://nathaliadelima.github.io/vehicle-system-oop-javascript/",
    linkCodigo:
      "https://github.com/nathaliadelima/vehicle-system-oop-javascript",
  },

  {
    titulo: "Lista Interativa de Carros",
    tags: ["HTML", "JavaScript"],
    descricao:
      "Aplicação que percorre uma lista de carros e exibe os nomes um a um com interação do usuário para continuar ou parar. Utiliza estruturas de repetição e lógica condicional.",
    linkProjeto:
      "https://nathaliadelima.github.io/interactive-car-list-javascript/",
    linkCodigo:
      "https://github.com/nathaliadelima/interactive-car-list-javascript",
  },
  {
    titulo: "Saudação Personalizada por Horário",
    tags: ["HTML", "JavaScript"],
    descricao:
      "Sistema que exibe uma saudação personalizada com base no nome do usuário e no horário informado (bom dia, boa tarde ou boa noite).",
    linkProjeto: "https://nathaliadelima.github.io/personalized-greeting-js/",
    linkCodigo: "https://github.com/nathaliadelima/personalized-greeting-js",
  },

  {
    titulo: "Saudação por Idioma",
    tags: ["HTML", "JavaScript"],
    descricao:
      "Aplicação que altera a saudação de acordo com o idioma selecionado pelo usuário, utilizando estruturas condicionais e objetos em JavaScript.",
    linkProjeto: "https://nathaliadelima.github.io/greeting-by-language-js/",
    linkCodigo: "https://github.com/nathaliadelima/greeting-by-language-js",
  },

  {
    titulo: "Calculadora de Desconto",
    tags: ["HTML", "JavaScript"],
    descricao:
      "Sistema que calcula o valor de desconto de um produto com base no preço e na porcentagem informada, exibindo o valor final ao usuário.",
    linkProjeto: "https://nathaliadelima.github.io/discount-calculator-js/",
    linkCodigo: "https://github.com/nathaliadelima/discount-calculator-js",
  },

  {
    titulo: "Layout de Site com Grid",
    tags: ["HTML", "CSS"],
    descricao:
      "Projeto focado em estilização com CSS utilizando grid layout para organizar menu, conteúdo e rodapé de forma estruturada e responsiva.",
    linkProjeto: "https://nathaliadelima.github.io/responsive-layout-css-grid/",
    linkCodigo: "https://github.com/nathaliadelima/responsive-layout-css-grid",
  },

  {
    titulo: "Layout de Portfólio Responsivo",
    tags: ["HTML", "CSS"],
    descricao:
      "Estrutura de página de portfólio utilizando CSS com grid e organização visual em cards, focando em layout moderno e responsividade.",
    linkProjeto:
      "https://nathaliadelima.github.io/responsive-portfolio-layout-css/",
    linkCodigo:
      "https://github.com/nathaliadelima/responsive-portfolio-layout-css",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const colunaEsquerda = document.getElementById("coluna-esquerda");
  const colunaDireita = document.getElementById("coluna-direita");

  projetos.forEach((proj, index) => {
    const article = document.createElement("article");
    article.classList.add("projeto");

    article.innerHTML = `
        <header class="projeto-header">
            <h3>${proj.titulo}</h3>

            <ul class="tags">
                ${proj.tags.map((tag) => `<li>${tag}</li>`).join("")}
            </ul>

            <button class="toggle-btn">▼</button>
        </header>

        <section class="projeto-conteudo">
            <p>${proj.descricao}</p>

            <nav class="botoes">
                <a href="${proj.linkProjeto}" target="_blank" rel="noopener noreferrer">Ver projeto</a>
                <a href="${proj.linkCodigo}" target="_blank" rel="noopener noreferrer">Ver código</a>
            </nav>
        </section>
    `;

    if (index < 7) {
      colunaEsquerda.appendChild(article);
    } else {
      colunaDireita.appendChild(article);
    }
  });

  document.addEventListener("click", (e) => {
    const header = e.target.closest(".projeto-header");

    if (!header) return;

    const projeto = header.parentElement;
    const botao = header.querySelector(".toggle-btn");

    projeto.classList.toggle("ativo");

    botao.textContent = projeto.classList.contains("ativo") ? "▲" : "▼";
  });
});
