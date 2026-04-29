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

        const btnAssistido = document.createElement("button");
        btnAssistido.classList.add("btn-toggle");
        btnAssistido.innerText = filmeSelecionado.assistido  ? "Desfazer" : "Assistido";
        const btnRemover = document.createElement("button");
        btnRemover.classList.add("btn-remover");
        btnRemover.innerText = "Remover"

        filmeAcoes.appendChild(btnAssistido);
        filmeAcoes.appendChild(btnRemover);

        listaDeFilmes.appendChild(li);
        li.classList.add("card-filme");

        btnRemover.addEventListener("click",function(){
            filmesRenderizados.splice(i, 1)
            renderizarFilmes()
        });

        btnAssistido.addEventListener("click", function(){
            filmeSelecionado.assistido = !filmeSelecionado;
            renderizarFilmes();
        })


            
        

    }

};


adicionar.addEventListener("click", function (){
    let nomeFilme = filme.value.trim();
    let notaFilme = nota.value.trim();

    let aviso = document.querySelector("#mensagem");
    aviso.innerHTML= "";

    if(notaFilme > 5){
        notaFilme = 5
    };

    if(notaFilme === "" || nomeFilme === ""){
        aviso.innerHTML = "A estrelas e nome do filme não podem ficar vazias!"
        return
    }

    let estrelas = "";

    for (let i = 0; i < filmes.length; i++){
        if(filmes[i].nome === nomeFilme){
            aviso.innerHTML = "Esse Filme ja existe!";
            return
        }
    }
    
    for(let i = 0; i < notaFilme; i ++){
        estrelas = estrelas + "*"
    };


    let novoFilme = {
        nome : nomeFilme,
        nota : estrelas,
        assistido : false
    };

    filmes.push(novoFilme);
    renderizarFilmes();
});



