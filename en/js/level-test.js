/* ==========================================
   EDITORIAL CALF (EN) - ADAPTIVE LEVEL TEST
   ========================================== */
const EN_TOTAL_Q = 10;
const EN_K_FACTORS = [320, 280, 240, 210, 180, 160, 140, 120, 100, 90];

const testState = {
    puzzles: [],
    usedIds: new Set(),
    opening: "todas",
    elo: 1400,
    index: 0,
    current: null,
    history: [],
    board: null,
    finishedCurrent: false
};

function clampEloEN(v) { return Math.max(400, Math.min(2800, Math.round(v))); }

function pickNextPuzzleEN() {
    const avail = testState.puzzles.filter(p => !testState.usedIds.has(p.id));
    if (!avail.length) return null;
    let cands = avail;
    if (testState.opening !== "todas") {
        const ofOp = filtrarPuzles(avail, { apertura: testState.opening });
        const near = ofOp.filter(p => Math.abs(p.rating - testState.elo) <= 500);
        if (near.length > 0) cands = near;
        else if (ofOp.length > 0 && testState.index < 6) cands = ofOp;
    }
    cands.sort((a, b) => Math.abs(a.rating - testState.elo) - Math.abs(b.rating - testState.elo));
    const top = cands.slice(0, Math.min(5, cands.length));
    const chosen = top[Math.floor(Math.random() * top.length)];
    testState.usedIds.add(chosen.id);
    return chosen;
}

function updateEloEN(puzzleRating, score) {
    const k = EN_K_FACTORS[testState.index] || 100;
    const expected = 1 / (1 + Math.pow(10, (puzzleRating - testState.elo) / 400));
    testState.elo = clampEloEN(testState.elo + k * (score - expected));
}

function renderProgressEN() {
    const num = testState.index + 1;
    const okCount = testState.history.filter(h => h.ok).length;
    document.getElementById("test-contador").textContent = `Puzzle ${num} of ${EN_TOTAL_Q}`;
    document.getElementById("test-aciertos-live").textContent = `${okCount} solved`;
    document.getElementById("test-barra-relleno").style.width = `${(num / EN_TOTAL_Q) * 100}%`;

    const dotsEl = document.getElementById("test-pasos-dots");
    dotsEl.innerHTML = "";
    for (let i = 0; i < EN_TOTAL_Q; i++) {
        const dot = document.createElement("div");
        dot.className = "paso-dot";
        if (i < testState.history.length) dot.classList.add(testState.history[i].ok ? "ok" : "fail");
        else if (i === testState.index) dot.classList.add("actual");
        dotsEl.appendChild(dot);
    }
}

function showFeedbackEN(title, sub = "", kind = "") {
    const el = document.getElementById("test-feedback");
    el.className = `feedback-banner ${kind}`.trim();
    el.innerHTML = `<span>${title}</span>${sub ? `<span class="feedback-sub">${sub}</span>` : ""}`;
}

function showThemesEN(pz) {
    const el = document.getElementById("test-temas");
    const list = translateThemesEN(pz.themes);
    if (!list.length) { el.classList.add("oculto"); return; }
    el.innerHTML = list.map(t => `<span class="tema-chip">${t}</span>`).join("");
    el.classList.remove("oculto");
}

function finishQuestionEN(ok, partial = 0) {
    if (testState.finishedCurrent) return;
    testState.finishedCurrent = true;
    const pz = testState.current;
    updateEloEN(pz.rating, ok ? 1 : partial);
    testState.history.push({ pz, ok, eloAfter: testState.elo });

    const badgeElo = document.getElementById("test-badge-elo");
    badgeElo.textContent = `ELO ${pz.rating}`;
    badgeElo.classList.remove("oculto");
    showThemesEN(pz);
    renderProgressEN();

    document.getElementById("btn-test-saltar").classList.add("oculto");
    const btnSol = document.getElementById("btn-test-solucion");
    const btnNext = document.getElementById("btn-test-siguiente");

    if (!ok) {
        btnSol.classList.remove("oculto");
        btnSol.disabled = false;
        btnSol.textContent = "Show solution";
        btnNext.classList.remove("btn-full");
    } else {
        btnSol.classList.add("oculto");
        btnNext.classList.add("btn-full");
    }
    btnNext.textContent = (testState.index + 1 >= EN_TOTAL_Q) ? "View my results →" : "Next puzzle →";
    btnNext.classList.remove("oculto");
}

function loadQuestionEN() {
    const pz = pickNextPuzzleEN();
    if (!pz) { showResultsEN(); return; }
    testState.current = pz;
    testState.finishedCurrent = false;
    renderProgressEN();

    document.getElementById("test-badge-apertura").textContent = translateOpeningEN(pz.aperturaCalf || pz.apertura);
    document.getElementById("test-badge-elo").classList.add("oculto");
    document.getElementById("test-variante").textContent = pz.variante || translateOpeningEN(pz.aperturaCalf || pz.apertura);
    document.getElementById("test-temas").classList.add("oculto");
    document.getElementById("btn-test-solucion").classList.add("oculto");
    document.getElementById("btn-test-siguiente").classList.add("oculto");
    document.getElementById("btn-test-saltar").classList.remove("oculto");

    showFeedbackEN("Watch the opponent's last move...", "Calculate accurately: you have one attempt per puzzle.");
    testState.board.cargarPuzle(pz);
}

function showResultsEN() {
    document.getElementById("vista-test").classList.add("oculto");
    document.getElementById("vista-resultados").classList.remove("oculto");

    const info = classifyEloEN(testState.elo);
    const okCount = testState.history.filter(h => h.ok).length;

    document.getElementById("res-pieza").textContent = info.piece;
    document.getElementById("res-elo").textContent = `${info.elo} ELO`;
    document.getElementById("res-nivel-titulo").textContent = `${info.level} Level`;
    document.getElementById("res-descripcion").textContent = info.desc;
    document.getElementById("res-badge-franja").textContent = `Recommended band: ${info.bandLabel} ELO`;
    document.getElementById("res-badge-aciertos").textContent = `${okCount} / ${testState.history.length} Solved`;

    const params = new URLSearchParams({ elo: info.bandLabel });
    if (testState.opening !== "todas") params.set("opening", testState.opening);
    document.getElementById("btn-practicar-nivel").href = `puzzles.html?${params.toString()}`;

    // Recommended English collections
    let recs = EN_CATALOG_SERIES.filter(s => s.levels.includes(info.level));
    if (testState.opening !== "todas") {
        const match = recs.filter(s => s.esKey === testState.opening);
        const others = recs.filter(s => s.esKey !== testState.opening);
        recs = [...match, ...others];
    }
    const grid = document.getElementById("res-libros-grid");
    grid.innerHTML = recs.slice(0, 4).map(s => `
        <article class="libro-card" style="padding:1.25rem;display:flex;flex-direction:column;gap:0.7rem;">
            <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:1px;font-weight:700;color:var(--gold-dark);">${s.category} · ${s.volumes}</div>
            <h3 style="font-family:'Playfair Display',serif;color:var(--primary);font-size:1.15rem;margin:0;">${s.title}</h3>
            <p style="font-size:0.86rem;color:var(--text-light);flex:1;margin:0;">${s.desc}</p>
            <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
                <a href="${s.gumroadUrl}" target="_blank" rel="noopener" class="btn-primary" style="flex:1;text-align:center;padding:0.55rem 0.7rem;font-size:0.82rem;">Digital Pack (${s.price})</a>
                <a href="${s.practiceUrl}" class="btn-secondary" style="flex:1;text-align:center;padding:0.55rem 0.7rem;font-size:0.82rem;">Try Free</a>
            </div>
        </article>
    `).join("");

    document.getElementById("res-desglose").innerHTML = testState.history.map((item, idx) => `
        <div class="desglose-item ${item.ok ? "ok" : "fail"}">
            <div class="desglose-info">
                <strong>#${idx + 1} · ${translateOpeningEN(item.pz.aperturaCalf || item.pz.apertura)}</strong>
                <span>Difficulty: ${item.pz.rating} ELO</span>
            </div>
            <div class="desglose-estado">${item.ok ? "Solved" : "Missed"}</div>
        </div>
    `).join("");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function startTestEN() {
    const sel = document.getElementById("test-apertura");
    const activeLvl = document.querySelector("#selector-nivel-inicial .nivel-opcion.active");
    testState.opening = sel.value;
    testState.elo = activeLvl ? parseInt(activeLvl.dataset.elo, 10) : 1400;
    testState.usedIds = new Set();
    testState.index = 0;
    testState.history = [];
    testState.finishedCurrent = false;

    document.getElementById("vista-intro").classList.add("oculto");
    document.getElementById("vista-resultados").classList.add("oculto");
    document.getElementById("vista-test").classList.remove("oculto");

    if (!testState.board) {
        testState.board = new TableroPuzle("tablero-test", {
            strictMode: true,
            onListo: ({ colorJugador }) => {
                const isWhite = colorJugador === "white";
                document.getElementById("test-turno-dot").className = `turno-dot ${isWhite ? "blancas" : "negras"}`;
                document.getElementById("test-turno-texto").textContent = isWhite ? "White to move" : "Black to move";
                showFeedbackEN(`Your turn (${isWhite ? "White" : "Black"})`, "Find the best tactical continuation.");
            },
            onAciertoParcial: () => {
                showFeedbackEN("Good move! Keep calculating...", "Your opponent replies — finish the sequence.", "correcto");
            },
            onResuelto: () => {
                showFeedbackEN("Excellent! Puzzle solved.", "You found the winning tactical sequence.", "correcto");
                finishQuestionEN(true);
            },
            onError: ({ aciertosPrevios }) => {
                showFeedbackEN("Not the best move.", 'Click "Show solution" to review the pattern before continuing.', "error");
                finishQuestionEN(false, aciertosPrevios > 0 ? 0.3 : 0);
            }
        });
    }
    loadQuestionEN();
}

window.addEventListener("load", async () => {
    const params = new URLSearchParams(window.location.search);
    const opParam = params.get("opening");
    const sel = document.getElementById("test-apertura");
    if (opParam && sel && [...sel.options].some(o => o.value === opParam)) sel.value = opParam;

    document.querySelectorAll("#selector-nivel-inicial .nivel-opcion").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("#selector-nivel-inicial .nivel-opcion").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
        });
    });

    const btnStart = document.getElementById("btn-iniciar-test");
    const statusEl = document.getElementById("estado-carga-test");
    try {
        testState.puzzles = await cargarPuzlesCSV("../posiciones/puzles_muestra.csv");
        btnStart.disabled = false;
        btnStart.textContent = "Start Level Test";
        statusEl.textContent = `${testState.puzzles.length.toLocaleString()} puzzles ready.`;
    } catch (_) {
        statusEl.textContent = "Error loading puzzle database. Please refresh.";
    }

    btnStart.addEventListener("click", startTestEN);
    document.getElementById("btn-test-saltar").addEventListener("click", () => {
        showFeedbackEN("Puzzle skipped.", 'Click "Show solution" to see the winning line.', "error");
        finishQuestionEN(false, 0);
    });
    document.getElementById("btn-test-solucion").addEventListener("click", () => {
        const btn = document.getElementById("btn-test-solucion");
        btn.disabled = true;
        btn.textContent = "Playing solution...";
        testState.board.mostrarSolucion(() => { btn.textContent = "Solution shown"; });
    });
    document.getElementById("btn-test-siguiente").addEventListener("click", () => {
        testState.index++;
        if (testState.index >= EN_TOTAL_Q) showResultsEN();
        else loadQuestionEN();
    });
    document.getElementById("btn-repetir-test").addEventListener("click", () => {
        document.getElementById("vista-resultados").classList.add("oculto");
        document.getElementById("vista-intro").classList.remove("oculto");
    });
});
