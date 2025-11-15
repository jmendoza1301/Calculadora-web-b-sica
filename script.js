let pantalla = document.getElementById('pantalla');

function agregar(valor) {
    pantalla.value += valor;
}

// Esta función permite limpiar la pantalla
function limpiar() {
    pantalla.value = '';
}

// Esta función realiza el cálculo de las operaciones basicas en la pantalla
function calcular() {
    try {
        pantalla.value = eval(pantalla.value);
    } catch (error) {
        pantalla.value = 'Error';
    }
}
