/* ========================================
   CerveTrace — Lógica principal y navegación
   ======================================== */

const App = (() => {

    const datosProduccion = [];
    const datosDistribucion = [];
    const datosPuntoVenta = [];
    const datosAnomalias = [];

    let loteCounter = 0;

    function generarLote() {
        loteCounter++;
        const year = new Date().getFullYear();
        return `LOT-${year}-${String(loteCounter).padStart(3, '0')}`;
    }

    function navegarA(sectionId) {
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.querySelectorAll('.nav__link').forEach(l => l.classList.remove('active'));

        const section = document.getElementById(sectionId);
        if (section) section.classList.add('active');

        const navLink = document.querySelector(`.nav__link[data-section="${sectionId}"]`);
        if (navLink) navLink.classList.add('active');

        const nav = document.getElementById('mainNav');
        if (nav) nav.classList.remove('open');
    }

    function mostrarToast(mensaje, tipo = '') {
        const existente = document.querySelector('.toast');
        if (existente) existente.remove();

        const toast = document.createElement('div');
        toast.className = `toast ${tipo ? 'toast--' + tipo : ''}`;
        toast.textContent = mensaje;
        document.body.appendChild(toast);

        setTimeout(() => toast.remove(), 3000);
    }

    function init() {
        document.querySelectorAll('[data-section]').forEach(el => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                navegarA(el.dataset.section);
            });
        });

        const toggle = document.querySelector('.header__toggle');
        const nav = document.getElementById('mainNav');
        if (toggle && nav) {
            toggle.addEventListener('click', () => nav.classList.toggle('open'));
        }
    }

    document.addEventListener('DOMContentLoaded', init);

    return {
        datosProduccion,
        datosDistribucion,
        datosPuntoVenta,
        datosAnomalias,
        generarLote,
        navegarA,
        mostrarToast
    };

})();
