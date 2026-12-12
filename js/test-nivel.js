/* ==========================================
   TEST DE NIVEL ADAPTATIVO (test.html)
   ========================================== */

const TOTAL_PREGUNTAS = 10;
const FACTORES_K = [320, 280, 240, 210, 180, 160, 140, 120, 100, 90];

const estadoTest = {
    puzles: [],
    usadosIds: new Set(),
    aperturaElegida: 'todas',
    eloEstimado: 1400,
    indiceActual: 0,
    puzleActual: null,
    historial: [], // { puzle, acertado, eloDespues }
    tablero: null,
    resueltoActual: false
};

function clampElo(val) {
    return Math.max(400, Math.min(2800, Math.round(val)));
}

function seleccionarSiguientePuzle() {
    const disponibles = estadoTest.puzles.filter(p => !estadoTest.usadosIds.has(p.id));
    if (disponibles.length === 0) return null;

    let candidatos = disponibles;
    if (estadoTest.aperturaElegida !== 'todas') {
        const deApertura = filtrarPuzles(disponibles, { apertura: estadoTest.aperturaElegida });
        const cercanosApertura = deApertura.filter(p => Math.abs(p.rating - estadoTest.eloEstimado) <= 500);
        if (cercanosApertura.length > 0) {
            candidatos = cercanosApertura;
        } else if (deApertura.length > 0 && estadoTest.indiceActual < 6) {
            candidatos = deApertura;
        }
    }

    candidatos.sort((a, b) => Math.abs(a.rating - estadoTest.eloEstimado) - Math.abs(b.rating - estadoTest.eloEstimado));
    const topN = candidatos.slice(0, Math.min(5, candidatos.length));
    const elegido = topN[Math.floor(Math.random() * topN.length)];
    estadoTest.usadosIds.add(elegido.id);
    return elegido;
}

function actualizarEloEstimado(ratingPuzle, puntajeReal) {
    const k = FACTORES_K[estadoTest.indiceActual] || 100;
    const esperado = 1 / (1 + Math.pow(10, (ratingPuzle - estadoTest.eloEstimado) / 400));
    estadoTest.eloEstimado = clampElo(estadoTest.eloEstimado + k * (puntajeReal - esperado));
}

function renderizarProgreso() {
    const numActual = estadoTest.indiceActual + 1;
    const aciertos = estadoTest.historial.filter(h => h.acertado).length;

    document.getElementById('test-contador').textContent = `Problema ${numActual} de ${TOTAL_PREGUNTAS}`;
    document.getElementById('test-aciertos-live').textContent = `${aciertos} ${aciertos === 1 ? 'acertado' : 'acertados'}`;
    document.getElementById('test-barra-relleno').style.width = `${(numActual / TOTAL_PREGUNTAS) * 100}%`;

    const dotsEl = document.getElementById('test-pasos-dots');
    dotsEl.innerHTML = '';
    for (let i = 0; i < TOTAL_PREGUNTAS; i++) {
        const dot = document.createElement('div');
        dot.className = 'paso-dot';
        if (i < estadoTest.historial.length) {
            dot.classList.add(estadoTest.historial[i].acertado ? 'ok' : 'fail');
        } else if (i === estadoTest.indiceActual) {
            dot.classList.add('actual');
        }
        dotsEl.appendChild(dot);
    }
}

function mostrarFeedbackTest(titulo, subtitulo = '', tipo = '') {
    const el = document.getElementById('test-feedback');
    el.className = `feedback-banner ${tipo}`.trim();
    el.innerHTML = `<span>${titulo}</span>${subtitulo ? `<span class="feedback-sub">${subtitulo}</span>` : ''}`;
}

function mostrarTemasPuzle(puzle) {
    const temasEl = document.getElementById('test-temas');
    const traducidos = traducirTemas(puzle.themes);
    if (traducidos.length === 0) {
        temasEl.classList.add('oculto');
        return;
    }
    temasEl.innerHTML = traducidos.map(t => `<span class="tema-chip">${t}</span>`).join('');
    temasEl.classList.remove('oculto');
}

function finalizarPreguntaActual(acertado, puntajeParcial = 0) {
    if (estadoTest.resueltoActual) return;
    estadoTest.resueltoActual = true;

    const puzle = estadoTest.puzleActual;
    const score = acertado ? 1 : puntajeParcial;
    actualizarEloEstimado(puzle.rating, score);

    estadoTest.historial.push({
        puzle,
        acertado,
        eloDespues: estadoTest.eloEstimado
    });

    // Revelar rating del problema y temas tácticos
    const badgeElo = document.getElementById('test-badge-elo');
    badgeElo.textContent = `ELO ${puzle.rating}`;
    badgeElo.classList.remove('oculto');
    mostrarTemasPuzle(puzle);
    renderizarProgreso();

    // Controles post-respuesta
    document.getElementById('btn-test-saltar').classList.add('oculto');
    const btnSolucion = document.getElementById('btn-test-solucion');
    const btnSiguiente = document.getElementById('btn-test-siguiente');

    if (!acertado) {
        btnSolucion.classList.remove('oculto');
        btnSolucion.disabled = false;
        btnSolucion.textContent = '👁️ Ver solución';
        btnSiguiente.classList.remove('btn-full');
    } else {
        btnSolucion.classList.add('oculto');
        btnSiguiente.classList.add('btn-full');
    }

    btnSiguiente.textContent = (estadoTest.indiceActual + 1 >= TOTAL_PREGUNTAS)
        ? 'Ver mis resultados →'
        : 'Siguiente problema →';
    btnSiguiente.classList.remove('oculto');
}

function cargarPreguntaActual() {
    const puzle = seleccionarSiguientePuzle();
    if (!puzle) {
        mostrarResultados();
        return;
    }

    estadoTest.puzleActual = puzle;
    estadoTest.resueltoActual = false;

    renderizarProgreso();

    document.getElementById('test-badge-apertura').textContent = puzle.aperturaLabel;
    document.getElementById('test-badge-elo').classList.add('oculto');
    document.getElementById('test-variante').textContent = puzle.variante || puzle.aperturaLabel;
    document.getElementById('test-temas').classList.add('oculto');

    document.getElementById('btn-test-solucion').classList.add('oculto');
    document.getElementById('btn-test-siguiente').classList.add('oculto');
    document.getElementById('btn-test-saltar').classList.remove('oculto');

    mostrarFeedbackTest('Observa la última jugada del rival...', 'Calcula con precisión: tienes un intento por ejercicio.');

    estadoTest.tablero.cargarPuzle(puzle);
}

function mostrarResultados() {
    document.getElementById('vista-test').classList.add('oculto');
    document.getElementById('vista-resultados').classList.remove('oculto');

    const info = clasificarElo(estadoTest.eloEstimado);
    const aciertos = estadoTest.historial.filter(h => h.acertado).length;

    document.getElementById('res-pieza').textContent = obtenerPiezaPorElo(info.elo, info.nivel);
    document.getElementById('res-elo').textContent = `${info.elo} ELO`;
    document.getElementById('res-nivel-titulo').textContent = `Nivel ${info.nivel}`;
    document.getElementById('res-descripcion').textContent = info.descripcion;
    document.getElementById('res-badge-franja').textContent = `Franja recomendada: ${info.franjaLibro}`;
    document.getElementById('res-badge-aciertos').textContent = `${aciertos} / ${estadoTest.historial.length} Acertados`;

    // Enlace a Problemas Gratis pre-filtrado por el nivel obtenido
    const paramsPractica = new URLSearchParams({ elo: info.franjaCsv });
    if (estadoTest.aperturaElegida !== 'todas') {
        paramsPractica.set('apertura', estadoTest.aperturaElegida);
    }
    document.getElementById('btn-practicar-nivel').href = `problemas.html?${paramsPractica.toString()}`;

    // Libros recomendados
    const recomendados = recomendarLibrosPorElo(info.elo, estadoTest.aperturaElegida, 4);
    const gridLibros = document.getElementById('res-libros-grid');
    gridLibros.innerHTML = recomendados.map(libro => generarTarjetaLibroHTML(libro, 'ELO')).join('');

    // Desglose de los 10 problemas
    const desgloseEl = document.getElementById('res-desglose');
    desgloseEl.innerHTML = estadoTest.historial.map((item, idx) => `
        <div class="desglose-item ${item.acertado ? 'ok' : 'fail'}">
            <div class="desglose-info">
                <strong>#${idx + 1} · ${item.puzle.aperturaLabel}</strong>
                <span>Dificultad: ${item.puzle.rating} ELO</span>
            </div>
            <div class="desglose-estado">${item.acertado ? '✓ Acertado' : '✕ Fallado'}</div>
        </div>
    `).join('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function iniciarTest() {
    const aperturaSelect = document.getElementById('test-apertura');
    const nivelActivo = document.querySelector('#selector-nivel-inicial .nivel-opcion.active');

    estadoTest.aperturaElegida = aperturaSelect.value;
    estadoTest.eloEstimado = nivelActivo ? parseInt(nivelActivo.dataset.elo, 10) : 1400;
    estadoTest.usadosIds = new Set();
    estadoTest.indiceActual = 0;
    estadoTest.historial = [];
    estadoTest.resueltoActual = false;

    document.getElementById('vista-intro').classList.add('oculto');
    document.getElementById('vista-resultados').classList.add('oculto');
    document.getElementById('vista-test').classList.remove('oculto');

    if (!estadoTest.tablero) {
        estadoTest.tablero = new TableroPuzle('tablero-test', {
            strictMode: true,
            onListo: ({ colorJugador, colorTexto }) => {
                const dot = document.getElementById('test-turno-dot');
                dot.className = `turno-dot ${colorJugador === 'white' ? 'blancas' : 'negras'}`;
                document.getElementById('test-turno-texto').textContent = `Juegan ${colorTexto}`;
                mostrarFeedbackTest(`Tu turno (${colorTexto})`, 'Encuentra la mejor continuación táctica.');
            },
            onAciertoParcial: () => {
                mostrarFeedbackTest('¡Buena jugada! Sigue calculando...', 'El rival responde, completa la secuencia.', 'correcto');
            },
            onResuelto: () => {
                mostrarFeedbackTest('¡Excelente! Problema resuelto 🎯', 'Has encontrado la secuencia ganadora.', 'correcto');
                finalizarPreguntaActual(true);
            },
            onError: ({ aciertosPrevios }) => {
                const parcial = aciertosPrevios > 0 ? 0.3 : 0;
                mostrarFeedbackTest(
                    'Esa no es la mejor jugada.',
                    'Puedes pulsar "Ver solución" para aprender el patrón antes de continuar.',
                    'error'
                );
                finalizarPreguntaActual(false, parcial);
            }
        });
    }

    cargarPreguntaActual();
}

window.addEventListener('load', async () => {
    // Preseleccionar apertura si viene en la URL (?apertura=Siciliana)
    const params = new URLSearchParams(window.location.search);
    const aperturaParam = params.get('apertura');
    const selApertura = document.getElementById('test-apertura');
    if (aperturaParam && selApertura && [...selApertura.options].some(o => o.value === aperturaParam)) {
        selApertura.value = aperturaParam;
    }

    // Selector de nivel inicial
    document.querySelectorAll('#selector-nivel-inicial .nivel-opcion').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#selector-nivel-inicial .nivel-opcion').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    const btnIniciar = document.getElementById('btn-iniciar-test');
    const estadoCarga = document.getElementById('estado-carga-test');

    try {
        estadoTest.puzles = await cargarPuzlesCSV();
        btnIniciar.disabled = false;
        btnIniciar.textContent = 'Comenzar Test de Nivel →';
        estadoCarga.textContent = `${estadoTest.puzles.length.toLocaleString()} posiciones listas para evaluar tu nivel.`;
    } catch (err) {
        console.error(err);
        btnIniciar.textContent = 'Error al cargar puzles';
        estadoCarga.textContent = 'Abre la web desde GitHub Pages o un servidor local para cargar el archivo CSV.';
    }

    btnIniciar.addEventListener('click', iniciarTest);

    document.getElementById('btn-test-saltar').addEventListener('click', () => {
        if (estadoTest.resueltoActual) return;
        estadoTest.tablero.bloqueado = true;
        estadoTest.tablero.terminado = true;
        mostrarFeedbackTest('Problema omitido.', 'Pulsa "Ver solución" si quieres ver la línea ganadora.', 'error');
        finalizarPreguntaActual(false, 0);
    });

    document.getElementById('btn-test-solucion').addEventListener('click', (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        btn.textContent = 'Reproduciendo solución...';
        estadoTest.tablero.mostrarSolucion(() => {
            btn.textContent = 'Solución mostrada ✓';
        });
    });

    document.getElementById('btn-test-siguiente').addEventListener('click', () => {
        estadoTest.indiceActual++;
        if (estadoTest.indiceActual >= TOTAL_PREGUNTAS) {
            mostrarResultados();
        } else {
            cargarPreguntaActual();
        }
    });

    document.getElementById('btn-repetir-test').addEventListener('click', () => {
        document.getElementById('vista-resultados').classList.add('oculto');
        document.getElementById('vista-intro').classList.remove('oculto');
    });
});
