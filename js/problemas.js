/* ==========================================
   ENTRENADOR DE PROBLEMAS GRATIS (problemas.html)
   ========================================== */

const STORAGE_STATS_KEY = 'calf_problemas_stats_v1';

const estadoProb = {
    todos: [],
    filtrados: [],
    colaIndices: [],
    actual: null,
    tablero: null,
    solucionMostrada: false,
    pistaUsada: false,
    yaContado: false,
    stats: { resueltos: 0, racha: 0, mejorRacha: 0 }
};

function cargarStats() {
    try {
        const raw = localStorage.getItem(STORAGE_STATS_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            estadoProb.stats = {
                resueltos: Number(parsed.resueltos) || 0,
                racha: Number(parsed.racha) || 0,
                mejorRacha: Number(parsed.mejorRacha) || 0
            };
        }
    } catch (_) {
        // Ignorar si localStorage no está disponible
    }
    pintarStats();
}

function guardarStats() {
    try {
        localStorage.setItem(STORAGE_STATS_KEY, JSON.stringify(estadoProb.stats));
    } catch (_) {
        // Ignorar si localStorage está bloqueado
    }
    pintarStats();
}

function pintarStats() {
    document.getElementById('stat-resueltos').textContent = estadoProb.stats.resueltos;
    document.getElementById('stat-racha').textContent = estadoProb.stats.racha;
    document.getElementById('stat-mejor').textContent = estadoProb.stats.mejorRacha;
}

function mostrarFeedbackProb(titulo, subtitulo = '', tipo = '') {
    const el = document.getElementById('prob-feedback');
    el.className = `feedback-banner ${tipo}`.trim();
    el.innerHTML = `<span>${titulo}</span>${subtitulo ? `<span class="feedback-sub">${subtitulo}</span>` : ''}`;
}

function mostrarTemasProb(puzle) {
    const temasEl = document.getElementById('prob-temas');
    const traducidos = traducirTemas(puzle.themes);
    if (traducidos.length === 0) {
        temasEl.classList.add('oculto');
        return;
    }
    temasEl.innerHTML = traducidos.map(t => `<span class="tema-chip">${t}</span>`).join('');
    temasEl.classList.remove('oculto');
}

function actualizarLibroRelacionado(puzle) {
    const caja = document.getElementById('caja-libro-relacionado');
    const contenido = document.getElementById('contenido-libro-relacionado');
    if (typeof catalogoLibros === 'undefined' || !puzle) {
        caja.classList.add('oculto');
        return;
    }

    const recomendados = recomendarLibrosPorElo(puzle.rating, puzle.aperturaCalf || 'todas', 1);
    if (recomendados.length === 0) {
        caja.classList.add('oculto');
        return;
    }

    const libro = recomendados[0];
    const icono = obtenerPiezaPorElo(libro.elo, libro.nivel);
    const claseFondo = obtenerClaseFondo(libro.apertura);

    contenido.innerHTML = `
        <a href="libro.html?id=${libro.id}" class="libro-relacionado">
            <div class="libro-mini-portada tablero-bg ${claseFondo}">
                <div class="pieza-ajedrez">${icono}</div>
            </div>
            <div class="libro-relacionado-info">
                <h4>${libro.titulo}</h4>
                <p>${libro.problemas} ejercicios de nivel ${libro.nivel}${libro.elo !== '-' ? ` (ELO ${libro.elo})` : ''}.</p>
                <div class="etiquetas">
                    <span class="badge badge-apertura">${libro.apertura}</span>
                    <span class="badge badge-nivel">${libro.nivel}</span>
                </div>
            </div>
        </a>
    `;
    caja.classList.remove('oculto');
}

function poblarSelectorAperturas(puzles) {
    const select = document.getElementById('filtro-prob-apertura');
    select.innerHTML = `<option value="todas">Todas las aperturas (${puzles.length.toLocaleString()})</option>`;

    // Grupo 1: Las 7 aperturas del catálogo CALF
    const grupoCalf = document.createElement('optgroup');
    grupoCalf.label = 'Colecciones Editorial CALF';
    Object.keys(CALF_APERTURAS_MAP).forEach(nombreCalf => {
        const count = filtrarPuzles(puzles, { apertura: nombreCalf }).length;
        if (count > 0) {
            const opt = document.createElement('option');
            opt.value = nombreCalf;
            opt.textContent = `${nombreCalf} (${count})`;
            grupoCalf.appendChild(opt);
        }
    });
    select.appendChild(grupoCalf);

    // Grupo 2: Otras aperturas presentes en el CSV
    const conteoOtras = new Map();
    puzles.forEach(p => {
        if (!p.aperturaCalf && p.apertura) {
            conteoOtras.set(p.apertura, (conteoOtras.get(p.apertura) || 0) + 1);
        }
    });

    const otrasOrdenadas = [...conteoOtras.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    if (otrasOrdenadas.length > 0) {
        const grupoOtras = document.createElement('optgroup');
        grupoOtras.label = 'Otras aperturas disponibles';
        otrasOrdenadas.forEach(([raw, count]) => {
            const opt = document.createElement('option');
            opt.value = raw;
            opt.textContent = `${raw.replace(/_/g, ' ')} (${count})`;
            grupoOtras.appendChild(opt);
        });
        select.appendChild(grupoOtras);
    }
}

function reconstruirCola() {
    const indices = estadoProb.filtrados.map((_, idx) => idx);
    estadoProb.colaIndices = barajarArray(indices);
}

function cargarSiguientePuzle() {
    if (estadoProb.filtrados.length === 0) {
        estadoProb.actual = null;
        document.getElementById('prob-turno-texto').textContent = 'Sin resultados';
        document.getElementById('prob-badge-apertura').textContent = '—';
        document.getElementById('prob-badge-elo').textContent = '—';
        document.getElementById('prob-variante').textContent = 'Prueba a ampliar el filtro de apertura o ELO.';
        document.getElementById('prob-temas').classList.add('oculto');
        document.getElementById('caja-libro-relacionado').classList.add('oculto');
        mostrarFeedbackProb(
            'No hay problemas con esta combinación de filtros.',
            'Selecciona otro rango de ELO o "Todas las aperturas".',
            'error'
        );
        return;
    }

    if (estadoProb.colaIndices.length === 0) {
        reconstruirCola();
    }

    const idx = estadoProb.colaIndices.pop();
    const puzle = estadoProb.filtrados[idx];
    estadoProb.actual = puzle;
    estadoProb.solucionMostrada = false;
    estadoProb.pistaUsada = false;
    estadoProb.yaContado = false;

    document.getElementById('prob-badge-apertura').textContent = puzle.aperturaLabel;
    document.getElementById('prob-badge-elo').textContent = `ELO ${puzle.rating}`;
    document.getElementById('prob-variante').textContent = puzle.variante || puzle.aperturaLabel;
    document.getElementById('prob-temas').classList.add('oculto');

    document.getElementById('btn-prob-pista').disabled = false;
    document.getElementById('btn-prob-solucion').disabled = false;
    document.getElementById('btn-prob-solucion').textContent = '👁️ Ver solución';

    mostrarFeedbackProb('Observa la jugada del rival...', 'Encuentra la mejor continuación táctica.');
    actualizarLibroRelacionado(puzle);

    estadoProb.tablero.cargarPuzle(puzle);
}

function aplicarFiltros() {
    const apertura = document.getElementById('filtro-prob-apertura').value;
    const rangoElo = document.getElementById('filtro-prob-elo').value;

    estadoProb.filtrados = filtrarPuzles(estadoProb.todos, { apertura, rangoElo });
    const count = estadoProb.filtrados.length;
    document.getElementById('contador-puzles').textContent =
        `${count.toLocaleString()} ${count === 1 ? 'problema disponible' : 'problemas disponibles'}`;

    reconstruirCola();
    cargarSiguientePuzle();
}

window.addEventListener('load', async () => {
    cargarStats();

    estadoProb.tablero = new TableroPuzle('tablero-problemas', {
        strictMode: false,
        onListo: ({ colorJugador, colorTexto }) => {
            const dot = document.getElementById('prob-turno-dot');
            dot.className = `turno-dot ${colorJugador === 'white' ? 'blancas' : 'negras'}`;
            document.getElementById('prob-turno-texto').textContent = `Juegan ${colorTexto}`;
            mostrarFeedbackProb(`Tu turno (${colorTexto})`, 'Encuentra la jugada ganadora.');
        },
        onAciertoParcial: () => {
            mostrarFeedbackProb('¡Muy bien! Sigue la combinación...', 'El rival responde, continúa calculando.', 'correcto');
        },
        onResuelto: ({ errores }) => {
            const limpio = errores === 0 && !estadoProb.pistaUsada && !estadoProb.solucionMostrada;
            mostrarFeedbackProb(
                '¡Problema resuelto! 🎯',
                limpio ? 'Impecable, a la primera y sin pistas.' : 'Buen trabajo. Pulsa "Siguiente" para otro reto.',
                'correcto'
            );
            mostrarTemasProb(estadoProb.actual);
            document.getElementById('btn-prob-pista').disabled = true;
            document.getElementById('btn-prob-solucion').disabled = true;

            if (!estadoProb.yaContado && !estadoProb.solucionMostrada) {
                estadoProb.yaContado = true;
                estadoProb.stats.resueltos++;
                if (limpio) {
                    estadoProb.stats.racha++;
                    if (estadoProb.stats.racha > estadoProb.stats.mejorRacha) {
                        estadoProb.stats.mejorRacha = estadoProb.stats.racha;
                    }
                } else {
                    estadoProb.stats.racha = 0;
                }
                guardarStats();
            }
        },
        onError: () => {
            mostrarFeedbackProb(
                'No es la mejor jugada. Intenta de nuevo.',
                'Si te atascas, puedes pedir una pista o ver la solución.',
                'error'
            );
            if (estadoProb.stats.racha > 0) {
                estadoProb.stats.racha = 0;
                guardarStats();
            }
        }
    });

    try {
        estadoProb.todos = await cargarPuzlesCSV();
        poblarSelectorAperturas(estadoProb.todos);

        // Aplicar parámetros URL si vienen de libro.html o test.html
        const params = new URLSearchParams(window.location.search);
        const aperturaParam = params.get('apertura');
        const eloParam = params.get('elo');

        const selApertura = document.getElementById('filtro-prob-apertura');
        const selElo = document.getElementById('filtro-prob-elo');

        if (aperturaParam && [...selApertura.options].some(o => o.value === aperturaParam)) {
            selApertura.value = aperturaParam;
        }
        if (eloParam && [...selElo.options].some(o => o.value === eloParam)) {
            selElo.value = eloParam;
        }

        aplicarFiltros();
    } catch (err) {
        console.error(err);
        document.getElementById('contador-puzles').textContent = 'Error de carga';
        mostrarFeedbackProb(
            'No se pudieron cargar los problemas.',
            'Abre la web desde GitHub Pages o un servidor local para leer el archivo CSV.',
            'error'
        );
    }

    document.getElementById('filtro-prob-apertura').addEventListener('change', aplicarFiltros);
    document.getElementById('filtro-prob-elo').addEventListener('change', aplicarFiltros);

    document.getElementById('btn-prob-pista').addEventListener('click', () => {
        if (!estadoProb.actual) return;
        const pista = estadoProb.tablero.darPista();
        if (!pista) return;

        estadoProb.pistaUsada = true;
        mostrarTemasProb(estadoProb.actual);
        if (pista.nivel === 1) {
            mostrarFeedbackProb(
                `💡 Pista: mueve la pieza en ${pista.from.toUpperCase()}`,
                'Pulsa "Pista" otra vez si quieres ver también la casilla de destino.',
                'pista'
            );
        } else {
            mostrarFeedbackProb(
                `💡 Jugada sugerida: ${pista.from.toUpperCase()} → ${pista.to.toUpperCase()}`,
                'Haz el movimiento en el tablero para continuar.',
                'pista'
            );
        }
    });

    document.getElementById('btn-prob-solucion').addEventListener('click', (e) => {
        if (!estadoProb.actual) return;
        estadoProb.solucionMostrada = true;
        estadoProb.stats.racha = 0;
        guardarStats();

        const btn = e.currentTarget;
        btn.disabled = true;
        document.getElementById('btn-prob-pista').disabled = true;
        btn.textContent = 'Reproduciendo...';
        mostrarTemasProb(estadoProb.actual);
        mostrarFeedbackProb('Mostrando la solución paso a paso...', 'Observa el patrón táctico y prueba el siguiente problema.', 'pista');

        estadoProb.tablero.mostrarSolucion(() => {
            btn.textContent = 'Solución vista ✓';
            mostrarFeedbackProb('Solución completada.', 'Puedes pulsar "Reintentar" para practicarla o avanzar al siguiente.', 'pista');
        });
    });

    document.getElementById('btn-prob-reintentar').addEventListener('click', () => {
        if (!estadoProb.actual) return;
        estadoProb.solucionMostrada = false;
        estadoProb.pistaUsada = false;
        document.getElementById('btn-prob-pista').disabled = false;
        document.getElementById('btn-prob-solucion').disabled = false;
        document.getElementById('btn-prob-solucion').textContent = '👁️ Ver solución';
        mostrarFeedbackProb('Reiniciando posición...', 'Observa la jugada del rival.');
        estadoProb.tablero.reiniciar();
    });

    document.getElementById('btn-prob-siguiente').addEventListener('click', cargarSiguientePuzle);
});
