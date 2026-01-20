// Archivo original movido a archived/
// Contenido original copiado para referencia.
// --------- inicio del archivo original ---------
//Uso del DOM (DOcument Object Model) para agregar un manejador de eventos
document.addEventListener('DOMContentLoaded', function() {
    const pantalla = document.getElementById('pantalla');
    const botones = document.querySelector('.btn');
    const calculadora = {
        displayvalue: '0',
        primerOperando: null,
        EsperandoSegundoOperando: false,
        operador: null,
    };
    function actualizarPantalla() { pantalla.value = calculadora.displayvalue; }
    function ManejadordeTeclado(event) { /* ... */ }
    function InsertarDigito(digit) { /* ... */ }
    function InsertarDecimal(dot) { /* ... */ }
    function ManejarOperadores(SiguienteOperador) { /* ... */ }
    const RealizaCalculo = { '/': (a,b)=>a/b, '*':(a,b)=>a*b, '+':(a,b)=>a+b, '-':(a,b)=>a-b, '=':(a,b)=>b };
    function resetcalculadora() { calculadora.displayvalue = '0'; calculadora.primerOperando = null; calculadora.EsperandoSegundoOperando = false; calculadora.operador = null; }
    botones.addEventListener('click', (event) => { /* ... */ });
    document.addEventListener('keydown', ManejadordeTeclado);
    actualizarPantalla();
});
// --------- fin del archivo original ---------
