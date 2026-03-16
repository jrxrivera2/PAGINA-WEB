/* ========================================
   CerveTrace — Módulo del Consumidor
   ======================================== */

(function () {

    const btnBuscar = document.getElementById('btnBuscarLote');
    const inputLote = document.getElementById('cons-lote');
    const resultadoDiv = document.getElementById('resultadoConsulta');
    const sinResultadosDiv = document.getElementById('sinResultados');
    const loteConsultadoSpan = document.getElementById('loteConsultado');
    const timelineDiv = document.getElementById('timeline');
    const btnMostrarAnomalia = document.getElementById('btnMostrarAnomalia');
    const formAnomalia = document.getElementById('formAnomalia');

    function buscarLote() {
        const lote = inputLote.value.trim().toUpperCase();
        if (!lote) {
            App.mostrarToast('Ingresa un código de lote', 'error');
            return;
        }

        const produccion = App.datosProduccion.filter(d => d.lote.toUpperCase() === lote);
        const distribucion = App.datosDistribucion.filter(d => d.lote.toUpperCase() === lote);
        const puntoVenta = App.datosPuntoVenta.filter(d => d.lote.toUpperCase() === lote);
        const anomalias = App.datosAnomalias.filter(d => d.lote.toUpperCase() === lote);

        const hayDatos = produccion.length || distribucion.length || puntoVenta.length;

        if (!hayDatos) {
            resultadoDiv.style.display = 'none';
            sinResultadosDiv.style.display = 'block';
            return;
        }

        sinResultadosDiv.style.display = 'none';
        resultadoDiv.style.display = 'block';
        loteConsultadoSpan.textContent = lote;

        renderTimeline(produccion, distribucion, puntoVenta, anomalias);
    }

    function renderTimeline(produccion, distribucion, puntoVenta, anomalias) {
        timelineDiv.innerHTML = '';

        produccion.forEach(d => {
            timelineDiv.appendChild(crearItemTimeline(
                'produccion',
                'Producción',
                d.fecha,
                `<strong>Ingredientes:</strong> ${d.ingredientes}<br>
                 <strong>Sabor:</strong> ${d.sabor}<br>
                 <strong>Volumen:</strong> ${d.volumen} L<br>
                 <strong>Responsable:</strong> ${d.responsable}`
            ));
        });

        distribucion.forEach(d => {
            timelineDiv.appendChild(crearItemTimeline(
                'distribucion',
                'Distribución',
                d.fecha,
                `<strong>Transportista:</strong> ${d.transportista}<br>
                 <strong>Destino:</strong> ${d.destino}<br>
                 <strong>Temperatura:</strong> ${d.temperatura}°C<br>
                 ${d.observaciones ? '<strong>Obs:</strong> ' + d.observaciones : ''}`
            ));
        });

        puntoVenta.forEach(d => {
            timelineDiv.appendChild(crearItemTimeline(
                'punto-venta',
                'Punto de Venta — ' + d.establecimiento,
                d.fecha,
                `<strong>Ubicación:</strong> ${d.ubicacion}<br>
                 <strong>Estado:</strong> ${d.estado}<br>
                 <strong>Verificado:</strong> ${d.verificacion ? 'Sí' : 'No'}`
            ));
        });

        anomalias.forEach(d => {
            timelineDiv.appendChild(crearItemTimeline(
                'anomalia',
                'Anomalía Reportada',
                d.fecha,
                `<strong>Tipo:</strong> ${d.tipo}<br>
                 <strong>Descripción:</strong> ${d.descripcion}`
            ));
        });
    }

    function crearItemTimeline(tipo, titulo, fecha, detalle) {
        const item = document.createElement('div');
        item.className = `timeline__item timeline__item--${tipo}`;
        item.innerHTML = `
            <div class="timeline__dot"></div>
            <div class="timeline__card">
                <div class="timeline__card-header">
                    <span class="timeline__card-title">${titulo}</span>
                    <span class="timeline__card-date">${fecha}</span>
                </div>
                <div class="timeline__card-detail">${detalle}</div>
            </div>
        `;
        return item;
    }

    function handleAnomalia(e) {
        e.preventDefault();

        const registro = {
            lote: document.getElementById('anom-lote').value.trim(),
            tipo: document.getElementById('anom-tipo').value,
            descripcion: document.getElementById('anom-descripcion').value.trim(),
            fecha: new Date().toISOString().split('T')[0]
        };

        App.datosAnomalias.push(registro);
        App.mostrarToast('Anomalía reportada correctamente', 'error');
        formAnomalia.reset();
        formAnomalia.style.display = 'none';
    }

    document.addEventListener('DOMContentLoaded', () => {
        btnBuscar.addEventListener('click', buscarLote);

        inputLote.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                buscarLote();
            }
        });

        btnMostrarAnomalia.addEventListener('click', () => {
            const visible = formAnomalia.style.display !== 'none';
            formAnomalia.style.display = visible ? 'none' : 'block';
        });

        formAnomalia.addEventListener('submit', handleAnomalia);
    });

})();
