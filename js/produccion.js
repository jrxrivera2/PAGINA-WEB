/* ========================================
   CerveTrace — Módulo de Producción
   ======================================== */

(function () {

    const form = document.getElementById('formProduccion');
    const inputLote = document.getElementById('prod-lote');
    const tbody = document.getElementById('tbodyProduccion');
    const tablaWrapper = document.getElementById('tablaProduccion');

    function asignarLote() {
        inputLote.value = App.generarLote();
    }

    function renderTabla() {
        tbody.innerHTML = '';
        App.datosProduccion.forEach(d => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${d.lote}</td>
                <td title="${d.ingredientes}">${d.ingredientes}</td>
                <td>${d.fecha}</td>
                <td>${d.sabor}</td>
                <td>${d.volumen}</td>
                <td>${d.responsable}</td>
            `;
            tbody.appendChild(tr);
        });
        tablaWrapper.style.display = App.datosProduccion.length ? 'block' : 'none';
    }

    function handleSubmit(e) {
        e.preventDefault();

        const registro = {
            lote: inputLote.value,
            ingredientes: document.getElementById('prod-ingredientes').value.trim(),
            fecha: document.getElementById('prod-fecha').value,
            sabor: document.getElementById('prod-sabor').value,
            volumen: document.getElementById('prod-volumen').value,
            responsable: document.getElementById('prod-responsable').value.trim()
        };

        App.datosProduccion.push(registro);
        renderTabla();
        App.mostrarToast(`Lote ${registro.lote} registrado con éxito`, 'success');
        form.reset();
        asignarLote();
    }

    document.addEventListener('DOMContentLoaded', () => {
        asignarLote();
        form.addEventListener('submit', handleSubmit);
    });

})();
