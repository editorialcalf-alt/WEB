/* EDITORIAL CALF EN - KNIGHT'S TOUR DEMO */
(function () {
    const PAYLOAD = window.CALF_EN_TOUR;
    if (!PAYLOAD || !PAYLOAD.samples || !PAYLOAD.samples.length) return;
    const TOURS = PAYLOAD.samples, KNIGHT_SVG = PAYLOAD.knight || "";
    let curIdx = 0, path = [], hintKey = null, solved = false, showAllSol = false;
    const solvedSet = new Set();

    function keyOf(r, c) { return r + "," + c; }
    function isKnightJump(a, b) { const dr = Math.abs(a[0] - b[0]), dc = Math.abs(a[1] - b[1]); return (dr === 2 && dc === 1) || (dr === 1 && dc === 2); }
    function setFeedback(kind, title, sub) { const fb = document.getElementById("rec-feedback"); fb.className = "rec-feedback" + (kind ? " " + kind : ""); fb.innerHTML = "<span>" + title + "</span>" + (sub ? "<small>" + sub + "</small>" : ""); }

    function renderSelector() {
        const wrap = document.getElementById("rec-selector"); wrap.innerHTML = "";
        TOURS.forEach((r, i) => {
            const btn = document.createElement("button"); btn.type = "button";
            btn.className = "rec-sample-btn" + (i === curIdx ? " active" : "") + (solvedSet.has(i) ? " solved" : "");
            btn.textContent = "Sample " + (i + 1) + " · " + r.sz + "×" + r.sz + (r.blk.length ? " (walls)" : "");
            btn.onclick = () => loadTour(i); wrap.appendChild(btn);
        });
    }

    function loadTour(idx) {
        curIdx = (idx + TOURS.length) % TOURS.length;
        const r = TOURS[curIdx]; path = [r.sol[0]]; hintKey = null; solved = false; showAllSol = false;
        document.getElementById("rec-meta-vol").textContent = r.vol + " · " + r.nivel;
        document.getElementById("rec-goal-pill").textContent = "Sample " + (curIdx + 1) + "/" + TOURS.length + " · " + r.sz + "×" + r.sz;
        setFeedback("", "Connect the tour from 1 to " + r.sol.length + ".", "Jump in L-shapes matching every checkpoint number.");
        renderSelector(); renderBoard();
    }

    function renderBoard() {
        const r = TOURS[curIdx], sz = r.sz, total = r.sol.length;
        const blkSet = new Set(r.blk.map(([a, b]) => keyOf(a, b)));
        const activePath = showAllSol ? r.sol : path;
        const visMap = new Map(); activePath.forEach(([a, b], i) => visMap.set(keyOf(a, b), i + 1));
        const cur = activePath[activePath.length - 1], curKey = keyOf(cur[0], cur[1]), nextStep = activePath.length + 1;
        document.getElementById("rec-badge-step").textContent = "Step " + activePath.length + " / " + total;
        const bd = document.getElementById("rec-board");
        bd.style.gridTemplateColumns = "repeat(" + sz + ", 1fr)"; bd.style.gridTemplateRows = "repeat(" + sz + ", 1fr)"; bd.innerHTML = "";
        for (let row = 0; row < sz; row++) for (let col = 0; col < sz; col++) {
            const k = keyOf(row, col), el = document.createElement("div");
            el.className = "rec-sq " + ((row + col) % 2 === 0 ? "light" : "dark");
            if (blkSet.has(k)) { el.classList.add("blocked"); bd.appendChild(el); continue; }
            const stepNum = visMap.get(k), clueNum = r.clues[k];
            if (clueNum) el.classList.add("clue");
            if (k === curKey && !showAllSol) { el.classList.add("current-sq"); el.innerHTML = '<div class="rec-knight-icon">' + KNIGHT_SVG + '</div><span class="rec-step-val">' + stepNum + '</span>'; }
            else if (stepNum) { el.classList.add("visited"); el.innerHTML = '<span class="rec-step-val">' + stepNum + '</span>'; }
            else {
                if (clueNum) el.innerHTML = '<span class="rec-clue-badge">' + clueNum + '</span>';
                if (!solved && !showAllSol && isKnightJump(cur, [row, col]) && (!clueNum || clueNum === nextStep)) el.classList.add("reachable");
            }
            if (k === hintKey) el.classList.add("hint-sq");
            el.onclick = () => onCellClick(row, col); bd.appendChild(el);
        }
    }

    function onCellClick(row, col) {
        if (solved || showAllSol) return;
        const r = TOURS[curIdx], k = keyOf(row, col);
        if (r.blk.some(([a, b]) => a === row && b === col)) return;
        const cur = path[path.length - 1];
        if (!isKnightJump(cur, [row, col]) || path.some(([a, b]) => a === row && b === col)) return;
        const nextStep = path.length + 1, clueHere = r.clues[k];
        if (clueHere && clueHere !== nextStep) { setFeedback("err", "Square reserved for step #" + clueHere + ".", "You need to place step #" + nextStep + "."); return; }
        for (const [ck, cval] of Object.entries(r.clues)) if (cval === nextStep && ck !== k) { setFeedback("err", "Step #" + nextStep + " has a fixed checkpoint.", "Jump directly to the square marked " + nextStep + "."); return; }
        hintKey = null; path.push([row, col]);
        if (path.length === r.sol.length) { solved = true; solvedSet.add(curIdx); setFeedback("ok", "Tour completed.", "You visited all " + r.sol.length + " squares without repeating."); renderSelector(); }
        else setFeedback("", "Step #" + path.length + " placed.", "Next target: step #" + (path.length + 1) + ".");
        renderBoard();
    }

    document.getElementById("rec-btn-undo").onclick = () => { if (path.length <= 1 || solved || showAllSol) return; path.pop(); hintKey = null; setFeedback("", "Jump undone.", "Back on step #" + path.length + "."); renderBoard(); };
    document.getElementById("rec-btn-retry").onclick = () => loadTour(curIdx);
    document.getElementById("rec-btn-hint").onclick = () => {
        if (solved || showAllSol) return;
        const r = TOURS[curIdx], idx = path.length;
        let aligned = idx < r.sol.length;
        for (let i = 0; i < idx && aligned; i++) if (path[i][0] !== r.sol[i][0] || path[i][1] !== r.sol[i][1]) aligned = false;
        if (aligned) { const nxt = r.sol[idx]; hintKey = keyOf(nxt[0], nxt[1]); setFeedback("hint", "Hint for step #" + (idx + 1) + ".", "Jump to the green-highlighted square."); }
        else setFeedback("hint", "You stepped off the reference tour.", "Press Undo or Reset to return to the verified solution.");
        renderBoard();
    };
    document.getElementById("rec-btn-sol").onclick = () => { showAllSol = true; setFeedback("hint", "Full solution from 1 to " + TOURS[curIdx].sol.length + ".", "Press Reset to try it yourself."); renderBoard(); };
    document.getElementById("rec-btn-prev").onclick = () => loadTour(curIdx - 1);
    document.getElementById("rec-btn-next").onclick = () => loadTour(curIdx + 1);
    loadTour(0);
})();
