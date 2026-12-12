/* ==========================================
   CONTROLADOR DE PÁGINAS SEO POR APERTURA
   ========================================== */

window.addEventListener('load', async () => {
    const apertura = document.body.dataset.apertura;
    const serieId = document.body.dataset.serie;
    if (!apertura) return;

    // 1. Pintar los volúmenes de esta apertura (con ruta ../libro.html)
    const gridEl = document.getElementById('apertura-libros-grid');
    if (gridEl && typeof catalogoLibros !== 'undefined') {
        const libros = catalogoLibros.filter(l => l.apertura === apertura);
        gridEl.innerHTML = libros.map(libro => {
            const iconoPieza = obtenerPiezaPorElo(libro.elo, libro.nivel);
            const claseFondo = obtenerClaseFondo(libro.apertura);
            return `
                <a href="../libro.html?id=${libro.id}" class="tarjeta-libro">
                    <div class="tarjeta-portada tablero-bg ${claseFondo}">
                        <div class="pieza-ajedrez">${iconoPieza}</div>
                    </div>
                    <div class="tarjeta-info">
                        <h3>${libro.titulo}</h3>
                        <div class="etiquetas">
                            <span class="badge badge-apertura">${libro.apertura}</span>
                            <span class="badge badge-nivel">${libro.nivel}</span>
                            ${libro.elo && libro.elo !== '-' ? `<span class="badge badge-elo">ELO ${libro.elo}</span>` : ''}
                        </div>
                    </div>
                </a>
            `;
        }).join('');
    }

    // 2. Botón opcional de Pack Digital Gumroad
    const btnGumroad = document.getElementById('btn-apertura-gumroad');
    if (btnGumroad && typeof obtenerLinkGumroadSerie === 'function') {
        const link = obtenerLinkGumroadSerie(serieId);
        if (link) {
            btnGumroad.href = link;
            btnGumroad.textContent = '⚡ Versión Digital (Gumroad)';
        } else {
            btnGumroad.classList.add('oculto');
        }
    }

    // 3. Cargar tablero interactivo de muestra de esta apertura
    const feedbackEl = document.getElementById('apertura-feedback');
    const btnOtro = document.getElementById('btn-apertura-otro');
    const btnPista = document.getElementById('btn-apertura-pista');

    try {
        const todos = await cargarPuzlesCSV('../posiciones/puzles_muestra.csv');
        const lista = barajarArray(filtrarPuzles(todos, { apertura }));
        if (lista.length === 0) return;

        let idx = 0;
        const motor = new TableroPuzle('tablero-apertura', {
            strictMode: false,
            onListo: ({ colorTexto }) => {
                feedbackEl.className = 'feedback-banner';
                feedbackEl.innerHTML = `<span>Juegan ${colorTexto} · ELO ${lista[idx].rating}</span><span class="feedback-sub">Encuentra la jugada ganadora de ${apertura}.</span>`;
            },
            onAciertoParcial: () => {
                feedbackEl.className = 'feedback-banner correcto';
                feedbackEl.innerHTML = `<span>¡Bien visto! Sigue la combinación...</span>`;
            },
            onResuelto: () => {
                feedbackEl.className = 'feedback-banner correcto';
                feedbackEl.innerHTML = `<span>¡Puzle resuelto! 🎯</span><span class="feedback-sub">Prueba otro ejercicio o abre el entrenador completo.</span>`;
            },
            onError: () => {
                feedbackEl.className = 'feedback-banner error';
                feedbackEl.innerHTML = `<span>No es la mejor jugada. Intenta de nuevo o pide una pista.</span>`;
            }
        });

        motor.cargarPuzle(lista[idx]);

        btnPista.addEventListener('click', () => {
            const p = motor.darPista();
            if (!p) return;
            feedbackEl.className = 'feedback-banner pista';
            feedbackEl.innerHTML = p.nivel === 1
                ? `<span>💡 Pista: mueve la pieza en ${p.from.toUpperCase()}</span>`
                : `<span>💡 Jugada: ${p.from.toUpperCase()} → ${p.to.toUpperCase()}</span>`;
        });

        btnOtro.addEventListener('click', () => {
            idx = (idx + 1) % lista.length;
            feedbackEl.className = 'feedback-banner';
            feedbackEl.innerHTML = `<span>Cargando siguiente posición...</span>`;
            motor.cargarPuzle(lista[idx]);
        });
    } catch (e) {
        console.warn('No se pudo cargar puzle en página de apertura:', e);
    }
});
