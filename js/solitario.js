/* ==========================================
   EDITORIAL CALF - MOTOR DEMO SOLITARIO
   ========================================== */
(function () {
    const PAYLOAD = window.CALF_SOLITARIO_MUESTRA;
    if (!PAYLOAD || !PAYLOAD.muestras || !PAYLOAD.muestras.length) return;

    const PUZZLES = PAYLOAD.muestras;
    const SVGS = PAYLOAD.piezas || {};
    const FILES = "abcdefgh";

    let curIdx = 0;
    let history = [];
    let movesLog = [];
    let selected = null;
    let hintPair = null;
    let solved = false;
    const solvedSet = new Set();

    function sqToFR(sq) { return [FILES.indexOf(sq[0]), parseInt(sq[1], 10) - 1]; }
    function frToSq(f, r) { return FILES[f] + (r + 1); }
    function currentState() { return history[history.length - 1]; }

    function legalCapturesFrom(state, size, src) {
        const p = state[src];
        if (!p) return [];
        const [f0, r0] = sqToFR(src);
        const res = [];
        if (p === "N") {
            [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(([df,dr]) => {
                const nf = f0 + df, nr = r0 + dr;
                if (nf >= 0 && nf < size && nr >= 0 && nr < size) {
                    const dst = frToSq(nf, nr);
                    if (state[dst]) res.push(dst);
                }
            });
        } else if (p === "P") {
            [-1, 1].forEach(df => {
                const nf = f0 + df, nr = r0 + 1;
                if (nf >= 0 && nf < size && nr >= 0 && nr < size) {
                    const dst = frToSq(nf, nr);
                    if (state[dst]) res.push(dst);
                }
            });
        } else {
            const dirs = [];
            if (p === "R" || p === "Q") dirs.push([-1,0],[1,0],[0,-1],[0,1]);
            if (p === "B" || p === "Q") dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
            dirs.forEach(([df,dr]) => {
                for (let k = 1; k < size; k++) {
                    const nf = f0 + df * k, nr = r0 + dr * k;
                    if (nf < 0 || nf >= size || nr < 0 || nr >= size) break;
                    const dst = frToSq(nf, nr);
                    if (state[dst]) { res.push(dst); break; }
                }
            });
        }
        return res;
    }

    function anyCapture(state, size) {
        return Object.keys(state).some(sq => legalCapturesFrom(state, size, sq).length > 0);
    }

    function setFeedback(kind, title, sub) {
        const fb = document.getElementById("sol-feedback");
        fb.className = "sol-feedback" + (kind ? " " + kind : "");
        fb.innerHTML = "<span>" + title + "</span>" + (sub ? "<small>" + sub + "</small>" : "");
    }

    function renderSelector() {
        const wrap = document.getElementById("sol-selector");
        wrap.innerHTML = "";
        PUZZLES.forEach((r, i) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "sol-sample-btn" + (i === curIdx ? " active" : "") + (solvedSet.has(i) ? " solved" : "");
            btn.textContent = "Muestra " + (i + 1) + " · " + r.sz + "×" + r.sz + " (" + r.p.length + " piezas)";
            btn.onclick = () => loadPuzzle(i);
            wrap.appendChild(btn);
        });
    }

    function loadPuzzle(idx) {
        curIdx = (idx + PUZZLES.length) % PUZZLES.length;
        const r = PUZZLES[curIdx];
        const st = {};
        r.p.forEach(([sq, sym]) => { st[sq] = sym; });
        history = [st];
        movesLog = [];
        selected = null;
        hintPair = null;
        solved = false;

        document.getElementById("sol-meta-vol").textContent = r.vol + " · " + r.nivel;
        document.getElementById("sol-goal-pill").textContent = "Muestra " + (curIdx + 1) + "/" + PUZZLES.length + " · Tablero " + r.sz + "×" + r.sz;
        setFeedback("", "Deja 1 sola pieza capturando en cada turno.", "Haz clic en una pieza y luego en la pieza a capturar.");
        renderSelector();
        renderBoard();
    }

    function renderBoard() {
        const r = PUZZLES[curIdx];
        const st = currentState();
        const sz = r.sz;
        const rem = Object.keys(st).length;
        document.getElementById("sol-badge-rem").textContent = rem === 1 ? "Completado" : "Quedan: " + rem + " piezas";

        const targets = selected ? new Set(legalCapturesFrom(st, sz, selected)) : new Set();
        const boardEl = document.getElementById("sol-board");
        boardEl.style.gridTemplateColumns = "repeat(" + sz + ", 1fr)";
        boardEl.style.gridTemplateRows = "repeat(" + sz + ", 1fr)";
        boardEl.innerHTML = "";

        for (let row = sz - 1; row >= 0; row--) {
            for (let col = 0; col < sz; col++) {
                const sq = frToSq(col, row);
                const el = document.createElement("div");
                el.className = "sol-sq " + ((col + row) % 2 === 0 ? "dark" : "light");
                if (sq === selected) el.classList.add("selected");
                if (targets.has(sq)) el.classList.add("capture-target");
                if (hintPair && sq === hintPair[0]) el.classList.add("hint-src");
                if (hintPair && sq === hintPair[1]) el.classList.add("hint-dst");

                if (col === 0) { const cr = document.createElement("span"); cr.className = "sol-coord-r"; cr.textContent = row + 1; el.appendChild(cr); }
                if (row === 0) { const cf = document.createElement("span"); cf.className = "sol-coord-f"; cf.textContent = FILES[col]; el.appendChild(cf); }
                if (st[sq]) {
                    const p = document.createElement("div");
                    p.className = "sol-piece";
                    p.innerHTML = SVGS[st[sq]] || "";
                    el.appendChild(p);
                }
                el.onclick = () => onSquareClick(sq);
                boardEl.appendChild(el);
            }
        }
        document.getElementById("sol-trail").textContent = "Capturas: " + (movesLog.length ? movesLog.join(" · ") : "—");
    }

    function onSquareClick(sq) {
        if (solved) return;
        const r = PUZZLES[curIdx];
        const st = currentState();
        hintPair = null;

        if (selected && legalCapturesFrom(st, r.sz, selected).includes(sq)) {
            const nxt = Object.assign({}, st);
            const piece = nxt[selected];
            delete nxt[selected];
            nxt[sq] = piece;
            history.push(nxt);
            movesLog.push(selected.toUpperCase() + "x" + sq.toUpperCase());
            selected = null;

            const rem = Object.keys(nxt).length;
            if (rem === 1) {
                solved = true;
                solvedSet.add(curIdx);
                setFeedback("ok", "Reto completado.", "Has dejado una única pieza en " + movesLog.length + " capturas.");
                renderSelector();
            } else if (!anyCapture(nxt, r.sz)) {
                setFeedback("err", "Callejón sin salida.", "Ya no quedan capturas posibles. Pulsa Deshacer o Reiniciar.");
            } else {
                setFeedback("", "Captura realizada.", "Quedan " + rem + " piezas sobre el tablero.");
            }
            renderBoard();
            return;
        }

        if (st[sq]) {
            selected = (selected === sq) ? null : sq;
            const caps = selected ? legalCapturesFrom(st, r.sz, selected) : [];
            if (selected && caps.length === 0) {
                setFeedback("err", "Esa pieza no puede capturar ahora.", "Elige otra pieza para abrir camino.");
            }
            renderBoard();
        }
    }

    document.getElementById("sol-btn-undo").onclick = () => {
        if (history.length <= 1 || solved) return;
        history.pop(); movesLog.pop(); selected = null; hintPair = null;
        setFeedback("", "Captura deshecha.", "Prueba otro orden de capturas.");
        renderBoard();
    };
    document.getElementById("sol-btn-retry").onclick = () => loadPuzzle(curIdx);
    document.getElementById("sol-btn-hint").onclick = () => {
        if (solved) return;
        const r = PUZZLES[curIdx];
        const step = movesLog.length;
        let aligned = step < r.sol.length;
        for (let i = 0; i < step && aligned; i++) {
            if (movesLog[i].toLowerCase() !== r.sol[i].toLowerCase()) aligned = false;
        }
        if (aligned) {
            const [a, b] = r.sol[step].split("x");
            hintPair = [a, b];
            setFeedback("hint", "Pista: " + a.toUpperCase() + "x" + b.toUpperCase(), "Mueve la pieza dorada sobre la casilla verde.");
        } else {
            const [a, b] = r.sol[0].split("x");
            hintPair = [a, b];
            setFeedback("hint", "Te desviaste de la secuencia ganadora.", "Pulsa Reiniciar y empieza con " + a.toUpperCase() + "x" + b.toUpperCase() + ".");
        }
        renderBoard();
    };
    document.getElementById("sol-btn-sol").onclick = () => {
        const r = PUZZLES[curIdx];
        setFeedback("hint", "Solución exacta:", r.sol.map(s => s.toUpperCase()).join(" · "));
    };
    document.getElementById("sol-btn-prev").onclick = () => loadPuzzle(curIdx - 1);
    document.getElementById("sol-btn-next").onclick = () => loadPuzzle(curIdx + 1);

    loadPuzzle(0);
})();
