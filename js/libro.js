/* ==========================================
   LÓGICA DE DETALLES DEL LIBRO (libro.html)
   ========================================== */

function generarTarjetaRecomendacion(libro) {
    const icono = obtenerPiezaPorElo(libro.elo, libro.nivel);
    return `
        <a href="libro.html?id=${libro.id}" class="tarjeta-recomendacion">
            <div class="recom-icono"><div class="pieza-ajedrez">${icono}</div></div>
            <div class="recom-titulo">${libro.titulo}</div>
            <div class="recom-apertura">${libro.apertura}</div>
            <div class="recom-badges">
                <span class="recom-badge">${libro.nivel}</span>
                ${libro.elo && libro.elo !== '-' ? `<span class="recom-badge">ELO ${libro.elo}</span>` : ''}
            </div>
        </a>
    `;
}

function obtenerTargetEloLibro(libro) {
    if (libro.elo && libro.elo !== '-') {
        const match = libro.elo.match(/\d+/);
        return match ? parseInt(match[0], 10) + 150 : 1200;
    }
    if (libro.nivel === 'Principiante') return 750;
    if (libro.nivel === 'Intermedio') return 1500;
    if (libro.nivel === 'Avanzado') return 2200;
    return 1200;
}

window.addEventListener('load', async () => {
    const params = new URLSearchParams(window.location.search);
    const idLibro = parseInt(params.get('id'), 10);

    const libroEncontrado = typeof catalogoLibros !== 'undefined'
        ? catalogoLibros.find(libro => libro.id === idLibro)
        : null;

    const contenedor = document.getElementById('contenedor-dinamico');

    if (!libroEncontrado) {
        contenedor.innerHTML = `
            <div class="container-detalles">
                <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                    <h1 style="font-family: 'Playfair Display', serif; font-size: 2rem; color: var(--primary); margin-bottom: 1rem;">📚 Libro no encontrado</h1>
                    <p style="color: var(--text-light); margin-bottom: 2rem;">Lo sentimos, no pudimos encontrar el libro que buscas. Vuelve al catálogo e intenta de nuevo.</p>
                    <a href="index.html?tab=catalogo" class="btn-comprar" style="background: var(--primary); color: white;">← Volver al Catálogo</a>
                </div>
            </div>
        `;
        return;
    }

    document.title = `${libroEncontrado.titulo} (${libroEncontrado.nivel}) | CALF`;

    const iconoPieza = obtenerPiezaPorElo(libroEncontrado.elo, libroEncontrado.nivel);
    const claseFondo = obtenerClaseFondo(libroEncontrado.apertura);
    const tieneLinkCompra = libroEncontrado.link && libroEncontrado.link !== '#';
    const linkGumroad = typeof obtenerLinkGumroadLibro === 'function' ? obtenerLinkGumroadLibro(libroEncontrado) : '';
    const eloTexto = libroEncontrado.elo && libroEncontrado.elo !== '-' ? libroEncontrado.elo : 'Variable';
    const paginasTexto = libroEncontrado.paginas ? libroEncontrado.paginas : 'Por determinar';
    const problemasTexto = libroEncontrado.problemas ? libroEncontrado.problemas : 'Variable';

    const btnAmazonHTML = tieneLinkCompra
        ? `<div class="cta-card">
               <a href="${libroEncontrado.link}" class="btn-comprar" target="_blank" rel="noopener">📖 Comprar en papel (Amazon)</a>
               <span class="cta-subtext">🔒 Tapa blanda · Pago y envío gestionado por Amazon</span>
           </div>`
        : `<div class="cta-card">
               <button class="btn-comprar proximamente" disabled>⏳ Próximamente en Amazon</button>
               <span class="cta-subtext">📖 Edición en tapa blanda en preparación</span>
           </div>`;

    const btnGumroadHTML = linkGumroad
        ? `<div class="cta-card">
               <a href="${linkGumroad}" class="btn-gumroad" target="_blank" rel="noopener">⚡ Pack Digital Interactivo (Gumroad)</a>
               <span class="cta-subtext">♟ Packs por nivel o serie completa · HTML offline + PGN</span>
           </div>`
        : `<div class="cta-card">
               <button class="btn-gumroad" disabled>⚡ Versión digital (Pronto en Gumroad)</button>
               <span class="cta-subtext">♟ Edición digital interactiva en preparación</span>
           </div>`;

    const btnCompraHTML = `<div class="cta-botones-grid">${btnAmazonHTML}${btnGumroadHTML}</div>`;

    // Buscar el puzle de muestra más cercano al ELO y apertura del libro
    let datosPuzle = null;
    try {
        const todosLosPuzles = await cargarPuzlesCSV();
        const puzlesApertura = filtrarPuzles(todosLosPuzles, { apertura: libroEncontrado.apertura });

        if (puzlesApertura.length > 0) {
            const targetElo = obtenerTargetEloLibro(libroEncontrado);
            let menorDiferencia = Infinity;

            puzlesApertura.forEach(p => {
                const diferencia = Math.abs(p.rating - targetElo);
                if (diferencia < menorDiferencia) {
                    menorDiferencia = diferencia;
                    datosPuzle = p;
                }
            });
        }
    } catch (e) {
        console.warn("No se pudo cargar el CSV de muestra:", e);
    }

    // Recomendaciones inferiores
    const librosApertura = catalogoLibros.filter(l => l.apertura === libroEncontrado.apertura && l.id !== libroEncontrado.id);
    const librosNivel = catalogoLibros.filter(l => l.nivel === libroEncontrado.nivel && l.apertura !== libroEncontrado.apertura && l.id !== libroEncontrado.id).slice(0, 4);

    let seccionesRecomendaciones = '';
    if (librosApertura.length > 0) {
        seccionesRecomendaciones += `
            <div class="seccion-recomendaciones">
                <div class="recomendaciones-titulo">Sigue dominando: ${libroEncontrado.apertura}</div>
                <div class="grid-recomendaciones">${librosApertura.map(generarTarjetaRecomendacion).join('')}</div>
            </div>
        `;
    }
    if (librosNivel.length > 0) {
        seccionesRecomendaciones += `
            <div class="seccion-recomendaciones">
                <div class="recomendaciones-titulo">Más retos para nivel ${libroEncontrado.nivel}</div>
                <div class="grid-recomendaciones">${librosNivel.map(generarTarjetaRecomendacion).join('')}</div>
            </div>
        `;
    }

    contenedor.innerHTML = `
        <div class="container-detalles">
            <div class="zona-foto">
                <div class="portada-gigante tablero-bg ${claseFondo}">
                    <div class="portada-contenido">
                        <div class="portada-icono"><div class="pieza-ajedrez">${iconoPieza}</div></div>
                        <h2>${libroEncontrado.apertura}</h2>
                        <div class="portada-nivel">Nivel ${libroEncontrado.nivel}</div>
                    </div>
                </div>

                <div class="reto-box">
                    <div class="reto-titulo">¿Encontrarías la jugada ganadora?</div>
                    <div id="tablero-interactivo"></div>
                    <div id="feedback-tablero" class="feedback-texto">Cargando tablero...</div>
                    <button id="btn-reintentar" class="btn-accion-reto">Reiniciar Puzle</button>
                </div>
            </div>

            <div class="zona-info">
                <h1>${libroEncontrado.titulo}</h1>

                <ul class="lista-beneficios">
                    <li><strong>Entrenamiento específico:</strong> Domina los patrones tácticos y celadas que ocurren exclusivamente en la apertura ${libroEncontrado.apertura}.</li>
                    <li><strong>Progresión adaptada:</strong> Diseñado para jugadores de nivel ${libroEncontrado.nivel} (Elo sugerido: ${eloTexto}), evitando puzles demasiado triviales o imposibles.</li>
                    <li><strong>Soluciones guiadas:</strong> Aprende no solo el movimiento correcto, sino el tema táctico que lo respalda.</li>
                </ul>

                <div class="datos-tecnicos">
                    <div class="dato-item">
                        <span class="dato-label">🎯 Nivel</span>
                        <span class="dato-valor">${libroEncontrado.nivel}</span>
                    </div>
                    <div class="dato-item">
                        <span class="dato-label">📈 ELO Sugerido</span>
                        <span class="dato-valor">${eloTexto}</span>
                    </div>
                    <div class="dato-item">
                        <span class="dato-label">📖 Páginas</span>
                        <span class="dato-valor">${paginasTexto}</span>
                    </div>
                    <div class="dato-item">
                        <span class="dato-label">🧩 Ejercicios</span>
                        <span class="dato-valor">${problemasTexto}</span>
                    </div>
                </div>

                ${btnCompraHTML}

                <div style="margin-top: 0.5rem;">
                    <a href="problemas.html?apertura=${encodeURIComponent(libroEncontrado.apertura)}" class="btn-secondary">
                        ♟ Practicar más problemas gratis de ${libroEncontrado.apertura}
                    </a>
                </div>
            </div>
        </div>
        ${seccionesRecomendaciones}
    `;

    // Activar tablero interactivo usando TableroPuzle compartido
    if (datosPuzle && datosPuzle.fen) {
        const feedbackEl = document.getElementById('feedback-tablero');
        const btnReintentar = document.getElementById('btn-reintentar');

        const motor = new TableroPuzle('tablero-interactivo', {
            strictMode: false,
            onListo: ({ colorTexto }) => {
                feedbackEl.innerText = `Juegan las ${colorTexto}. ¡Encuentra la ventaja!`;
                feedbackEl.className = 'feedback-texto';
            },
            onAciertoParcial: () => {
                feedbackEl.innerText = '¡Correcto! Sigue calculando...';
                feedbackEl.className = 'feedback-texto feedback-correcto';
            },
            onResuelto: () => {
                feedbackEl.innerText = '¡Puzle completado! 🎯';
                feedbackEl.className = 'feedback-texto feedback-correcto';
                btnReintentar.style.display = 'block';
            },
            onError: () => {
                feedbackEl.innerText = 'Movimiento incorrecto, intenta de nuevo.';
                feedbackEl.className = 'feedback-texto feedback-error';
            }
        });

        motor.cargarPuzle(datosPuzle);

        btnReintentar.addEventListener('click', () => {
            btnReintentar.style.display = 'none';
            feedbackEl.innerText = 'Cargando posición...';
            feedbackEl.className = 'feedback-texto';
            motor.reiniciar();
        });
    } else {
        document.getElementById('tablero-interactivo').innerHTML = `
            <div class="tablero-placeholder">
                <span>100% Puzles Seleccionados</span>
            </div>`;
        document.getElementById('feedback-tablero').innerText = 'Domina las posiciones reales de esta apertura.';
    }
});
