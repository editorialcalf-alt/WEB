/* ==========================================
   EDITORIAL CALF - UTILIDADES COMPARTIDAS
   ========================================== */

const CALF_APERTURAS_MAP = {
    "Sistema Londres": ["london"],
    "Cuatro Caballos": ["four", "knights"],
    "Siciliana": ["sicilian"],
    "Defensa Caro-Kann": ["caro", "kann"],
    "Gambito de Dama": ["queen", "gambit"],
    "Italiana": ["italian"],
    "Ruy López": ["ruy", "lopez"]
};

const CALF_BG_MAP = {
    "Sistema Londres": "bg-londres",
    "Cuatro Caballos": "bg-cuatro-caballos",
    "Siciliana": "bg-siciliana",
    "Defensa Caro-Kann": "bg-caro-kann",
    "Gambito de Dama": "bg-gambito-dama",
    "Italiana": "bg-italiana",
    "Ruy López": "bg-ruy-lopez",
    "Laberintos de Ajedrez": "bg-londres",
    "Ajedrez Solitario": "bg-gambito-dama",
    "Visión a Ciegas": "bg-caro-kann",
    "Recorridos del Caballo": "bg-cuatro-caballos"
};

const CALF_TEMAS_ES = {
    mate: "Jaque mate",
    mateIn1: "Mate en 1",
    mateIn2: "Mate en 2",
    mateIn3: "Mate en 3",
    mateIn4: "Mate en 4",
    fork: "Ataque doble (Horquilla)",
    pin: "Clavada",
    skewer: "Rayos X (Enfilada)",
    discoveredAttack: "Ataque descubierto",
    doubleCheck: "Jaque doble",
    sacrifice: "Sacrificio",
    deflection: "Desviación",
    attraction: "Atracción",
    clearance: "Despeje",
    interference: "Interferencia",
    trappedPiece: "Pieza atrapada",
    hangingPiece: "Pieza indefensa",
    backRankMate: "Mate del pasillo",
    smotheredMate: "Mate de la coz",
    kingsideAttack: "Ataque al enroque",
    queensideAttack: "Ataque en el flanco de dama",
    exposedKing: "Rey expuesto",
    attackingF2F7: "Ataque a f2/f7",
    advancedPawn: "Peón avanzado",
    promotion: "Coronación",
    enPassant: "Captura al paso",
    quietMove: "Jugada tranquila",
    zugzwang: "Zugzwang",
    xRayAttack: "Ataque por rayos X",
    capturingDefender: "Eliminar al defensor",
    intermezzo: "Jugada intermedia",
    crushing: "Ventaja decisiva",
    advantage: "Ventaja material/posicional",
    opening: "Apertura",
    middlegame: "Medio juego",
    endgame: "Final"
};

const CALF_RANGOS_ELO = [
    "300-599",
    "600-899",
    "900-1199",
    "1200-1499",
    "1500-1799",
    "1800-2099",
    "2100-2399",
    "2400-2699",
    "2700-2999",
    "3000-3299"
];

function barajarArray(array) {
    const copia = [...array];
    let indiceActual = copia.length;
    while (indiceActual !== 0) {
        const indiceAleatorio = Math.floor(Math.random() * indiceActual);
        indiceActual--;
        [copia[indiceActual], copia[indiceAleatorio]] = [copia[indiceAleatorio], copia[indiceActual]];
    }
    return copia;
}

function obtenerPiezaPorElo(elo, nivel) {
    if (!elo || elo === '-') {
        switch (nivel) {
            case 'Principiante':
            case 'Beginner': return '♟';
            case 'Intermedio':
            case 'Intermediate': return '♝';
            case 'Avanzado':
            case 'Advanced': return '♛';
            default: return '♟';
        }
    }

    if (typeof elo === 'number') {
        if (elo < 900) return '♟';
        if (elo < 1450) return '♞';
        if (elo < 1800) return '♝';
        if (elo < 2100) return '♜';
        if (elo < 2700) return '♛';
        return '♚';
    }

    const partes = String(elo).split('-').map(s => parseInt(s, 10)).filter(n => !isNaN(n));
    const minElo = partes[0] ?? 0;
    const maxElo = partes.length > 1 ? partes[1] : minElo;

    // Rangos amplios de 3 volúmenes (ej. Sistema Londres 300-1199 / 1200-1799 / 1800-2999)
    if (minElo <= 300 && maxElo <= 1199) return '♟';
    if (minElo >= 1800 && maxElo >= 2800) return '♛';

    // Escala coherente por nivel real alcanzado (techo del volumen):
    // 0-900 -> ♟ | 900-1450 -> ♞ | 1450-1799 -> ♝ | 1800-2099 -> ♜ | 2100-2699 -> ♛ | 2700+ -> ♚
    if (maxElo <= 900) return '♟';
    if (maxElo <= 1450) return '♞';
    if (maxElo <= 1799) return '♝';
    if (maxElo <= 2099) return '♜';
    if (maxElo <= 2699) return '♛';
    return '♚';
}

function obtenerClaseFondo(apertura) {
    return CALF_BG_MAP[apertura] || "bg-default";
}

function coincideApertura(aperturaCsv, claves) {
    if (!aperturaCsv || !claves || claves.length === 0) return false;
    const textoNormalizado = aperturaCsv.toLowerCase().replace(/['"_-]/g, ' ');
    return claves.every(clave => textoNormalizado.includes(clave));
}

function detectarAperturaCalf(aperturaCsv) {
    for (const [nombreCalf, claves] of Object.entries(CALF_APERTURAS_MAP)) {
        if (coincideApertura(aperturaCsv, claves)) {
            return nombreCalf;
        }
    }
    return null;
}

function formatearNombreApertura(rawName) {
    if (!rawName) return "Apertura general";
    const matchCalf = detectarAperturaCalf(rawName);
    if (matchCalf) return matchCalf;
    return rawName.replace(/_/g, ' ').trim();
}

function traducirTemas(themesArr) {
    if (!Array.isArray(themesArr)) return [];
    const ignorar = new Set(["short", "long", "veryLong", "oneMove", "master", "masterVsMaster", "superGM"]);
    const traducidos = [];
    for (const t of themesArr) {
        if (ignorar.has(t)) continue;
        if (CALF_TEMAS_ES[t]) {
            traducidos.push(CALF_TEMAS_ES[t]);
        }
    }
    return traducidos.slice(0, 4);
}

function clasificarElo(elo) {
    const e = Math.round(elo);
    let nivel = "Intermedio";
    let franjaLibro = "1200-1500";
    let franjaCsv = "1200-1499";
    let descripcion = "Tienes una buena base táctica y reconoces patrones intermedios con soltura.";

    if (e < 600) {
        nivel = "Principiante";
        franjaLibro = "300-600";
        franjaCsv = "300-599";
        descripcion = "Estás dando tus primeros pasos tácticos. Afianzar mates básicos y piezas indefensas disparará tu nivel.";
    } else if (e < 900) {
        nivel = "Principiante";
        franjaLibro = "600-900";
        franjaCsv = "600-899";
        descripcion = "Ya ves amenazas directas y mates simples. El siguiente salto es dominar horquillas y clavadas rápidas.";
    } else if (e < 1200) {
        nivel = "Principiante";
        franjaLibro = "900-1200";
        franjaCsv = "900-1199";
        descripcion = "Base sólida de principiante avanzado. Estás listo para secuencias de 2 jugadas en tus aperturas.";
    } else if (e < 1500) {
        nivel = "Intermedio";
        franjaLibro = "1200-1500";
        franjaCsv = "1200-1499";
        descripcion = "Nivel de jugador de club en progresión. Entrenar patrones específicos de tu repertorio marcará la diferencia.";
    } else if (e < 1800) {
        nivel = "Intermedio";
        franjaLibro = "1500-1800";
        franjaCsv = "1500-1799";
        descripcion = "Buena visión combinativa. Ya resuelves tácticas de varios movimientos con ataques descubiertos y desviaciones.";
    } else if (e < 2100) {
        nivel = "Intermedio";
        franjaLibro = "1800-2100";
        franjaCsv = "1800-2099";
        descripcion = "Jugador intermedio-fuerte. Calculas variantes concretas y detectas sacrificios típicos de apertura.";
    } else if (e < 2400) {
        nivel = "Avanzado";
        franjaLibro = "2100-2400";
        franjaCsv = "2100-2399";
        descripcion = "Cálculo avanzado. Encuentras recursos sutiles, jugadas intermedias y combinaciones profundas.";
    } else {
        nivel = "Avanzado";
        franjaLibro = "2400-2700";
        franjaCsv = "2400-2699";
        descripcion = "Nivel táctico de élite. Dominas combinaciones complejas y sacrificios posicionales de alta precisión.";
    }

    return { elo: e, nivel, franjaLibro, franjaCsv, descripcion };
}

function recomendarLibrosPorElo(eloEstimado, aperturaPreferida = 'todas', maxLibros = 4) {
    if (typeof catalogoLibros === 'undefined') return [];
    const info = clasificarElo(eloEstimado);

    const puntuar = (libro) => {
        let score = 0;
        if (aperturaPreferida && aperturaPreferida !== 'todas' && libro.apertura === aperturaPreferida) {
            score += 100;
        }
        if (libro.elo === info.franjaLibro) {
            score += 50;
        } else if (libro.elo === '-' && libro.nivel === info.nivel) {
            score += 42;
        } else if (libro.elo !== '-') {
            const [minE, maxE] = libro.elo.split('-').map(Number);
            const centro = (minE + maxE) / 2;
            const dist = Math.abs(centro - eloEstimado);
            score += Math.max(0, 40 - dist / 25);
        }
        if (libro.link && libro.link !== '' && libro.link !== '#') {
            score += 5;
        }
        return score;
    };

    const ordenados = [...catalogoLibros].sort((a, b) => puntuar(b) - puntuar(a));
    // Aseguramos variedad de aperturas si aperturaPreferida === 'todas'
    if (!aperturaPreferida || aperturaPreferida === 'todas') {
        const seleccion = [];
        const vistas = new Set();
        for (const libro of ordenados) {
            if (!vistas.has(libro.apertura)) {
                seleccion.push(libro);
                vistas.add(libro.apertura);
            }
            if (seleccion.length >= maxLibros) break;
        }
        return seleccion;
    }

    return ordenados.slice(0, maxLibros);
}

function generarTarjetaLibroHTML(libro, textoEloPrefijo = 'ELO', prefijoRuta = '') {
    const iconoPieza = obtenerPiezaPorElo(libro.elo, libro.nivel);
    const claseFondo = obtenerClaseFondo(libro.apertura);
    const linkGumroad = libro.linkGumroad || (typeof obtenerLinkGumroadLibro === 'function' ? obtenerLinkGumroadLibro(libro) : '');
    const hrefFicha = libro.demoUrl ? `${prefijoRuta}${libro.demoUrl}` : `${prefijoRuta}libro.html?id=${libro.id}`;
    const textoFicha = libro.demoUrl ? 'Probar / Ver' : 'Ver ficha';

    const accionesHTML = linkGumroad
        ? `<div class="tarjeta-acciones">
               <a href="${hrefFicha}" class="btn-card-ficha">${textoFicha}</a>
               <a href="${linkGumroad}" class="btn-card-gumroad" target="_blank" rel="noopener">Digital</a>
           </div>`
        : '';

    return `
        <div class="tarjeta-libro">
            <a href="${hrefFicha}" class="tarjeta-enlace-ficha">
                <div class="tarjeta-portada tablero-bg ${claseFondo}">
                    <div class="pieza-ajedrez">${iconoPieza}</div>
                </div>
                <div class="tarjeta-info">
                    <h3>${libro.titulo}</h3>
                    <div class="etiquetas">
                        <span class="badge badge-apertura">${libro.apertura}</span>
                        <span class="badge badge-nivel">${libro.nivel}</span>
                        ${libro.elo && libro.elo !== '-' ? `<span class="badge badge-elo">${textoEloPrefijo} ${libro.elo}</span>` : ''}
                    </div>
                </div>
            </a>
            ${accionesHTML}
        </div>
    `;
}
