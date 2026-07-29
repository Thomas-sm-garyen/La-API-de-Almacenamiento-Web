// Aqui se inicializa la lista gastos y se busca informacion ya guardada en el navegador con localStorage
let gastos = JSON.parse(localStorage.getItem('gastosPersonales')) || [];

const inputDescripcion = document.querySelector('#descripcion');
const inputMonto = document.querySelector('#monto');
const selectCategoria = document.querySelector('#categoria');
const btnAgregar = document.querySelector('#btn-agg');

const spanTotalHoy = document.querySelector('#total-dia');
const spanTotalMes = document.querySelector('#total-mes');
const contenedorListaGastos = document.querySelector('#lista-gastos');

const categorias = ['Comida', 'Transporte', 'Entretenimiento', 'Servicios', 'Otros'];

btnAgregar.addEventListener('click', (event) => {
    event.preventDefault();

    const description = inputDescripcion.value.trim();
    const monto = Number(inputMonto.value);
    const categoria = selectCategoria.value;

    if (description === '' || isNaN(monto) || monto <= 0) {
        alert('Ingresa una descripción y un monto mayor a cero');
        return;
    }

    const nuevoGasto = {
        descripcion: description,
        monto: monto,
        categoria: categoria,
        fecha: new Date().toISOString()
    };

    gastos.push(nuevoGasto);

    // Dejamos el formulario limpio para registrar otro gasto
    inputDescripcion.value = '';
    inputMonto.value = '';
    selectCategoria.selectedIndex = 0;

    guardarYActualizar();
});

function esDeHoy(gasto) {
    const hoy = new Date();
    const fechaGasto = new Date(gasto.fecha);
    return fechaGasto.getDate() === hoy.getDate() &&
           fechaGasto.getMonth() === hoy.getMonth() &&
           fechaGasto.getFullYear() === hoy.getFullYear();
}

function esDeEsteMes(gasto) {
    const hoy = new Date();
    const fechaGasto = new Date(gasto.fecha);
    return fechaGasto.getMonth() === hoy.getMonth() &&
           fechaGasto.getFullYear() === hoy.getFullYear();
}

function actualizarTotales() {

    const gastosHoy = gastos.filter(esDeHoy);
    const gastosMes = gastos.filter(esDeEsteMes);

    const totalHoy = gastosHoy.reduce((acc, gasto) => acc + gasto.monto, 0);
    const totalMes = gastosMes.reduce((acc, gasto) => acc + gasto.monto, 0);

    if (spanTotalHoy) spanTotalHoy.textContent = `$${totalHoy.toLocaleString()}`;
    if (spanTotalMes) spanTotalMes.textContent = `$${totalMes.toLocaleString()}`;


    categorias.forEach(categoria => {
        const gastosCategoria = gastos.filter(gasto => gasto.categoria === categoria);
        const totalCategoria = gastosCategoria.reduce((acc, gasto) => acc + gasto.monto, 0);

        const spanCategoria = document.getElementById(`total-${categoria.toLowerCase()}`);
        if (spanCategoria) {
            spanCategoria.textContent = `$${totalCategoria.toLocaleString()}`;
        }
    });
}

function renderizarGastos() {
    contenedorListaGastos.innerHTML = '';

    if (gastos.length === 0) {
        contenedorListaGastos.innerHTML = '<li>No hay gastos registrados.</li>';
        return;
    }

    gastos.forEach((gasto, index) => {
        const li = document.createElement('li');
        li.classList.add('gasto-item');

        const fechaFormateada = new Date(gasto.fecha).toLocaleDateString();

        li.innerHTML = `
            <div class="gasto-info">
                <strong>${gasto.descripcion}</strong>
                <span class="badge">${gasto.categoria}</span>
                <small>${fechaFormateada}</small>
            </div>
            <div class="gasto-monto">
                <span>$${gasto.monto.toLocaleString()}</span>
                <button onclick="eliminarGasto(${index})">x</button>
            </div>
        `;

        contenedorListaGastos.appendChild(li);
    });
}

function eliminarGasto(index) {
    gastos.splice(index, 1);
    guardarYActualizar();
}


function guardarYActualizar() {
    localStorage.setItem('gastosPersonales', JSON.stringify(gastos));
    actualizarTotales();
    renderizarGastos();
}


actualizarTotales();
renderizarGastos();