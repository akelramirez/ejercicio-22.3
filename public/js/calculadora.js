// Uso del DOM para agregar un manejador de eventos
document.addEventListener('DOMContentLoaded', function() {
    const pantalla = document.getElementById('pantalla');
    const botones = document.querySelector('.btn');
    const calculadora = {
        displayvalue: '0',
        primerOperando: null,
        EsperandoSegundoOperando: false,
        operador: null,
    };

    function actualizarPantalla() {
        pantalla.value = calculadora.displayvalue;
    }

    function ManejadordeTeclado(event) {
        if (event.key >= 0 && event.key <= 9) {
            InsertarDigito(event.key);
        } else if (event.key === '.') {
            InsertarDecimal(event.key);
        } else if (event.key === '=' || event.key === 'Enter') {
            ManejarOperadores(calculadora.Operador);
        } else if (event.key === '+' || event.key === '-' || event.key === '*' || event.key === '/') {
            ManejarOperadores(event.key);
        } else if (event.key === 'Escape') {
            resetcalculadora();
        }
        actualizarPantalla();
    }

    function InsertarDigito(digit) {
        if (calculadora.EsperandoSegundoOperando === true) {
            calculadora.displayvalue = digit;
            calculadora.EsperandoSegundoOperando = false;
        } else {
            calculadora.displayvalue = calculadora.displayvalue === '0' ? digit : calculadora.displayvalue + digit;
        }
    }

    function InsertarDecimal(dot) {
        if (!calculadora.displayvalue.includes(dot)) {
            calculadora.displayvalue += dot;
        }
    }

    function ManejarOperadores(SiguienteOperador) {
        const { primerOperando, displayvalue, operador } = calculadora;
        const inputValue = parseFloat(displayvalue);

        if (operador && calculadora.EsperandoSegundoOperando) {
            calculadora.operador = SiguienteOperador;
            return;
        }
        if (primerOperando == null) {
            calculadora.primerOperando = inputValue;
        } else if (operador) {
            const currentValue = primerOperando || 0;
            const result = RealizaCalculo[operador](currentValue, inputValue);
            calculadora.displayvalue = String(result);
            calculadora.primerOperando = result;
        }

        calculadora.EsperandoSegundoOperando = true;
        calculadora.operador = SiguienteOperador;
    }

    const RealizaCalculo = {
        '/': (primerOperando, SegundoOperando) => primerOperando / SegundoOperando,
        '*': (primerOperando, SegundoOperando) => primerOperando * SegundoOperando,
        '+': (primerOperando, SegundoOperando) => primerOperando + SegundoOperando,
        '-': (primerOperando, SegundoOperando) => primerOperando - SegundoOperando,
        '=': (primerOperando, SegundoOperando) => SegundoOperando,
    };

    function resetcalculadora() {
        calculadora.displayvalue = '0';
        calculadora.primerOperando = null;
        calculadora.EsperandoSegundoOperando = false;
        calculadora.operador = null;
    }

    botones.addEventListener('click', (event) => {
        const { target } = event;
        const { value } = target;

        if (!target.matches('button')) {
            return;
        }

        switch (value) {
            case '+':
            case '-':
            case '*':
            case '/':
            case '=':
                ManejarOperadores(value);
                break;
            case '.':
                InsertarDecimal(value);
                break;
            case 'clear':
                resetcalculadora();
                break;
            default:
                InsertarDigito(value);
        }
        actualizarPantalla();
    });

    document.addEventListener('keydown', ManejadordeTeclado);
    actualizarPantalla();
});
