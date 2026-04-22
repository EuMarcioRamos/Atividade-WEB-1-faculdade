const adicionar = document.querySelector("#btnAdicionar");
const filme = document.querySelector("#inputFilme");
const nota = document.querySelector("#inputNota");
const listaDeFilmes = document.querySelector("#listaFilmes")


let filmes = []

function renderizarFilmes(){
    listaDeFilmes.innerHTML = "";
    let filmesRenderizados = filmes;

    for(let i = 0; i < filmesRenderizados.length; i++){
        const filmeSelecionado = filmesRenderizados[i]

        const li = document.createElement("li");
        const filmeTitulo = document.createElement("div");
        filmeTitulo.classList.add("filme__titulo");
        filmeTitulo.innerText = filmeSelecionado.nome;
        const filmeNota = document.createElement("div");
        filmeNota.classList.add("estrelas");
        filmeNota.innerText = filmeSelecionado.nota;
        const filmeAcoes = document.createElement("div");
        filmeAcoes.classList.add("filme__acoes");
        
        li.appendChild(filmeTitulo);
        li.appendChild(filmeNota);
        li.appendChild(filmeAcoes);

        const btnAssistido = document.createElement("div");
        btnAssistido.classList.add("btn-toggle");
        btnAssistido.innerText = "Assistido";
        const btnRemover = document.createElement("div");
        btnRemover.classList.add("btn-remover");
        btnRemover.innerText = "Remover"

        filmeAcoes.appendChild(btnAssistido);
        filmeAcoes.appendChild(btnRemover);

        listaDeFilmes.appendChild(li);
        li.classList.add("card-filme");
    }

};


adicionar.addEventListener("click", function (){
    let nomeFilme = filme.value.trim();
    let notaFilme = nota.value.trim();

    if(notaFilme > 5){
        notaFilme = 5
    };

    let estrelas = "";
    
    for(let i = 0; i < notaFilme; i ++){
        estrelas = estrelas + "*"
    };

    



    let novoFilme = {
        nome : nomeFilme,
        nota : estrelas
    };

    filmes.push(novoFilme);
    renderizarFilmes();
});


function remFilme(){
    
}

