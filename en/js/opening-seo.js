/* ==========================================
   EDITORIAL CALF (EN) - OPENING SEO PAGES
   ========================================== */

window.addEventListener('load', async () => {
    const openingKeyEs = document.body.dataset.opening;
    const collectionEn = document.body.dataset.collection;
    const seriesId = document.body.dataset.series;
    if (!openingKeyEs || !collectionEn) return;

    // 1. Render all English volumes for this opening
    const gridEl = document.getElementById('opening-books-grid');
    if (gridEl && typeof EN_CATALOG_BOOKS !== 'undefined') {
        const books = EN_CATALOG_BOOKS.filter(b => b.collection === collectionEn);
        gridEl.innerHTML = books.map(b => {
            const pieza = typeof obtenerPiezaPorElo === 'function'
                ? obtenerPiezaPorElo(b.elo, b.level)
                : '♞';
            const gumroadLabel = b.gumroadUrl.includes('/l/') ? 'Digital eBook (Gumroad)' : 'Digital Store';
            const practiceHref = b.practiceUrl.startsWith('http') ? b.practiceUrl : '../' + b.practiceUrl;
            return `
                <article class="tarjeta-libro">
                    <div class="portada-libro ${b.bgClass}">
                        <div class="editorial-tag">Editorial CALF</div>
                        <div class="pieza-ajedrez">${pieza}</div>
                        <div class="portada-titulo">${b.title}</div>
                        <div class="portada-nivel">${b.level} · ${b.elo} ELO</div>
                    </div>
                    <div class="info-libro">
                        <div class="titulo-libro">${b.title}</div>
                        <div class="detalles-libro">
                            <span class="badge-nivel">${b.level}</span>
                            <span class="badge-elo">ELO ${b.elo}</span>
                            <span class="badge-puzles">${b.puzzles} puzzles</span>
                        </div>
                        <div class="enlaces-libro">
                            <a href="${b.gumroadUrl}" target="_blank" rel="noopener" class="btn-comprar-gumroad">${gumroadLabel}</a>
                            ${b.amazonUrl ? `<a href="${b.amazonUrl}" target="_blank" rel="noopener" class="btn-ver-libro">Paperback (Amazon)</a>` : ''}
                            <a href="${practiceHref}" class="btn-ver-libro">Practice Free</a>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    // 2. Gumroad CTA button in hero
    const btnGumroad = document.getElementById('btn-opening-gumroad');
    if (btnGumroad && typeof EN_CATALOG_SERIES !== 'undefined') {
        const serie = EN_CATALOG_SERIES.find(s => s.id === seriesId);
        if (serie && serie.gumroadUrl) {
            btnGumroad.href = serie.gumroadUrl;
            btnGumroad.textContent = serie.gumroadUrl.includes('/l/')
                ? `Get Digital Pack (${serie.price})`
                : 'View Digital Store';
        }
    }

    // 3. Interactive live sample puzzle from this opening
    const feedbackEl = document.getElementById('opening-feedback');
    const btnOtro = document.getElementById('btn-opening-next');
    const btnPista = document.getElementById('btn-opening-hint');

    try {
        const all = await cargarPuzlesCSV('../../posiciones/puzles_muestra.csv');
        const list = barajarArray(filtrarPuzles(all, { apertura: openingKeyEs }));
        if (list.length === 0) return;

        let idx = 0;
        const engine = new TableroPuzle('tablero-apertura', {
            strictMode: false,
            onListo: ({ color }) => {
                const sideText = color === 'w' ? 'White to move' : 'Black to move';
                feedbackEl.className = 'feedback-banner';
                feedbackEl.innerHTML = `<span>${sideText} · ELO ${list[idx].rating}</span><span class="feedback-sub">Find the winning tactic in this ${collectionEn} position.</span>`;
            },
            onAciertoParcial: () => {
                feedbackEl.className = 'feedback-banner correcto';
                feedbackEl.innerHTML = `<span>Good move! Keep the combination going...</span>`;
            },
            onResuelto: () => {
                feedbackEl.className = 'feedback-banner correcto';
                feedbackEl.innerHTML = `<span>Puzzle solved!</span><span class="feedback-sub">Try another ${collectionEn} tactic or launch the full free trainer.</span>`;
            },
            onError: () => {
                feedbackEl.className = 'feedback-banner error';
                feedbackEl.innerHTML = `<span>Not the best move. Try again or click Hint.</span>`;
            }
        });

        engine.cargarPuzle(list[idx]);

        btnPista.addEventListener('click', () => {
            const p = engine.darPista();
            if (!p) return;
            feedbackEl.className = 'feedback-banner pista';
            feedbackEl.innerHTML = p.nivel === 1
                ? `<span>Hint: move the piece on ${p.from.toUpperCase()}</span>`
                : `<span>Move: ${p.from.toUpperCase()} → ${p.to.toUpperCase()}</span>`;
        });

        btnOtro.addEventListener('click', () => {
            idx = (idx + 1) % list.length;
            feedbackEl.className = 'feedback-banner';
            feedbackEl.innerHTML = `<span>Loading next ${collectionEn} position...</span>`;
            engine.cargarPuzle(list[idx]);
        });
    } catch (e) {
        console.warn('Could not load sample puzzle on opening page:', e);
    }
});
