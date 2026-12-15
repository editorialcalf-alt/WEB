/* ==========================================
   CONFIGURACIÓN DE TIENDA (GUMROAD Y CUPÓN QR)
   Edita este único archivo para actualizar tus
   enlaces de Gumroad o el cupón para lectores.
   ========================================== */

const CALF_TIENDA_CONFIG = {
    // URL principal de tu tienda en Gumroad
    gumroadTiendaUrl: "https://editorialcalf.gumroad.com",
    gumroadLaberintos: "https://editorialcalf.gumroad.com/l/laberintos-ajedrez",
    gumroadSolitario: "https://editorialcalf.gumroad.com/l/ajedrez-solitario",
    gumroadVision: "https://editorialcalf.gumroad.com/l/vision-a-ciegas",
    gumroadRecorridos: "https://editorialcalf.gumroad.com/l/recorridos-caballo",
    gumroadEN: {
        chessMazes: "https://editorialcalf.gumroad.com/l/chess-mazes",
        solitaireChess: "https://editorialcalf.gumroad.com/l/solitaire-chess",
        blindfoldChess: "https://editorialcalf.gumroad.com/l/blindfold-chess",
        knightsTour: "https://editorialcalf.gumroad.com/l/knights-tour",
        londonSystem: "https://editorialcalf.gumroad.com/l/london-system",
        caroKann: "https://editorialcalf.gumroad.com/l/caro-kann-en",
        queensGambit: "https://editorialcalf.gumroad.com/l/queens-gambit",
        sicilianDefense: "https://editorialcalf.gumroad.com/l/sicilian-defense",
        italianGame: "https://editorialcalf.gumroad.com/l/italian-game",
        ruyLopez: "https://editorialcalf.gumroad.com/l/ruy-lopez-en",
        fourKnights: "https://editorialcalf.gumroad.com/l/four-knights"
    },

    // Enlaces por apertura (usados automáticamente en libro.html y lectores.html)
    gumroadPorApertura: {
        "Sistema Londres": "https://editorialcalf.gumroad.com/l/sistema-londres",
        "Cuatro Caballos": "https://editorialcalf.gumroad.com/l/cuatro-caballos",
        "Siciliana": "https://editorialcalf.gumroad.com/l/siciliana",
        "Defensa Caro-Kann": "https://editorialcalf.gumroad.com/l/caro-kann",
        "Gambito de Dama": "https://editorialcalf.gumroad.com/l/gambito-de-dama",
        "Italiana": "https://editorialcalf.gumroad.com/l/italiana",
        "Ruy López": "https://editorialcalf.gumroad.com/l/ruy-lopez"
    },

    // Enlaces por ID de serie (usados en serie.html y aperturas/*.html)
    gumroadSeries: {
        "sistema-londres": "https://editorialcalf.gumroad.com/l/sistema-londres",
        "cuatro-caballos": "https://editorialcalf.gumroad.com/l/cuatro-caballos",
        "siciliana": "https://editorialcalf.gumroad.com/l/siciliana",
        "defensa-caro-kann": "https://editorialcalf.gumroad.com/l/caro-kann",
        "gambito-dama": "https://editorialcalf.gumroad.com/l/gambito-de-dama",
        "italiana": "https://editorialcalf.gumroad.com/l/italiana",
        "ruy-lopez": "https://editorialcalf.gumroad.com/l/ruy-lopez"
    },

    // Enlaces opcionales por ID concreto de libro (si algún día vendes uno suelto aparte)
    gumroadLibros: {},

    // Cupón activo en Gumroad para lectores que escanean el QR del libro físico
    cuponLectores: "LECTORCALF20",
    descuentoTexto: "20% de descuento en packs digitales interactivos"
};

function obtenerLinkGumroadLibro(libro) {
    if (!libro) return "";
    if (libro.linkGumroad && libro.linkGumroad !== '#') return libro.linkGumroad;
    if (CALF_TIENDA_CONFIG.gumroadLibros[libro.id]) return CALF_TIENDA_CONFIG.gumroadLibros[libro.id];
    if (CALF_TIENDA_CONFIG.gumroadPorApertura[libro.apertura]) {
        return CALF_TIENDA_CONFIG.gumroadPorApertura[libro.apertura];
    }
    return CALF_TIENDA_CONFIG.gumroadTiendaUrl || "";
}

function obtenerLinkGumroadSerie(serieId) {
    if (serieId && CALF_TIENDA_CONFIG.gumroadSeries[serieId]) {
        return CALF_TIENDA_CONFIG.gumroadSeries[serieId];
    }
    return CALF_TIENDA_CONFIG.gumroadTiendaUrl || "";
}
