const livrosEncontrados = [
    { id: 1, titulo: "O Hobbit", autor: "J.R.R. Tolkien", disponivel: true, capa: "https://m.media-amazon.com/images/I/91M9xPIf10L.jpg" },
    { id: 2, titulo: "1984", autor: "George Orwell", disponivel: false, capa: "https://m.media-amazon.com/images/I/81itQ81rqcL.jpg" },
    { id: 3, titulo: "Dom Casmurro", autor: "Machado de Assis", disponivel: true, capa: "https://m.media-amazon.com/images/I/81v6X238pJL.jpg" },
    { id: 4, titulo: "Duna", autor: "Frank Herbert", disponivel: true, capa: "https://m.media-amazon.com/images/I/81zE42S56as.jpg" }
];


const container = document.getElementById('resultadosBusca');


function exibirLivros(livros) {
    livros.forEach(livro => {
        
        const card = document.createElement('div');
        card.classList.add('card-livro');

        const imagem = document.createElement('img');
        imagem.setAttribute('src', livro.capa);
        
        const titulo = document.createElement('h3');
        titulo.textContent = livro.titulo;

        const autor = document.createElement('p');
        autor.textContent = livro.autor;

        const status = document.createElement('p');
        const botao = document.createElement('button');
        botao.textContent = "Reservar";
        botao.setAttribute('data-id', livro.id);

        
        if (livro.disponivel) {
            status.textContent = "Disponível";
            status.classList.add('status-disponivel');
        } else {
            status.textContent = "Indisponível";
            status.classList.add('status-indisponivel');
            botao.disabled = true;
        }

        botao.addEventListener('click', () => {
            botao.textContent = "Reservado!";
            botao.disabled = true;
            console.log(`Sucesso: O livro "${livro.titulo}" (ID: ${livro.id}) foi reservado.`);
        });

        // Montagem do Card (AppendChild)
        card.appendChild(imagem);
        card.appendChild(titulo);
        card.appendChild(autor);
        card.appendChild(status);
        card.appendChild(botao);

        // Adicionar o card ao container principal
        container.appendChild(card);
    });
}

// 4. Execução inicial
exibirLivros(livrosEncontrados);

// --- Nova função para criar a área de pesquisa via DOM ---
function criarAreaPesquisa() {
    const main = document.querySelector('main');

    // 1. Criar o container da pesquisa
    const pesquisaContainer = document.createElement('div');
    pesquisaContainer.classList.add('pesquisa-container');

    // 2. Criar o campo de input
    const inputPesquisa = document.createElement('input');
    inputPesquisa.setAttribute('type', 'text');
    inputPesquisa.setAttribute('placeholder', 'Digite o nome do livro ou autor...');

    // 3. Criar o botão de busca
    const botaoBusca = document.createElement('button');
    botaoBusca.textContent = "Buscar";
    botaoBusca.classList.add('btn-busca'); // Classe extra para o CSS

    // 4. Montar a estrutura
    pesquisaContainer.appendChild(inputPesquisa);
    pesquisaContainer.appendChild(botaoBusca);

    // 5. Inserir no topo do <main> (antes de tudo que já existe lá)
    main.prepend(pesquisaContainer);
}

// Chamar a função para ela construir a barra na tela
criarAreaPesquisa();