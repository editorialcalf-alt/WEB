/* ==========================================
   LÓGICA DE INICIO Y CATÁLOGO (index.html)
   ========================================== */

let vistaActual = 'libros';

function cambiarPantalla(idPantalla, botonPulsado) {
    const pantallas = document.querySelectorAll('.screen');
    pantallas.forEach(p => p.classList.remove('active'));

    const botones = document.querySelectorAll('.tab-btn');
    botones.forEach(b => b.classList.remove('active'));

    const destino = document.getElementById(idPantalla);
    if (destino) destino.classList.add('active');

    if (botonPulsado) {
        botonPulsado.classList.add('active');
    } else {
        const btnSidebar = document.querySelector(`.tab-btn[data-tab="${idPantalla}"]`);
        if (btnSidebar) btnSidebar.classList.add('active');
    }
}

function cambiarModoVista(modo) {
    vistaActual = modo;
    document.getElementById('btn-vista-libros').classList.toggle('active', modo === 'libros');
    document.getElementById('btn-vista-series').classList.toggle('active', modo === 'series');
    document.getElementById('filtro-nivel').style.display = modo === 'series' ? 'none' : 'block';
    filtrarResultados();
}

function cargarFiltrosApertura() {
    const selectApertura = document.getElementById('filtro-apertura');
    if (typeof catalogoLibros === 'undefined' || !selectApertura) return;
    const aperturas = [...new Set(catalogoLibros.map(l => l.apertura))].sort();

    aperturas.forEach(apertura => {
        const option = document.createElement('option');
        option.value = apertura;
        option.textContent = apertura;
        selectApertura.appendChild(option);
    });
}

function filtrarResultados() {
    const textoBusqueda = document.getElementById('buscador').value.toLowerCase();
    const aperturaFiltro = document.getElementById('filtro-apertura').value;
    const nivelFiltro = document.getElementById('filtro-nivel').value;

    const contenedor = document.getElementById('contenedor-libros');
    contenedor.innerHTML = '';

    if (vistaActual === 'libros') {
        let filtrados = catalogoLibros.filter(libro => {
            const coincideTexto = libro.titulo.toLowerCase().includes(textoBusqueda) ||
                libro.apertura.toLowerCase().includes(textoBusqueda) ||
                libro.elo.includes(textoBusqueda);
            const coincideApertura = aperturaFiltro === 'todas' || libro.apertura === aperturaFiltro;
            const coincideNivel = nivelFiltro === 'todos' || libro.nivel === nivelFiltro;

            return coincideTexto && coincideApertura && coincideNivel;
        });

        if (filtrados.length === 0) {
            contenedor.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No se encontraron libros con estos filtros.</p>';
            return;
        }

        filtrados = barajarArray(filtrados);
        contenedor.innerHTML = filtrados.map(libro => generarTarjetaLibroHTML(libro, 'ELO')).join('');
    } else if (vistaActual === 'series') {
        if (typeof series === 'undefined') return;

        let seriesFiltradas = series.filter(serie => {
            const primerLibro = catalogoLibros.find(l => l.id === serie.librosId[0]);
            const aperturaSerie = primerLibro ? primerLibro.apertura : "";
            const coincideTexto = serie.nombre.toLowerCase().includes(textoBusqueda) ||
                aperturaSerie.toLowerCase().includes(textoBusqueda);
            const coincideApertura = aperturaFiltro === 'todas' || aperturaSerie === aperturaFiltro;
            return coincideTexto && coincideApertura;
        });

        if (seriesFiltradas.length === 0) {
            contenedor.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No se encontraron series con estos filtros.</p>';
            return;
        }

        seriesFiltradas = barajarArray(seriesFiltradas);
        contenedor.innerHTML = seriesFiltradas.map(serie => {
            const primerLibro = catalogoLibros.find(l => l.id === serie.librosId[0]);
            const aperturaSerie = primerLibro ? primerLibro.apertura : serie.nombre;
            const claseFondo = obtenerClaseFondo(aperturaSerie);

            const hrefSerie = serie.demoUrl ? serie.demoUrl : `serie.html?id=${serie.id}`;
            const piezaSerie = serie.demoUrl ? '♞' : '♚';

            return `
                <a href="${hrefSerie}" class="tarjeta-libro" style="border-color: var(--gold);">
                    <div class="tarjeta-portada tablero-bg ${claseFondo}">
                        <div class="pieza-ajedrez" style="font-size: 4rem;">${piezaSerie}</div>
                    </div>
                    <div class="tarjeta-info">
                        <h3>${serie.nombre}</h3>
                        <p style="font-size: 0.8rem; margin-bottom: 1rem; flex: 1;">${serie.librosId.length} Volúmenes · ${serie.total.toLocaleString()} retos</p>
                        <div class="etiquetas">
                            <span class="badge badge-apertura">${aperturaSerie}</span>
                            <span class="badge" style="background: var(--primary); color: white;">Serie Completa</span>
                        </div>
                    </div>
                </a>
            `;
        }).join('');
    }
}

window.addEventListener('load', () => {
    cargarFiltrosApertura();

    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    const modo = params.get('modo');

    if (tab === 'inicio') {
        cambiarPantalla('inicio');
    } else {
        cambiarPantalla('catalogo');
    }

    if (modo === 'series') {
        cambiarModoVista('series');
    } else {
        filtrarResultados();
    }
});
