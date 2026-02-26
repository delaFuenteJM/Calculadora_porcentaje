let monto = getElementById('monto');
let porcentaje = getElementById('porcentaje');
let resultado = getElementById('resultado');
let calcular = getElementById('calcular');

calcular.addEventListener('click', () => {
    let montoValue = parseFloat(monto.value);
    let porcentajeValue = parseFloat(porcentaje.value);

    if (isNaN(montoValue) || isNaN(porcentajeValue)) {
        resultado.innerHTML = '<p>Por favor, ingresa valores válidos.</p>';
        return;
    }

    let totalCobrar = montoValue + (montoValue * (porcentajeValue / 100));
    resultado.innerHTML = `<p>${totalCobrar.toFixed(2)}</p>`;
});

function getElementById(id) {
    return document.getElementById(id);
} 