/* ==========================================
   LÓGICA DE SERIE COMPLETA (serie.html)
   ========================================== */

window.addEventListener('load', () => {
    const params = new URLSearchParams(window.location.search);
    const serieId = params.get('id');

    const serieEncontrada = typeof series !== 'undefined'
        ? series.find(s => s.id === serieId)
        : null;
    const contenedor = document.getElementById('serie-contenido');

    if (serieEncontrada) {
        document.title = `Serie ${serieEncontrada.nombre} | CALF`;

        const libros = serieEncontrada.librosId
            .map(id => catalogoLibros.find(l => l.id === id))
            .filter(Boolean);

        const totalProblemas = libros.reduce((sum, l) => sum + (l.problemas || 0), 0);
        const nivelMinimo = libros[0]?.nivel || 'Variable';
        const nivelMaximo = libros[libros.length - 1]?.nivel || 'Variable';
        const linkGumroadSerie = typeof obtenerLinkGumroadSerie === 'function' ? obtenerLinkGumroadSerie(serieEncontrada.id) : '';
        const accionDigitalHTML = linkGumroadSerie
            ? `<a href="${linkGumroadSerie}" class="btn-primary" target="_blank" rel="noopener">⚡ Ver Pack Digital en Gumroad</a>`
            : `<button class="btn-secondary" disabled>⚡ Pack Digital interactivo (Próximamente en Gumroad)</button>`;

        contenedor.innerHTML = `
            <div class="header-serie">
                <h1>${serieEncontrada.nombre}</h1>
                <p>${serieEncontrada.descripcion}</p>
                <div class="stats-serie">
                    <div class="stat-item">
                        <span class="stat-label">📚 Volúmenes</span>
                        <span class="stat-valor">${libros.length}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">🧩 Total Problemas</span>
                        <span class="stat-valor">${totalProblemas.toLocaleString()}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">📊 Rango de Niveles</span>
                        <span class="stat-valor">${nivelMinimo} → ${nivelMaximo}</span>
                    </div>
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 0.85rem; margin-top: 1.5rem;">
                    ${accionDigitalHTML}
                    <a href="problemas.html?apertura=${encodeURIComponent(serieEncontrada.nombre)}" class="btn-secondary">♟ Practicar problemas gratis de ${serieEncontrada.nombre}</a>
                </div>
            </div>

            <h2>Volúmenes de la Serie</h2>
            <div class="grid-libros">
                ${libros.map(libro => generarTarjetaLibroHTML(libro, 'Nivel')).join('')}
            </div>
        `;
    } else {
        contenedor.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h1 style="font-family: 'Playfair Display', serif; font-size: 2rem; color: var(--primary); margin-bottom: 1rem;">🎯 Serie no encontrada</h1>
                <p style="color: var(--text-light); margin-bottom: 2rem;">Lo sentimos, no pudimos encontrar la serie que buscas.</p>
                <a href="index.html?modo=series" class="btn-primary">← Volver a Series</a>
            </div>
        `;
    }
});
