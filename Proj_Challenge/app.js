//O principal objetivo deste desafio é fortalecer suas habilidades
//em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
let amigos = [];

function adicionarAmigo() {
    let capturarTexto = document.querySelector('input').value;
    if (capturarTexto.trim() === "") {
        alert('Por favor insira o nome');
        limparCampo();
        return;

    } else if (amigos.includes(capturarTexto.trim())) {
        alert('O nome já foi inserido!');
        limparCampo();
        return;
    }
    amigos.push(capturarTexto.trim());
    let amigosAdicionados = document.getElementById('listaAmigos');
    amigosAdicionados.innerHTML = "";

    let ul = document.createElement('ul');
    amigos.forEach(function (nome) {
        let li = document.createElement('li');
        li.textContent = nome;
        ul.appendChild(li);

    });
    amigosAdicionados.appendChild(ul);
    limparCampo();
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert('Nenhum encontrado para sortear');
        return;
    }
    let gerarSorteio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[gerarSorteio];
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = amigoSorteado;

    amigos.splice(gerarSorteio, 1);

    let amigosAdicionados = document.getElementById('listaAmigos');
    amigosAdicionados.innerHTML = "";

    let ul = document.createElement('ul');
    amigos.forEach(function (nome) {
        let li = document.createElement('li');
        li.textContent = nome;
        ul.appendChild(li);

    });
    amigosAdicionados.appendChild(ul);
}

function refazerTeste() {
    amigos = [];
    document.getElementById('listaAmigos').innerHTML = "";
    document.getElementById('resultado').innerHTML = "";
    limparCampo();
}


function limparCampo() {
    capturarTexto = document.querySelector('input');
    capturarTexto.value = '';
}


