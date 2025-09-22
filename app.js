
let listaAmigos =[];


function agregarAmigo() {
    let amigo= document.getElementById("amigo").value;
    if (amigo === "") {
        alert("Por favor, ingresa un nombre válido.");
        return;
    } else {
        listaAmigos.push(amigo);
        document.getElementById("amigo").value = "";
        actualizarListaAmigos(listaAmigos);
    }
    
}

function actualizarListaAmigos(listaAmigos) {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";
    listaAmigos.forEach(function(amigo) {
        let li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
    
}

function sortearAmigo() {
    if (listaAmigos.length > 0) {
        let numero = Math.floor(Math.random() * listaAmigos.length);
        let ganador = listaAmigos[numero];
        let resultado = document.getElementById("resultado");
        resultado.innerHTML = "El amigo secreto sorteado es: " + ganador;
        document.getElementById("listaAmigos").style.display = "none";
    } else {
        alert("No hay amigos para sortear.");
    }
}