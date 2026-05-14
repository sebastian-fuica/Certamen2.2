
function calcularMontoCanal(presupuestoTotal, porcentaje) {
    return presupuestoTotal * (porcentaje / 100);
}


function formatearCLP(monto) {
    return "$" + Math.round(monto).toLocaleString('es-CL');
}


const nombreCliente = document.getElementById('nombreCliente');
const presupuestoTotal = document.getElementById('presupuestoTotal');
const btnCalcular = document.getElementById('btnCalcular');
const mensajeError = document.getElementById('mensajeError');
const resultados = document.getElementById('resultados');

const nombreCanal1 = document.getElementById('nombreCanal1');
const porcentajeCanal1 = document.getElementById('porcentajeCanal1');
const cpcCanal1 = document.getElementById('cpcCanal1');

const nombreCanal2 = document.getElementById('nombreCanal2');
const porcentajeCanal2 = document.getElementById('porcentajeCanal2');
const cpcCanal2 = document.getElementById('cpcCanal2');

const nombreCanal3 = document.getElementById('nombreCanal3');
const porcentajeCanal3 = document.getElementById('porcentajeCanal3');
const cpcCanal3 = document.getElementById('cpcCanal3');

const nombreCanal4 = document.getElementById('nombreCanal4');
const porcentajeCanal4 = document.getElementById('porcentajeCanal4');
const cpcCanal4 = document.getElementById('cpcCanal4');

const nombreCanal5 = document.getElementById('nombreCanal5');
const porcentajeCanal5 = document.getElementById('porcentajeCanal5');
const cpcCanal5 = document.getElementById('cpcCanal5');


btnCalcular.addEventListener('click', function() {

    mensajeError.textContent = '';
    mensajeError.classList.remove('visible');
    resultados.innerHTML = '';
    resultados.classList.remove('visible');


    if (nombreCliente.value.trim() === '') {
        mensajeError.textContent = 'El nombre del cliente no puede estar vacío.';
        mensajeError.classList.add('visible');
        return;
    }

    const presupuesto = parseFloat(presupuestoTotal.value);
    if (isNaN(presupuesto) || presupuesto <= 0) {
        mensajeError.textContent = 'El presupuesto total debe ser mayor que 0.';
        mensajeError.classList.add('visible');
        return;
    }

    const canales = [
        {
            numero: 1,
            nombre: nombreCanal1.value,
            porcentaje: parseFloat(porcentajeCanal1.value),
            cpc: parseFloat(cpcCanal1.value)
        },
        {
            numero: 2,
            nombre: nombreCanal2.value,
            porcentaje: parseFloat(porcentajeCanal2.value),
            cpc: parseFloat(cpcCanal2.value)
        },
        {
            numero: 3,
            nombre: nombreCanal3.value,
            porcentaje: parseFloat(porcentajeCanal3.value),
            cpc: parseFloat(cpcCanal3.value)
        },
        {
            numero: 4,
            nombre: nombreCanal4.value,
            porcentaje: parseFloat(porcentajeCanal4.value),
            cpc: parseFloat(cpcCanal4.value)
        },
        {
            numero: 5,
            nombre: nombreCanal5.value,
            porcentaje: parseFloat(porcentajeCanal5.value),
            cpc: parseFloat(cpcCanal5.value)
        }
    ];

    for (let i = 0; i < canales.length; i++) {
        const canal = canales[i];

        if (canal.nombre.trim() === '') {
            mensajeError.textContent = `El nombre del canal ${canal.numero} no puede estar vacío.`;
            mensajeError.classList.add('visible');
            return;
        }


        if (isNaN(canal.porcentaje) || canal.porcentaje < 0 || canal.porcentaje > 100) {
            mensajeError.textContent = `El % del canal ${canal.numero} debe estar entre 0 y 100.`;
            mensajeError.classList.add('visible');
            return;
        }


        if (isNaN(canal.cpc) || canal.cpc <= 0) {
            mensajeError.textContent = `El CPC del canal ${canal.numero} debe ser mayor que 0.`;
            mensajeError.classList.add('visible');
            return;
        }
    }

    const sumaPorcentajes = canales.reduce((sum, canal) => sum + canal.porcentaje, 0);
    if (sumaPorcentajes !== 100) {
        mensajeError.textContent = `Los porcentajes deben sumar 100% (actual: ${sumaPorcentajes}%).`;
        mensajeError.classList.add('visible');
        return;
    }

    let totalClics = 0;
    const resultadosCanales = [];

    for (let i = 0; i < canales.length; i++) {
        const canal = canales[i];
        const monto = calcularMontoCanal(presupuesto, canal.porcentaje);
        const clics = calcularClics(monto, canal.cpc);
        
        resultadosCanales.push({
            nombre: canal.nombre,
            monto: monto,
            clics: clics
        });

        totalClics += clics;
    }

    for (let i = 0; i < resultadosCanales.length; i++) {
        const resultado = resultadosCanales[i];
        const porcentajeClics = calcularPorcentajeClics(resultado.clics, totalClics);
        resultado.categoria = categorizarCanal(porcentajeClics);
    }


    let maxClics = 0;
    let indiceMaxClics = 0;
    for (let i = 0; i < resultadosCanales.length; i++) {
        if (resultadosCanales[i].clics > maxClics) {
            maxClics = resultadosCanales[i].clics;
            indiceMaxClics = i;
        }
    }

    let html = '<div class="resultado-header">';
    html += '<h3>Resultados de la Distribución</h3>';
    html += '</div>';

    for (let i = 0; i < resultadosCanales.length; i++) {
        const resultado = resultadosCanales[i];
        const esDestacado = (i === indiceMaxClics) ? 'destacado' : '';
        
        html += `<div class="resultado-canal ${esDestacado}">`;
        html += `<h4>${resultado.nombre}</h4>`;
        html += '<div class="resultado-info">';
        html += `<div><strong>Monto Invertido:</strong><span>${formatearCLP(resultado.monto)}</span></div>`;
        html += `<div><strong>Clics Estimados:</strong><span>${resultado.clics.toLocaleString('es-CL')}</span></div>`;
        html += `<div><strong>Categoría:</strong><span>${resultado.categoria}</span></div>`;
        html += '</div>';
        html += '</div>';
    }

    html += `<div class="resultado-total">Total de Clics Estimados: ${totalClics.toLocaleString('es-CL')}</div>`;

    resultados.innerHTML = html;
    resultados.classList.add('visible');
});

function calcularClics(monto, cpc) {
    return Math.floor(monto / cpc);
}

function calcularPorcentajeClics(clicsCanal, totalClics) {
    return (clicsCanal / totalClics) * 100;
}

function categorizarCanal(porcentajeClics) {
    if (porcentajeClics > 50) {
        return "Canal Estrella";
    } else if (porcentajeClics >= 20 && porcentajeClics <= 50) {
        return "Canal Principal";
    } else if (porcentajeClics >= 10 && porcentajeClics < 20) {
        return "Canal Secundario";
    } else {
        return "Canal Marginal";
    }
}