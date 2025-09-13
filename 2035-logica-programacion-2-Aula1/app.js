let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
console.log(numeroSecreto);
//Para buscar escribir Ctr+F 

function asignarTextoElemento(elemento, texto) {
    let titulo = document.querySelector(elemento);
    titulo.innerHTML = texto;
} 

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    console.log(intentos);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento ('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
    //Esto hace que se elimine el atributo desactivar del botón reiniciar del HTML
    document.getElementById ('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroSecreto > numeroDeUsuario) {
            asignarTextoElemento ('p', 'El número secreto es mayor');
        } else {
            asignarTextoElemento ('p', 'El número secreto es menor');
        }
        intentos++;
        limpiarCaja();
    }
        
        return;
} 
//Limpiar espacio donde va el número :D

function limpiarCaja(){
    document.querySelector ('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1; 
    
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else {
    //Si el número generado está en la lista
    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
    }
    else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
        }
    }
}

//Instrucciones para cada vez que se reinicie el juego
function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}
function reiniciarJuego() {
    //Serie de pasos: Limpiar cajar, regresar mensaje intevalo de números, generar número aleatorio
    //desabilitar botón nuevo juego, contador número de intentos
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
    //se utiliza remove para desactivar el botón en cierta condición, se utiliza disabled para volverlo a activar
        //Los arreglos o arrays se utilizan para poner una caja dentro de una caja más grande 
        //console.log(númerosSorteados); para ver tamaño de la lista y elementos
        //Ejemplo Let numerosSorteados = []; para empujar un número ej. numerosSorteados.push(7);        //Let numeros sorteados = []; Todos los arreglos inician con posición 0
        //Para saber el elemento en primera posición console.log(numerosSorteados[0]);
        //El último elemento console.log(numerosSorteados.lenght-1)

}

condicionesIniciales();

