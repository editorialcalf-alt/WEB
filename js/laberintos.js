/* ==========================================
   EDITORIAL CALF - MOTOR DEMO LABERINTOS
   ========================================== */
(function () {
    const PAYLOAD = window.CALF_LABERINTOS_MUESTRA;
    if (!PAYLOAD || !PAYLOAD.muestras || !PAYLOAD.muestras.length) return;

    const MAZES = PAYLOAD.muestras;
    const SVGS = PAYLOAD.piezas || {};
    const FILES = "abcdefgh";
    const NAMES = {
        N: "Caballo",
        B: "Alfil",
        R: "Torre",
        Q: "Dama",
        K: "Rey",
        p: "Peón negro",
        n: "Caballo negro",
        b: "Alfil negro",
        r: "Torre negra",
        q: "Dama negra"
    };

    let currentIdx = 0;
    let trail = [];
    let attacks = {};
    let blocked = new Set();
    let solved = false;
    let hintSq = null;
    let dangerSq = null;
    let attackerSq = null;
    let showSol = false;
    const solvedSet = new Set();

    function sqToFR(sq) {
        return [FILES.indexOf(sq[0]), parseInt(sq[1], 10) - 1];
    }

    function frToSq(f, r) {
        return FILES[f] + (r + 1);
    }

    function computeAttacks(guardsList) {
        const occupied = new Set(guardsList.map(g => g[0]));
        const atk = {};
        const addAtk = (dst, src, sym) => {
            (atk[dst] = atk[dst] || []).push({ sq: src, sym });
        };

        guardsList.forEach(([sq, sym]) => {
            const [f0, r0] = sqToFR(sq);
            if (sym === "p") {
                [-1, 1].forEach(df => {
                    const nf = f0 + df;
                    const nr = r0 - 1;
                    if (nf >= 0 && nf <= 7 && nr >= 0 && nr <= 7) {
                        addAtk(frToSq(nf, nr), sq, sym);
                    }
                });
            } else if (sym === "n") {
                [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]].forEach(([df, dr]) => {
                    const nf = f0 + df;
                    const nr = r0 + dr;
                    if (nf >= 0 && nf <= 7 && nr >= 0 && nr <= 7) {
                        addAtk(frToSq(nf, nr), sq, sym);
                    }
                });
            } else {
                const dirs = [];
                if (sym === "r" || sym === "q") dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
                if (sym === "b" || sym === "q") dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
                dirs.forEach(([df, dr]) => {
                    for (let k = 1; k < 8; k++) {
                        const nf = f0 + df * k;
                        const nr = r0 + dr * k;
                        if (nf < 0 || nf > 7 || nr < 0 || nr > 7) break;
                        const dst = frToSq(nf, nr);
                        addAtk(dst, sq, sym);
                        if (occupied.has(dst)) break;
                    }
                });
            }
        });
        return atk;
    }

    function heroMoves(hero, sq, blockedSet) {
        const [f0, r0] = sqToFR(sq);
        const res = [];
        if (hero === "N") {
            [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]].forEach(([df, dr]) => {
                const nf = f0 + df;
                const nr = r0 + dr;
                if (nf >= 0 && nf <= 7 && nr >= 0 && nr <= 7) {
                    const dst = frToSq(nf, nr);
                    if (!blockedSet.has(dst)) res.push(dst);
                }
            });
        } else if (hero === "K") {
            for (let df = -1; df <= 1; df++) {
                for (let dr = -1; dr <= 1; dr++) {
                    if (df === 0 && dr === 0) continue;
                    const nf = f0 + df;
                    const nr = r0 + dr;
                    if (nf >= 0 && nf <= 7 && nr >= 0 && nr <= 7) {
                        const dst = frToSq(nf, nr);
                        if (!blockedSet.has(dst)) res.push(dst);
                    }
                }
            }
        } else {
            const dirs = [];
            if (hero === "R" || hero === "Q") dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
            if (hero === "B" || hero === "Q") dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
            dirs.forEach(([df, dr]) => {
                for (let k = 1; k < 8; k++) {
                    const nf = f0 + df * k;
                    const nr = r0 + dr * k;
                    if (nf < 0 || nf > 7 || nr < 0 || nr > 7) break;
                    const dst = frToSq(nf, nr);
                    if (blockedSet.has(dst)) break;
                    res.push(dst);
                }
            });
        }
        return res;
    }

    function setFeedback(kind, title, sub) {
        const fb = document.getElementById("lab-feedback");
        fb.className = "lab-feedback" + (kind ? " " + kind : "");
        fb.innerHTML = "<span>" + title + "</span>" + (sub ? "<small>" + sub + "</small>" : "");
    }

    function renderSelector() {
        const wrap = document.getElementById("lab-selector");
        wrap.innerHTML = "";
        MAZES.forEach((m, i) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "lab-sample-btn" + (i === currentIdx ? " active" : "") + (solvedSet.has(i) ? " solved" : "");
            btn.textContent = "Muestra " + (i + 1) + " · " + NAMES[m.h] + " (" + m.min + " jug.)";
            btn.onclick = () => loadMaze(i);
            wrap.appendChild(btn);
        });
    }

    function loadMaze(idx) {
        currentIdx = (idx + MAZES.length) % MAZES.length;
        const m = MAZES[currentIdx];
        trail = [m.s];
        attacks = computeAttacks(m.g);
        blocked = new Set(m.g.map(g => g[0]));
        solved = false;
        hintSq = null;
        dangerSq = null;
        attackerSq = null;
        showSol = false;

        document.getElementById("lab-meta-vol").textContent = m.vol + " · " + m.nivel;
        document.getElementById("lab-goal-pill").textContent =
            "Muestra " + (currentIdx + 1) + "/" + MAZES.length + " · " + m.s.toUpperCase() + " -> " + m.t.toUpperCase();
        document.getElementById("lab-badge-hero").textContent = NAMES[m.h];
        document.getElementById("lab-badge-par").textContent = "Óptimo: " + m.min + " jugadas";

        setFeedback(
            "",
            "Lleva tu " + NAMES[m.h].toLowerCase() + " hasta " + m.t.toUpperCase(),
            "Evita cualquier casilla controlada por las piezas negras."
        );
        renderSelector();
        renderBoard();
    }

    function renderBoard() {
        const m = MAZES[currentIdx];
        const curSq = trail[trail.length - 1];
        const reach = solved ? new Set() : new Set(heroMoves(m.h, curSq, blocked));
        const guardMap = new Map(m.g);
        const solIdx = new Map();
        if (showSol) {
            m.sol.forEach((sq, i) => {
                if (i > 0) solIdx.set(sq, i);
            });
        }

        const boardEl = document.getElementById("lab-board");
        boardEl.innerHTML = "";

        for (let r = 7; r >= 0; r--) {
            for (let f = 0; f < 8; f++) {
                const sq = frToSq(f, r);
                const el = document.createElement("div");
                el.className = "lab-sq " + ((f + r) % 2 === 0 ? "dark" : "light");

                if (sq === m.t) el.classList.add("target-sq");
                if (trail.includes(sq) && sq !== curSq) el.classList.add("visited");
                if (reach.has(sq)) el.classList.add("reachable");
                if (sq === hintSq) el.classList.add("hint-sq");
                if (sq === dangerSq) el.classList.add("danger-sq");
                if (sq === attackerSq) el.classList.add("attacker-sq");
                if (solIdx.has(sq)) el.classList.add("sol-step");

                if (f === 0) {
                    const cr = document.createElement("span");
                    cr.className = "lab-coord-r";
                    cr.textContent = r + 1;
                    el.appendChild(cr);
                }
                if (r === 0) {
                    const cf = document.createElement("span");
                    cf.className = "lab-coord-f";
                    cf.textContent = FILES[f];
                    el.appendChild(cf);
                }

                if (sq === m.t && sq !== curSq) {
                    const st = document.createElement("span");
                    st.className = "lab-star";
                    st.textContent = "★";
                    el.appendChild(st);
                }

                if (solIdx.has(sq)) {
                    const sn = document.createElement("span");
                    sn.className = "lab-step-num";
                    sn.textContent = solIdx.get(sq);
                    el.appendChild(sn);
                }

                if (sq === curSq) {
                    const p = document.createElement("div");
                    p.className = "lab-piece";
                    p.innerHTML = SVGS[m.h] || "";
                    el.appendChild(p);
                } else if (guardMap.has(sq)) {
                    const p = document.createElement("div");
                    p.className = "lab-piece";
                    p.innerHTML = SVGS[guardMap.get(sq)] || "";
                    el.appendChild(p);
                }

                el.onclick = () => onSquareClick(sq);
                boardEl.appendChild(el);
            }
        }

        const movesDone = trail.length - 1;
        document.getElementById("lab-moves-counter").textContent = "Movimientos realizados: " + movesDone;
        document.getElementById("lab-trail").textContent = "Ruta: " + trail.map(s => s.toUpperCase()).join(" -> ");
    }

    function onSquareClick(sq) {
        if (solved) return;
        const m = MAZES[currentIdx];
        const curSq = trail[trail.length - 1];
        const legal = heroMoves(m.h, curSq, blocked);
        if (!legal.includes(sq)) return;

        hintSq = null;
        dangerSq = null;
        attackerSq = null;

        if (attacks[sq] && attacks[sq].length > 0) {
            const first = attacks[sq][0];
            dangerSq = sq;
            attackerSq = first.sq;
            setFeedback(
                "err",
                "Casilla vigilada: " + sq.toUpperCase(),
                "Tu pieza sería capturada por el " + NAMES[first.sym].toLowerCase() + " en " + first.sq.toUpperCase() + "."
            );
            renderBoard();
            return;
        }

        trail.push(sq);
        const steps = trail.length - 1;
        if (sq === m.t) {
            solved = true;
            solvedSet.add(currentIdx);
            if (steps === m.min) {
                setFeedback(
                    "ok",
                    "Ruta óptima completada en " + steps + " jugadas.",
                    "Has encontrado el camino más corto sin pisar ninguna casilla vigilada."
                );
            } else {
                setFeedback(
                    "ok",
                    "Meta alcanzada en " + steps + " jugadas.",
                    "Existe una ruta aún más corta de " + m.min + " jugadas. Pulsa Reiniciar si quieres igualarla."
                );
            }
            renderSelector();
        } else {
            setFeedback(
                "",
                "Paso seguro a " + sq.toUpperCase(),
                "Llevas " + steps + " jugada(s). Meta óptima: " + m.min + "."
            );
        }
        renderBoard();
    }

    document.getElementById("lab-btn-undo").onclick = () => {
        if (trail.length <= 1 || solved) return;
        trail.pop();
        dangerSq = null;
        attackerSq = null;
        hintSq = null;
        setFeedback("", "Paso deshecho.", "Continúa buscando la ruta segura.");
        renderBoard();
    };

    document.getElementById("lab-btn-retry").onclick = () => loadMaze(currentIdx);

    document.getElementById("lab-btn-hint").onclick = () => {
        if (solved) return;
        const m = MAZES[currentIdx];
        const stepIdx = trail.length - 1;
        let samePrefix = stepIdx < m.sol.length - 1;
        for (let i = 0; i <= stepIdx && samePrefix; i++) {
            if (trail[i] !== m.sol[i]) samePrefix = false;
        }
        if (samePrefix) {
            hintSq = m.sol[stepIdx + 1];
            setFeedback("hint", "Pista: avanza hacia " + hintSq.toUpperCase(), "Sigue la ruta óptima sin entrar en zonas vigiladas.");
        } else {
            hintSq = m.sol[1];
            setFeedback("hint", "Te has desviado de la ruta óptima.", "Pulsa Reiniciar y prueba empezando por " + m.sol[1].toUpperCase() + ".");
        }
        renderBoard();
    };

    document.getElementById("lab-btn-sol").onclick = () => {
        const m = MAZES[currentIdx];
        showSol = true;
        setFeedback("hint", "Ruta óptima (" + m.min + " jugadas):", m.sol.map(s => s.toUpperCase()).join(" -> "));
        renderBoard();
    };

    document.getElementById("lab-btn-prev").onclick = () => loadMaze(currentIdx - 1);
    document.getElementById("lab-btn-next").onclick = () => loadMaze(currentIdx + 1);

    loadMaze(0);
})();
