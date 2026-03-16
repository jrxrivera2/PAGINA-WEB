/* ========================================
   CerveTrace — Módulo de Distribución
   ======================================== */

(function () {

    const form = document.getElementById('formDistribucion');
    const tbody = document.getElementById('tbodyDistribucion');
    const tablaWrapper = document.getElementById('tablaDistribucion');

    function renderTabla() {
        tbody.innerHTML = '';
        App.datosDistribucion.forEach(d => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${d.lote}</td>
                <td>${d.transportista}</td>
                <td>${d.fecha}</td>
                <td>${d.destino}</td>
                <td>${d.temperatura}°C</td>
                <td title="${d.observaciones}">${d.observaciones || '—'}</td>
            `;
            tbody.appendChild(tr);
        });
        tablaWrapper.style.display = App.datosDistribucion.length ? 'block' : 'none';
    }

    function handleSubmit(e) {
        e.preventDefault();

        const registro = {
            lote: document.getElementById('dist-lote').value.trim(),
            transportista: document.getElementById('dist-transportista').value.trim(),
            fecha: document.getElementById('dist-fecha').value,
            destino: document.getElementById('dist-destino').value.trim(),
            temperatura: document.getElementById('dist-temperatura').value,
            observaciones: document.getElementById('dist-observaciones').value.trim()
        };

        App.datosDistribucion.push(registro);
        renderTabla();
        App.mostrarToast(`Distribución del lote ${registro.lote} registrada`, 'success');
        form.reset();
    }

    document.addEventListener('DOMContentLoaded', () => {
        form.addEventListener('submit', handleSubmit);
    });

})();
