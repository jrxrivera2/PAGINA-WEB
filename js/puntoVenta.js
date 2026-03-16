/* ========================================
   CerveTrace — Módulo de Punto de Venta
   ======================================== */

(function () {

    const form = document.getElementById('formPuntoVenta');
    const tbody = document.getElementById('tbodyPuntoVenta');
    const tablaWrapper = document.getElementById('tablaPuntoVenta');

    function renderTabla() {
        tbody.innerHTML = '';
        App.datosPuntoVenta.forEach(d => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${d.lote}</td>
                <td>${d.establecimiento}</td>
                <td title="${d.ubicacion}">${d.ubicacion}</td>
                <td>${d.fecha}</td>
                <td>${d.estado}</td>
                <td>${d.verificacion ? 'Sí' : 'No'}</td>
            `;
            tbody.appendChild(tr);
        });
        tablaWrapper.style.display = App.datosPuntoVenta.length ? 'block' : 'none';
    }

    function handleSubmit(e) {
        e.preventDefault();

        const registro = {
            lote: document.getElementById('pv-lote').value.trim(),
            establecimiento: document.getElementById('pv-establecimiento').value.trim(),
            ubicacion: document.getElementById('pv-ubicacion').value.trim(),
            fecha: document.getElementById('pv-fecha').value,
            estado: document.getElementById('pv-estado').value,
            verificacion: document.getElementById('pv-verificacion').checked
        };

        App.datosPuntoVenta.push(registro);
        renderTabla();
        App.mostrarToast(`Recepción en ${registro.establecimiento} registrada`, 'success');
        form.reset();
    }

    document.addEventListener('DOMContentLoaded', () => {
        form.addEventListener('submit', handleSubmit);
    });

})();
