let numeroSecreto = Math.floor(Math.random()*100)+1;

let intentos = 0;

console.log("Número secreto:", numeroSecreto);

const input = document.getElementById('numero');
const boton = document.getElementById('boton');
const mensaje = document.getElementById('mensaje');
const contador = document.getElementById('Intentos');
const reiniciar = document.getElementById('reiniciar');

function comprobarNumero() {
    const valor = Number(input.value);
    intentos = intentos+1;
    contador.textContent = intentos;

    if (valor === numeroSecreto) {
        mensaje.textContent = "¡Felicidades, acertaste el número secreto! El número es: "+ numeroSecreto;
        input.disabled = true;
        boton.disabled = true;
        setTimeout(function() { location.reload(); }, 3000);
    }
    else if (valor < numeroSecreto) {
        mensaje.textContent="El número es mas alto";
    }
    else {
        mensaje.textContent="El número es mas bajo";
    }
input.value='';
input.focus();

}
boton.addEventListener('click', comprobarNumero);
