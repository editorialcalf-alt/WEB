/* ==========================================
   EDITORIAL CALF (EN) - ENGLISH CATALOG DATA
   ========================================== */
const EN_OPENING_NAME = {
    "Sistema Londres": "London System",
    "Cuatro Caballos": "Four Knights Game",
    "Siciliana": "Sicilian Defense",
    "Defensa Caro-Kann": "Caro-Kann Defense",
    "Gambito de Dama": "Queen's Gambit",
    "Italiana": "Italian Game",
    "Ruy López": "Ruy Lopez"
};

const EN_THEMES_MAP = {
    advancedPawn: "Advanced Pawn",
    anastasiaMate: "Anastasia's Mate",
    arabianMate: "Arabian Mate",
    attackingF2F7: "Attacking f2/f7",
    attraction: "Attraction",
    backRankMate: "Back Rank Mate",
    bodenMate: "Boden's Mate",
    capturingDefender: "Removing the Defender",
    clearance: "Clearance",
    defensiveMove: "Defensive Move",
    deflection: "Deflection",
    discoveredAttack: "Discovered Attack",
    doubleBishopMate: "Double Bishop Mate",
    doubleCheck: "Double Check",
    dovetailMate: "Dovetail Mate",
    enPassant: "En Passant",
    exposedKing: "Exposed King",
    fork: "Fork",
    hangingPiece: "Hanging Piece",
    hookMate: "Hook Mate",
    interference: "Interference",
    intermezzo: "Intermezzo",
    kingsideAttack: "Kingside Attack",
    pin: "Pin",
    promotion: "Promotion",
    queensideAttack: "Queenside Attack",
    quietMove: "Quiet Move",
    sacrifice: "Sacrifice",
    skewer: "Skewer",
    smotheredMate: "Smothered Mate",
    trappedPiece: "Trapped Piece",
    underPromotion: "Underpromotion",
    xRayAttack: "X-Ray Attack",
    zugzwang: "Zugzwang",
    mate: "Checkmate",
    mateIn1: "Mate in 1",
    mateIn2: "Mate in 2",
    mateIn3: "Mate in 3",
    bishopEndgame: "Bishop Endgame",
    knightEndgame: "Knight Endgame",
    pawnEndgame: "Pawn Endgame",
    queenEndgame: "Queen Endgame",
    queenRookEndgame: "Queen & Rook Endgame",
    rookEndgame: "Rook Endgame"
};

function translateOpeningEN(esOrRaw) {
    if (!esOrRaw) return "Chess Opening";
    if (EN_OPENING_NAME[esOrRaw]) return EN_OPENING_NAME[esOrRaw];
    return String(esOrRaw).replace(/_/g, " ");
}

function translateThemesEN(themesList) {
    if (!Array.isArray(themesList)) return [];
    const out = [];
    themesList.forEach(t => {
        const label = EN_THEMES_MAP[t];
        if (label && !out.includes(label)) out.push(label);
    });
    return out.slice(0, 4);
}

const EN_CATALOG_SERIES = [
    {
        id: "london-system",
        esKey: "Sistema Londres",
        title: "London System Chess Puzzles",
        category: "Opening Series",
        volumes: "3 Volumes",
        puzzles: "1,511 Puzzles",
        elo: "300–2999 ELO",
        levels: ["Beginner", "Intermediate", "Advanced"],
        bgClass: "bg-londres",
        piece: "♗",
        desc: "Thematic kingside attacks on h7, Greek gift sacrifices, e5 breaks, and h-file tactics across 3 progressive ELO volumes (HTML + PGN).",
        gumroadUrl: "https://editorialcalf.gumroad.com/l/london-system",
        amazonUrl: "https://www.amazon.com/dp/B0HW6QGTWK",
        practiceUrl: "puzzles.html?opening=Sistema+Londres",
        price: "€6 / €12 Complete"
    },
    {
        id: "caro-kann-en",
        esKey: "Defensa Caro-Kann",
        title: "Caro-Kann Defense Chess Puzzles",
        category: "Opening Series",
        volumes: "9 Volumes",
        puzzles: "6,095 Puzzles",
        elo: "300–2999 ELO",
        levels: ["Beginner", "Intermediate", "Advanced"],
        bgClass: "bg-carokann",
        piece: "♘",
        desc: "Real-game tactics from the Advance, Classical, Exchange, Panov, and Fantasy Caro-Kann variations across 9 ELO volumes.",
        gumroadUrl: "https://editorialcalf.gumroad.com/l/caro-kann-en",
        practiceUrl: "puzzles.html?opening=Defensa+Caro-Kann",
        price: "€7 / €19 Complete"
    },
    {
        id: "queens-gambit",
        esKey: "Gambito de Dama",
        title: "Queen's Gambit Chess Puzzles",
        category: "Opening Series",
        volumes: "9 Volumes",
        puzzles: "6,014 Puzzles",
        elo: "300–2999 ELO",
        levels: ["Beginner", "Intermediate", "Advanced"],
        bgClass: "bg-gambito",
        piece: "♕",
        desc: "Central breaks, c-file tactics, and kingside strikes across QGD, QGA, Exchange, and Slav structures (9 ELO volumes).",
        gumroadUrl: "https://editorialcalf.gumroad.com/l/queens-gambit",
        practiceUrl: "puzzles.html?opening=Gambito+de+Dama",
        price: "€7 / €19 Complete"
    },
    {
        id: "sicilian-defense",
        esKey: "Siciliana",
        title: "Sicilian Defense Chess Puzzles",
        category: "Opening Series",
        volumes: "9 Volumes",
        puzzles: "6,480 Puzzles",
        elo: "300–2999 ELO",
        levels: ["Beginner", "Intermediate", "Advanced"],
        bgClass: "bg-siciliana",
        piece: "♖",
        desc: "Sharp asymmetrical attacks, opposite-side castling, and d5/e6 sacrifices across 9 progressive Sicilian Defense volumes.",
        gumroadUrl: "https://editorialcalf.gumroad.com/l/sicilian-defense",
        practiceUrl: "puzzles.html?opening=Siciliana",
        price: "€7 / €19 Complete"
    },
    {
        id: "italian-game",
        esKey: "Italiana",
        title: "Italian Game Chess Puzzles",
        category: "Opening Series",
        volumes: "9 Volumes",
        puzzles: "6,329 Puzzles",
        elo: "300–2999 ELO",
        levels: ["Beginner", "Intermediate", "Advanced"],
        bgClass: "bg-italiana",
        piece: "♗",
        desc: "Direct strikes on f7, Evans Gambit fireworks, Two Knights sacrifices, and Giuoco Piano tactics across 9 ELO volumes.",
        gumroadUrl: "https://editorialcalf.gumroad.com/l/italian-game",
        practiceUrl: "puzzles.html?opening=Italiana",
        price: "€7 / €19 Complete"
    },
    {
        id: "ruy-lopez-en",
        esKey: "Ruy López",
        title: "Ruy Lopez Chess Puzzles",
        category: "Opening Series",
        volumes: "9 Volumes",
        puzzles: "5,955 Puzzles",
        elo: "300–2999 ELO",
        levels: ["Beginner", "Intermediate", "Advanced"],
        bgClass: "bg-ruylopez",
        piece: "♔",
        desc: "Classic Spanish Opening tactics on e5, f7, and the kingside from beginner traps to master-level combinations.",
        gumroadUrl: "https://editorialcalf.gumroad.com/l/ruy-lopez-en",
        practiceUrl: "puzzles.html?opening=Ruy+L%C3%B3pez",
        price: "€7 / €19 Complete"
    },
    {
        id: "four-knights",
        esKey: "Cuatro Caballos",
        title: "Four Knights Game Chess Puzzles",
        category: "Opening Series",
        volumes: "8 Volumes",
        puzzles: "5,569 Puzzles",
        elo: "300–2699 ELO",
        levels: ["Beginner", "Intermediate", "Advanced"],
        bgClass: "bg-caballos",
        piece: "♘",
        desc: "Fast open-game tactics on e5, f7, and active b5/g5 pins across 8 progressive volumes.",
        gumroadUrl: "https://editorialcalf.gumroad.com/l/four-knights",
        practiceUrl: "puzzles.html?opening=Cuatro+Caballos",
        price: "€7 / €19 Complete"
    },
    {
        id: "chess-mazes",
        esKey: "",
        title: "Chess Mazes: Interactive Collection",
        category: "Games & Workbooks",
        volumes: "4 Volumes",
        puzzles: "720 Mazes",
        elo: "0–1800 ELO",
        levels: ["Beginner", "Intermediate"],
        bgClass: "bg-londres",
        piece: "♘",
        desc: "Stop hanging pieces in 1 move. Guide your white piece to the star avoiding every attacked square (Kids 6+ to Club).",
        gumroadUrl: "https://editorialcalf.gumroad.com/l/chess-mazes",
        amazonUrl: "https://www.amazon.com/dp/B0HW6PKKQD",
        practiceUrl: "chess-mazes.html",
        price: "€5 / €12 Bundle"
    },
    {
        id: "solitaire-chess",
        esKey: "",
        title: "Solitaire Chess (4×4 & 5×5)",
        category: "Games & Workbooks",
        volumes: "4 Volumes",
        puzzles: "720 Puzzles",
        elo: "0–2000 ELO",
        levels: ["Beginner", "Intermediate", "Advanced"],
        bgClass: "bg-gambito",
        piece: "♕",
        desc: "Every move must capture another piece until only 1 piece remains. Verified capture chains with realistic trap branches.",
        gumroadUrl: "https://editorialcalf.gumroad.com/l/solitaire-chess",
        practiceUrl: "solitaire-chess.html",
        price: "€5 / €12 Bundle"
    },
    {
        id: "blindfold-chess",
        esKey: "",
        title: "Blindfold Chess & Coordinates",
        category: "Games & Workbooks",
        volumes: "4 Volumes",
        puzzles: "720 Drills",
        elo: "0–2000 ELO",
        levels: ["Beginner", "Intermediate", "Advanced"],
        bgClass: "bg-carokann",
        piece: "♗",
        desc: "Master square colors, diagonals, X-rays, blindfold knight jumps, and invisible forks with an instant revealable board.",
        gumroadUrl: "https://editorialcalf.gumroad.com/l/blindfold-chess",
        practiceUrl: "blindfold-chess.html",
        price: "€5 / €12 Bundle"
    },
    {
        id: "knights-tour",
        esKey: "",
        title: "Knight's Tour Collection",
        category: "Games & Workbooks",
        volumes: "4 Volumes",
        puzzles: "600 Tours",
        elo: "0–2000 ELO",
        levels: ["Beginner", "Intermediate", "Advanced"],
        bgClass: "bg-caballos",
        piece: "♘",
        desc: "Visit every open square once in L-shaped knight jumps matching numbered checkpoints — from 5×5 grids to classic 8×8.",
        gumroadUrl: "https://editorialcalf.gumroad.com/l/knights-tour",
        practiceUrl: "knights-tour.html",
        price: "€5 / €12 Bundle"
    }
];

function classifyEloEN(elo) {
    const rounded = Math.round(elo / 10) * 10;
    if (rounded < 1200) {
        return {
            elo: rounded,
            level: "Beginner",
            bandLabel: rounded < 600 ? "300-599" : (rounded < 900 ? "600-899" : "900-1199"),
            piece: "♙",
            desc: "Great foundation! Focus on 1–2 move tactics, spotting hanging pieces, and building clean board vision with Chess Mazes and Beginner opening volumes."
        };
    }
    if (rounded < 2100) {
        return {
            elo: rounded,
            level: "Intermediate",
            bandLabel: rounded < 1500 ? "1200-1499" : (rounded < 1800 ? "1500-1799" : "1800-2099"),
            piece: "♗",
            desc: "Solid club-level tactical eye. Training opening-specific tactical patterns and deeper 3–4 move calculation will push your rating rapidly upward."
        };
    }
    return {
        elo: rounded,
        level: "Advanced",
        bandLabel: rounded < 2400 ? "2100-2399" : (rounded < 2700 ? "2400-2699" : "2700+"),
        piece: "♕",
        desc: "Sharp calculation and strong pattern recognition. Challenge yourself with our Advanced (2100–2999 ELO) opening volumes and Blindfold Invisible Attacks."
    };
}

// ==========================================
// ALL 72 INDIVIDUAL ENGLISH BOOKS (56 Openings + 16 Games & Workbooks)
// ==========================================
const EN_CATALOG_BOOKS = (function () {
    const books = [];
    const addOpening = (collection, bgClass, gumroadUrl, practiceUrl, vols) => {
        vols.forEach(([elo, level, puzzles, amazonUrl]) => {
            books.push({
                title: `Chess Puzzles: ${collection}`,
                collection,
                level,
                elo,
                puzzles,
                bgClass,
                gumroadUrl,
                amazonUrl: amazonUrl || "",
                practiceUrl,
                actionLabel: "Practice Free"
            });
        });
    };

    const std9 = (pLast) => [
        ["300-599", "Beginner", 720],
        ["600-899", "Beginner", 720],
        ["900-1199", "Beginner", 720],
        ["1200-1499", "Intermediate", 720],
        ["1500-1799", "Intermediate", 720],
        ["1800-2099", "Intermediate", 720],
        ["2100-2399", "Advanced", 720],
        ["2400-2699", "Advanced", 720],
        ["2700-2999", "Advanced", pLast]
    ];

    addOpening("London System", "bg-londres", "https://editorialcalf.gumroad.com/l/london-system", "puzzles.html?opening=Sistema+Londres", [
        ["300-1199", "Beginner", 515],
        ["1200-1799", "Intermediate", 631, "https://www.amazon.com/dp/B0HW6QGTWK"],
        ["1800-2999", "Advanced", 365]
    ]);
    addOpening("Caro-Kann Defense", "bg-caro-kann", "https://editorialcalf.gumroad.com/l/caro-kann-en", "puzzles.html?opening=Defensa+Caro-Kann", std9(335));
    addOpening("Queen's Gambit", "bg-gambito-dama", "https://editorialcalf.gumroad.com/l/queens-gambit", "puzzles.html?opening=Gambito+de+Dama", std9(254));
    addOpening("Sicilian Defense", "bg-siciliana", "https://editorialcalf.gumroad.com/l/sicilian-defense", "puzzles.html?opening=Siciliana", std9(720));
    addOpening("Italian Game", "bg-italiana", "https://editorialcalf.gumroad.com/l/italian-game", "puzzles.html?opening=Italiana", std9(569));
    addOpening("Ruy Lopez", "bg-ruy-lopez", "https://editorialcalf.gumroad.com/l/ruy-lopez-en", "puzzles.html?opening=Ruy+L%C3%B3pez", std9(195));
    addOpening("Four Knights Game", "bg-cuatro-caballos", "https://editorialcalf.gumroad.com/l/four-knights", "puzzles.html?opening=Cuatro+Caballos", [
        ["300-599", "Beginner", 720],
        ["600-899", "Beginner", 720],
        ["900-1199", "Beginner", 720],
        ["1200-1499", "Intermediate", 720],
        ["1500-1799", "Intermediate", 720],
        ["1800-2099", "Intermediate", 720],
        ["2100-2399", "Advanced", 720],
        ["2400-2699", "Advanced", 529]
    ]);

    // 16 Creative Games & Workbooks Volumes
    const creative = [
        ["Chess Mazes: Knight Beginner", "Chess Mazes", "Beginner", "0-800", 180, "bg-londres", "https://editorialcalf.gumroad.com/l/chess-mazes", "chess-mazes.html", "https://www.amazon.com/dp/B0HW6PKKQD"],
        ["Chess Mazes: Knight Club Level", "Chess Mazes", "Intermediate", "800-1500", 180, "bg-londres", "https://editorialcalf.gumroad.com/l/chess-mazes", "chess-mazes.html", "https://www.amazon.com/dp/B0HW6PKKQD"],
        ["Chess Mazes: Rook & Bishop", "Chess Mazes", "Intermediate", "600-1400", 180, "bg-londres", "https://editorialcalf.gumroad.com/l/chess-mazes", "chess-mazes.html", "https://www.amazon.com/dp/B0HW6PKKQD"],
        ["Chess Mazes: Queen & King", "Chess Mazes", "Advanced", "900-1800", 180, "bg-londres", "https://editorialcalf.gumroad.com/l/chess-mazes", "chess-mazes.html", "https://www.amazon.com/dp/B0HW6PKKQD"],

        ["Solitaire Chess 4×4: Beginner", "Solitaire Chess", "Beginner", "0-800", 180, "bg-gambito-dama", "https://editorialcalf.gumroad.com/l/solitaire-chess", "solitaire-chess.html"],
        ["Solitaire Chess 4×4: Intermediate", "Solitaire Chess", "Intermediate", "800-1300", 180, "bg-gambito-dama", "https://editorialcalf.gumroad.com/l/solitaire-chess", "solitaire-chess.html"],
        ["Solitaire Chess 5×5: Club Level", "Solitaire Chess", "Intermediate", "1100-1600", 180, "bg-gambito-dama", "https://editorialcalf.gumroad.com/l/solitaire-chess", "solitaire-chess.html"],
        ["Solitaire Chess 5×5: Master Challenge", "Solitaire Chess", "Advanced", "1400-2000", 180, "bg-gambito-dama", "https://editorialcalf.gumroad.com/l/solitaire-chess", "solitaire-chess.html"],

        ["Blindfold Chess: Coordinates & Colors", "Blindfold Chess", "Beginner", "0-900", 180, "bg-caro-kann", "https://editorialcalf.gumroad.com/l/blindfold-chess", "blindfold-chess.html"],
        ["Blindfold Chess: Diagonals & X-Rays", "Blindfold Chess", "Intermediate", "800-1400", 180, "bg-caro-kann", "https://editorialcalf.gumroad.com/l/blindfold-chess", "blindfold-chess.html"],
        ["Blindfold Chess: Knight Jumps", "Blindfold Chess", "Intermediate", "1000-1600", 180, "bg-caro-kann", "https://editorialcalf.gumroad.com/l/blindfold-chess", "blindfold-chess.html"],
        ["Blindfold Chess: Invisible Attacks", "Blindfold Chess", "Advanced", "1300-2000", 180, "bg-caro-kann", "https://editorialcalf.gumroad.com/l/blindfold-chess", "blindfold-chess.html"],

        ["Knight's Tour: 5×5 Beginner", "Knight's Tour", "Beginner", "0-900", 150, "bg-cuatro-caballos", "https://editorialcalf.gumroad.com/l/knights-tour", "knights-tour.html"],
        ["Knight's Tour: 6×6 Intermediate", "Knight's Tour", "Intermediate", "800-1400", 150, "bg-cuatro-caballos", "https://editorialcalf.gumroad.com/l/knights-tour", "knights-tour.html"],
        ["Knight's Tour: Obstacle Boards", "Knight's Tour", "Intermediate", "1000-1600", 150, "bg-cuatro-caballos", "https://editorialcalf.gumroad.com/l/knights-tour", "knights-tour.html"],
        ["Knight's Tour: Classic 8×8", "Knight's Tour", "Advanced", "1200-2000", 150, "bg-cuatro-caballos", "https://editorialcalf.gumroad.com/l/knights-tour", "knights-tour.html"]
    ];
    creative.forEach(([title, collection, level, elo, puzzles, bgClass, gumroadUrl, practiceUrl, amazonUrl]) => {
        books.push({ title, collection, level, elo, puzzles, bgClass, gumroadUrl, amazonUrl: amazonUrl || "", practiceUrl, actionLabel: "Try Demo" });
    });

    return books;
})();
