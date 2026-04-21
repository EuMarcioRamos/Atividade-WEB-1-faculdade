const adicionar = document.querySelector("#btnAdicionar");
const filme = document.querySelector("#inputFilme");
const nota = document.querySelector("#inputNota");


let listaFilmes = []

function renderizarFilmes(){
    
}

function addFilme(){

    let nomeFilme = filme.value.trim();
    let notaFilme = nota.value;


    let novoFilme = {
        nome : nomeFilme,
        nota : notaFilme
    }

    listaFilmes.push(novoFilme)
}

function remFilme(){
    
}

