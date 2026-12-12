/* ==========================================
   CARGA Y FILTRADO DE PUZLES (CSV + FALLBACK LOCAL)
   ========================================== */

let _cachePuzles = null;

function normalizarPuzle({ id, fen, movesRaw, rating, rangoElo, apertura, variante, themesRaw, gameUrl }) {
    const moves = Array.isArray(movesRaw)
        ? movesRaw
        : (movesRaw ? String(movesRaw).split(/\s+/).filter(Boolean) : []);
    const themes = Array.isArray(themesRaw)
        ? themesRaw
        : (themesRaw ? String(themesRaw).split(/\s+/).filter(Boolean) : []);
    const aperturaRaw = apertura || '';

    return {
        id: id || '',
        fen: fen || '',
        moves,
        rating: parseInt(rating, 10) || 1200,
        rangoElo: rangoElo || '',
        apertura: aperturaRaw,
        aperturaCalf: detectarAperturaCalf(aperturaRaw),
        aperturaLabel: formatearNombreApertura(aperturaRaw),
        variante: (variante || '').replace(/_/g, ' ').trim(),
        themes,
        gameUrl: gameUrl || ''
    };
}

function parsearCSV(texto) {
    const filas = texto.trim().replace(/\r/g, '').split('\n');
    if (filas.length < 2) return [];
    const cabeceras = filas[0].split(',').map(c => c.trim().toLowerCase());

    return filas.slice(1).map(fila => {
        const valores = fila.split(',');
        const obj = {};
        cabeceras.forEach((cabecera, i) => {
            obj[cabecera] = valores[i] ? valores[i].trim() : '';
        });

        return normalizarPuzle({
            id: obj.puzzleid,
            fen: obj.fen,
            movesRaw: obj.moves || obj.solucion,
            rating: obj.rating || obj.elo_base,
            rangoElo: obj.rangoelo || obj.franja_elo,
            apertura: obj.apertura || obj.apertura_principal,
            variante: obj.variante || obj.subvariante,
            themesRaw: obj.themes,
            gameUrl: obj.gameurl
        });
    }).filter(p => p.fen && p.moves.length >= 2);
}

function cargarDesdeBundleLocal() {
    if (!Array.isArray(window.PUZLES_MUESTRA)) return null;
    return window.PUZLES_MUESTRA.map(row => normalizarPuzle({
        id: row[0],
        fen: row[1],
        movesRaw: row[2],
        rating: row[3],
        rangoElo: row[4],
        apertura: row[5],
        variante: row[6],
        themesRaw: row[7],
        gameUrl: row[8]
    })).filter(p => p.fen && p.moves.length >= 2);
}

async function cargarPuzlesCSV(ruta = 'posiciones/puzles_muestra.csv') {
    if (_cachePuzles) return _cachePuzles;

    // Si se abre como archivo local (file://), usar directamente el bundle JS (evita bloqueo CORS)
    if (window.location.protocol === 'file:') {
        const locales = cargarDesdeBundleLocal();
        if (locales && locales.length > 0) {
            _cachePuzles = locales;
            return _cachePuzles;
        }
    }

    // En servidor HTTP/GitHub Pages, intentar primero el CSV actualizado y caer al bundle JS si falla
    try {
        const response = await fetch(ruta);
        if (response.ok) {
            const texto = await response.text();
            _cachePuzles = parsearCSV(texto);
            return _cachePuzles;
        }
    } catch (_) {
        // Caemos al fallback local
    }

    const locales = cargarDesdeBundleLocal();
    if (locales && locales.length > 0) {
        _cachePuzles = locales;
        return _cachePuzles;
    }

    throw new Error('No se pudo cargar la base de puzles.');
}

function filtrarPuzles(puzles, { apertura = 'todas', rangoElo = 'todos' } = {}) {
    return puzles.filter(p => {
        let okApertura = true;
        if (apertura && apertura !== 'todas') {
            if (CALF_APERTURAS_MAP[apertura]) {
                okApertura = coincideApertura(p.apertura, CALF_APERTURAS_MAP[apertura]);
            } else {
                okApertura = p.apertura === apertura;
            }
        }

        let okElo = true;
        if (rangoElo && rangoElo !== 'todos') {
            if (rangoElo === '2700+') {
                okElo = p.rating >= 2700;
            } else {
                okElo = p.rangoElo === rangoElo;
            }
        }

        return okApertura && okElo;
    });
}
