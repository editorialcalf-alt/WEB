/* ==========================================
   EDITORIAL CALF (EN) - FREE PUZZLES TRAINER
   ========================================== */
const EN_STATS_KEY = "calf_en_puzzles_stats_v1";

const probState = {
    all: [],
    filtered: [],
    queue: [],
    current: null,
    board: null,
    solShown: false,
    hintUsed: false,
    counted: false,
    stats: { solved: 0, streak: 0, best: 0 }
};

function loadStatsEN() {
    try {
        const raw = localStorage.getItem(EN_STATS_KEY);
        if (raw) {
            const p = JSON.parse(raw);
            probState.stats = { solved: Number(p.solved) || 0, streak: Number(p.streak) || 0, best: Number(p.best) || 0 };
        }
    } catch (_) {}
    renderStatsEN();
}

function saveStatsEN() {
    try { localStorage.setItem(EN_STATS_KEY, JSON.stringify(probState.stats)); } catch (_) {}
    renderStatsEN();
}

function renderStatsEN() {
    document.getElementById("stat-resueltos").textContent = probState.stats.solved;
    document.getElementById("stat-racha").textContent = probState.stats.streak;
    document.getElementById("stat-mejor").textContent = probState.stats.best;
}

function showFeedbackProbEN(title, sub = "", kind = "") {
    const el = document.getElementById("prob-feedback");
    el.className = `feedback-banner ${kind}`.trim();
    el.innerHTML = `<span>${title}</span>${sub ? `<span class="feedback-sub">${sub}</span>` : ""}`;
}

function showThemesProbEN(pz) {
    const el = document.getElementById("prob-temas");
    const list = translateThemesEN(pz.themes);
    if (!list.length) { el.classList.add("oculto"); return; }
    el.innerHTML = list.map(t => `<span class="tema-chip">${t}</span>`).join("");
    el.classList.remove("oculto");
}

function updateRelatedSeriesEN(pz) {
    const box = document.getElementById("caja-libro-relacionado");
    const cont = document.getElementById("contenido-libro-relacionado");
    if (!pz) { box.classList.add("oculto"); return; }
    const series = EN_CATALOG_SERIES.find(s => s.esKey && s.esKey === pz.aperturaCalf) || EN_CATALOG_SERIES[0];
    cont.innerHTML = `
        <a href="${series.gumroadUrl}" target="_blank" rel="noopener" class="libro-relacionado">
            <div class="libro-mini-portada tablero-bg ${series.bgClass}">
                <div class="pieza-ajedrez">${series.piece}</div>
            </div>
            <div class="libro-relacionado-info">
                <h4>${series.title}</h4>
                <p>${series.puzzles} across ${series.volumes} (${series.elo}) — 100% offline HTML + PGN.</p>
                <div class="etiquetas">
                    <span class="badge badge-apertura">${series.price}</span>
                </div>
            </div>
        </a>
    `;
    box.classList.remove("oculto");
}

function populateOpeningsEN(puzzles) {
    const sel = document.getElementById("filtro-prob-apertura");
    sel.innerHTML = `<option value="todas">All Openings (${puzzles.length.toLocaleString()})</option>`;

    const g1 = document.createElement("optgroup");
    g1.label = "Editorial CALF Opening Series";
    Object.keys(CALF_APERTURAS_MAP).forEach(esKey => {
        const cnt = filtrarPuzles(puzzles, { apertura: esKey }).length;
        if (cnt > 0) {
            const opt = document.createElement("option");
            opt.value = esKey;
            opt.textContent = `${translateOpeningEN(esKey)} (${cnt})`;
            g1.appendChild(opt);
        }
    });
    sel.appendChild(g1);

    const othersMap = new Map();
    puzzles.forEach(p => {
        if (!p.aperturaCalf && p.apertura) othersMap.set(p.apertura, (othersMap.get(p.apertura) || 0) + 1);
    });
    const others = [...othersMap.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    if (others.length) {
        const g2 = document.createElement("optgroup");
        g2.label = "Other Openings";
        others.forEach(([raw, cnt]) => {
            const opt = document.createElement("option");
            opt.value = raw;
            opt.textContent = `${raw.replace(/_/g, " ")} (${cnt})`;
            g2.appendChild(opt);
        });
        sel.appendChild(g2);
    }
}

function rebuildQueueEN() {
    probState.queue = barajarArray(probState.filtered.map((_, i) => i));
}

function loadNextPuzzleEN() {
    if (!probState.filtered.length) {
        probState.current = null;
        document.getElementById("prob-turno-texto").textContent = "No results";
        document.getElementById("prob-badge-apertura").textContent = "—";
        document.getElementById("prob-badge-elo").textContent = "—";
        document.getElementById("prob-variante").textContent = "Try broadening the opening or ELO filter.";
        document.getElementById("prob-temas").classList.add("oculto");
        document.getElementById("caja-libro-relacionado").classList.add("oculto");
        showFeedbackProbEN("No puzzles match this filter.", 'Try another ELO band or select "All Openings".', "error");
        return;
    }
    if (!probState.queue.length) rebuildQueueEN();
    const pz = probState.filtered[probState.queue.pop()];
    probState.current = pz;
    probState.solShown = false;
    probState.hintUsed = false;
    probState.counted = false;

    const opName = translateOpeningEN(pz.aperturaCalf || pz.apertura);
    document.getElementById("prob-badge-apertura").textContent = opName;
    document.getElementById("prob-badge-elo").textContent = `ELO ${pz.rating}`;
    document.getElementById("prob-variante").textContent = pz.variante || opName;
    document.getElementById("prob-temas").classList.add("oculto");

    document.getElementById("btn-prob-pista").disabled = false;
    document.getElementById("btn-prob-solucion").disabled = false;
    document.getElementById("btn-prob-solucion").textContent = "Show solution";

    showFeedbackProbEN("Watch your opponent's move...", "Find the strongest tactical reply.");
    updateRelatedSeriesEN(pz);
    probState.board.cargarPuzle(pz);
}

function applyFiltersEN() {
    const apertura = document.getElementById("filtro-prob-apertura").value;
    const rangoElo = document.getElementById("filtro-prob-elo").value;
    probState.filtered = filtrarPuzles(probState.all, { apertura, rangoElo });
    const n = probState.filtered.length;
    document.getElementById("contador-puzles").textContent = `${n.toLocaleString()} ${n === 1 ? "puzzle available" : "puzzles available"}`;
    rebuildQueueEN();
    loadNextPuzzleEN();
}

window.addEventListener("load", async () => {
    loadStatsEN();
    probState.board = new TableroPuzle("tablero-problemas", {
        strictMode: false,
        onListo: ({ colorJugador }) => {
            const isWhite = colorJugador === "white";
            document.getElementById("prob-turno-dot").className = `turno-dot ${isWhite ? "blancas" : "negras"}`;
            document.getElementById("prob-turno-texto").textContent = isWhite ? "White to move" : "Black to move";
            showFeedbackProbEN(`Your turn (${isWhite ? "White" : "Black"})`, "Find the winning move.");
        },
        onAciertoParcial: () => {
            showFeedbackProbEN("Great move! Keep going...", "Your opponent replies — finish the combination.", "correcto");
        },
        onResuelto: ({ errores }) => {
            const clean = errores === 0 && !probState.hintUsed && !probState.solShown;
            showFeedbackProbEN("Puzzle solved!", clean ? "Flawless — first try with no hints." : 'Nice job! Click "Next" for another puzzle.', "correcto");
            showThemesProbEN(probState.current);
            document.getElementById("btn-prob-pista").disabled = true;
            document.getElementById("btn-prob-solucion").disabled = true;
            if (!probState.counted && !probState.solShown) {
                probState.counted = true;
                probState.stats.solved++;
                if (clean) {
                    probState.stats.streak++;
                    if (probState.stats.streak > probState.stats.best) probState.stats.best = probState.stats.streak;
                } else probState.stats.streak = 0;
                saveStatsEN();
            }
        },
        onError: () => {
            showFeedbackProbEN("Not the best move. Try again.", "You can ask for a hint or reveal the solution.", "error");
            if (probState.stats.streak > 0) { probState.stats.streak = 0; saveStatsEN(); }
        }
    });

    try {
        probState.all = await cargarPuzlesCSV("../posiciones/puzles_muestra.csv");
        populateOpeningsEN(probState.all);
        const params = new URLSearchParams(window.location.search);
        const op = params.get("opening");
        const elo = params.get("elo");
        const selOp = document.getElementById("filtro-prob-apertura");
        const selElo = document.getElementById("filtro-prob-elo");
        if (op && [...selOp.options].some(o => o.value === op)) selOp.value = op;
        if (elo && [...selElo.options].some(o => o.value === elo)) selElo.value = elo;
        applyFiltersEN();
    } catch (_) {
        showFeedbackProbEN("Error loading puzzles.", "Please refresh the page.", "error");
    }

    document.getElementById("filtro-prob-apertura").addEventListener("change", applyFiltersEN);
    document.getElementById("filtro-prob-elo").addEventListener("change", applyFiltersEN);
    document.getElementById("btn-prob-pista").addEventListener("click", () => {
        if (!probState.current) return;
        const hint = probState.board.darPista();
        if (!hint) return;
        probState.hintUsed = true;
        showThemesProbEN(probState.current);
        if (hint.nivel === 1) {
            showFeedbackProbEN(`Hint: move the piece on ${hint.from.toUpperCase()}`, 'Click "Hint" again to see the destination square.', "pista");
        } else {
            showFeedbackProbEN(`Suggested move: ${hint.from.toUpperCase()} → ${hint.to.toUpperCase()}`, "Play the move on the board to continue.", "pista");
        }
    });
    document.getElementById("btn-prob-solucion").addEventListener("click", (e) => {
        if (!probState.current) return;
        probState.solShown = true;
        probState.stats.streak = 0;
        saveStatsEN();
        const btn = e.currentTarget;
        btn.disabled = true;
        document.getElementById("btn-prob-pista").disabled = true;
        btn.textContent = "Playing...";
        showThemesProbEN(probState.current);
        showFeedbackProbEN("Playing solution step by step...", "Study the tactical pattern and try the next puzzle.", "pista");
        probState.board.mostrarSolucion(() => {
            btn.textContent = "Solution shown";
            showFeedbackProbEN("Solution completed.", 'Press "Retry" to practice it or move to the next puzzle.', "pista");
        });
    });
    document.getElementById("btn-prob-reintentar").addEventListener("click", () => {
        if (!probState.current) return;
        probState.solShown = false;
        probState.hintUsed = false;
        document.getElementById("btn-prob-pista").disabled = false;
        document.getElementById("btn-prob-solucion").disabled = false;
        document.getElementById("btn-prob-solucion").textContent = "Show solution";
        showFeedbackProbEN("Resetting position...", "Watch your opponent's move.");
        probState.board.reiniciar();
    });
    document.getElementById("btn-prob-siguiente").addEventListener("click", loadNextPuzzleEN);
});
