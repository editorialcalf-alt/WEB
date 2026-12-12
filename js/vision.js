/* ==========================================
   EDITORIAL CALF - MOTOR DEMO VISIÓN A CIEGAS
   ========================================== */
(function () {
    const PAYLOAD = window.CALF_VISION_MUESTRA;
    if (!PAYLOAD || !PAYLOAD.muestras || !PAYLOAD.muestras.length) return;

    const QUESTIONS = PAYLOAD.muestras;
    const SVGS = PAYLOAD.piezas || {};
    const FILES = "abcdefgh";
    const LETTERS = ["A", "B", "C", "D"];

    let curIdx = 0;
    let answered = false;
    const solvedSet = new Set();

    function renderSelector() {
        const wrap = document.getElementById("vis-selector");
        wrap.innerHTML = "";
        QUESTIONS.forEach((q, i) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "vis-sample-btn" + (i === curIdx ? " active" : "") + (solvedSet.has(i) ? " solved" : "");
            btn.textContent = "Reto " + (i + 1) + " · " + q.nivel;
            btn.onclick = () => loadQ(i);
            wrap.appendChild(btn);
        });
    }

    function renderBoard(vis) {
        const pcs = new Map(vis.pcs || []);
        const hls = new Set(vis.hl || []);
        const bd = document.getElementById("vis-board");
        bd.innerHTML = "";
        for (let r = 7; r >= 0; r--) {
            for (let f = 0; f < 8; f++) {
                const sq = FILES[f] + (r + 1);
                const el = document.createElement("div");
                el.className = "vis-sq " + ((f + r) % 2 === 0 ? "dark" : "light") + (hls.has(sq) ? " hl" : "");
                if (f === 0) { const cr = document.createElement("span"); cr.className = "vis-coord-r"; cr.textContent = r + 1; el.appendChild(cr); }
                if (r === 0) { const cf = document.createElement("span"); cf.className = "vis-coord-f"; cf.textContent = FILES[f]; el.appendChild(cf); }
                if (pcs.has(sq)) { const p = document.createElement("div"); p.className = "vis-piece"; p.innerHTML = SVGS[pcs.get(sq)] || ""; el.appendChild(p); }
                bd.appendChild(el);
            }
        }
    }

    function revealBoard() {
        document.getElementById("vis-board-cover").style.display = "none";
        document.getElementById("vis-board-wrap").style.display = "block";
    }

    function loadQ(idx) {
        curIdx = (idx + QUESTIONS.length) % QUESTIONS.length;
        const q = QUESTIONS[curIdx];
        answered = false;
        document.getElementById("vis-meta").textContent = "Muestra " + (curIdx + 1) + "/" + QUESTIONS.length + " · " + q.vol;
        document.getElementById("vis-q").textContent = q.q;
        document.getElementById("vis-board-cover").style.display = "block";
        document.getElementById("vis-board-wrap").style.display = "none";
        renderBoard(q.vis);

        const fb = document.getElementById("vis-feedback");
        fb.className = "vis-feedback";
        fb.innerHTML = "<span>Visualiza el tablero en tu mente y elige una respuesta.</span>";

        const optsEl = document.getElementById("vis-opts");
        optsEl.innerHTML = "";
        q.opts.forEach((txt, i) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "vis-opt";
            b.textContent = LETTERS[i] + ". " + txt;
            b.onclick = () => checkAnswer(i, b);
            optsEl.appendChild(b);
        });
        renderSelector();
    }

    function checkAnswer(chosen, btnEl) {
        if (answered) return;
        answered = true;
        const q = QUESTIONS[curIdx];
        document.querySelectorAll(".vis-opt").forEach((b, i) => {
            b.disabled = true;
            if (i === q.ans) b.classList.add("correct");
        });
        const fb = document.getElementById("vis-feedback");
        if (chosen === q.ans) {
            solvedSet.add(curIdx);
            fb.className = "vis-feedback ok";
            fb.innerHTML = "<span>Respuesta correcta.</span><small>" + q.exp + "</small>";
        } else {
            btnEl.classList.add("wrong");
            fb.className = "vis-feedback err";
            fb.innerHTML = "<span>Respuesta incorrecta.</span><small>" + q.exp + "</small>";
        }
        revealBoard();
        renderSelector();
    }

    document.getElementById("vis-btn-prev").onclick = () => loadQ(curIdx - 1);
    document.getElementById("vis-btn-next").onclick = () => loadQ(curIdx + 1);
    document.getElementById("vis-btn-peek").onclick = revealBoard;
    document.getElementById("vis-btn-peek-2").onclick = revealBoard;

    loadQ(0);
})();
