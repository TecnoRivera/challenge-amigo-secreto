// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = []

function limpiarCaja() {
    document.querySelector("#amigo").value = '';
}

function agregarAmigo() {
    let nombre = document.getElementById('amigo').value;
    if(nombre.length === 0){
        alert("Por favor, inserte un nombre");
    }else{
        amigos.push(nombre);
        actualizarListaAmigos();
    }
    limpiarCaja();
}

function actualizarListaAmigos() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
    for(let i = 0;i < amigos.length;i++){
        let li = document.createElement('li');
        li.textContent = `${amigos[i]}`;
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    let resultado = document.getElementById('resultado');
    if(amigos.length === 0){
        alert("No hay amigos disponibles en la lista");
    }else{
        let idx = Math.floor(Math.random()*amigos.length)
        let li = document.createElement('li');
        li.textContent = `${amigos[idx]}`;
        resultado.append(li);
        const disabled = document.getElementById('sorteo');
        disabled.setAttribute('disabled', 'true');
    }
}

