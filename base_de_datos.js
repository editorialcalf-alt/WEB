const catalogoLibros = [
    // ==========================================
    // SISTEMA LONDRES (Solo 3 niveles)
    // ==========================================
    { id: 1, titulo: "Puzles: Sistema Londres", apertura: "Sistema Londres", nivel: "Principiante", elo: "-", paginas: "", descripcion: "Forma parte de la colección completa de puzles del Sistema Londres.", link: "" },
    { id: 2, titulo: "Puzles: Sistema Londres", apertura: "Sistema Londres", nivel: "Intermedio", elo: "-", paginas: "", descripcion: "Forma parte de la colección completa de puzles del Sistema Londres.", link: "" },
    { id: 3, titulo: "Puzles: Sistema Londres", apertura: "Sistema Londres", nivel: "Avanzado", elo: "-", paginas: "", descripcion: "Forma parte de la colección completa de puzles del Sistema Londres.", link: "" },
    
    // ==========================================
    // CUATRO CABALLOS
    // ==========================================
    { id: 4, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Principiante", elo: "300-600", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Cuatro Caballos.", link: "" },
    { id: 5, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Principiante", elo: "600-900", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Cuatro Caballos.", link: "" },
    { id: 6, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Principiante", elo: "900-1200", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Cuatro Caballos.", link: "" },
    { id: 7, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Intermedio", elo: "1200-1500", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Cuatro Caballos.", link: "" },
    { id: 8, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Intermedio", elo: "1500-1800", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Cuatro Caballos.", link: "" },
    { id: 9, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Intermedio", elo: "1800-2100", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Cuatro Caballos.", link: "" },
    { id: 10, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Avanzado", elo: "2100-2400", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Cuatro Caballos.", link: "" },
    { id: 11, titulo: "Puzles: Cuatro Caballos", apertura: "Cuatro Caballos", nivel: "Avanzado", elo: "2400-2700", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Cuatro Caballos.", link: "" },

    // ==========================================
    // SICILIANA
    // ==========================================
    { id: 12, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Principiante", elo: "300-600", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Siciliana.", link: "" },
    { id: 13, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Principiante", elo: "600-900", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Siciliana.", link: "" },
    { id: 14, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Principiante", elo: "900-1200", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Siciliana.", link: "" },
    { id: 15, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Intermedio", elo: "1200-1500", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Siciliana.", link: "" },
    { id: 16, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Intermedio", elo: "1500-1800", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Siciliana.", link: "" },
    { id: 17, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Intermedio", elo: "1800-2100", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Siciliana.", link: "" },
    { id: 18, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Avanzado", elo: "2100-2400", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Siciliana.", link: "" },
    { id: 19, titulo: "Puzles: Siciliana", apertura: "Siciliana", nivel: "Avanzado", elo: "2400-2700", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Siciliana.", link: "" },

    // ==========================================
    // DEFENSA CARO-KANN
    // ==========================================
    { id: 20, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Principiante", elo: "300-600", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la Defensa Caro-Kann.", link: "" },
    { id: 21, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Principiante", elo: "600-900", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la Defensa Caro-Kann.", link: "" },
    { id: 22, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Principiante", elo: "900-1200", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la Defensa Caro-Kann.", link: "" },
    { id: 23, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Intermedio", elo: "1200-1500", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la Defensa Caro-Kann.", link: "" },
    { id: 24, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Intermedio", elo: "1500-1800", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la Defensa Caro-Kann.", link: "" },
    { id: 25, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Intermedio", elo: "1800-2100", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la Defensa Caro-Kann.", link: "" },
    { id: 26, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Avanzado", elo: "2100-2400", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la Defensa Caro-Kann.", link: "" },
    { id: 27, titulo: "Puzles: Defensa Caro-Kann", apertura: "Defensa Caro-Kann", nivel: "Avanzado", elo: "2400-2700", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la Defensa Caro-Kann.", link: "" },

    // ==========================================
    // GAMBITO DE DAMA
    // ==========================================
    { id: 28, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Principiante", elo: "300-600", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles del Gambito de Dama.", link: "" },
    { id: 29, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Principiante", elo: "600-900", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles del Gambito de Dama.", link: "" },
    { id: 30, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Principiante", elo: "900-1200", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles del Gambito de Dama.", link: "" },
    { id: 31, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Intermedio", elo: "1200-1500", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles del Gambito de Dama.", link: "" },
    { id: 32, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Intermedio", elo: "1500-1800", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles del Gambito de Dama.", link: "" },
    { id: 33, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Intermedio", elo: "1800-2100", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles del Gambito de Dama.", link: "" },
    { id: 34, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Avanzado", elo: "2100-2400", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles del Gambito de Dama.", link: "" },
    { id: 35, titulo: "Puzles: Gambito de Dama", apertura: "Gambito de Dama", nivel: "Avanzado", elo: "2400-2700", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles del Gambito de Dama.", link: "" },

    // ==========================================
    // ITALIANA
    // ==========================================
    { id: 36, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Principiante", elo: "300-600", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Italiana.", link: "" },
    { id: 37, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Principiante", elo: "600-900", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Italiana.", link: "" },
    { id: 38, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Principiante", elo: "900-1200", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Italiana.", link: "" },
    { id: 39, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Intermedio", elo: "1200-1500", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Italiana.", link: "" },
    { id: 40, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Intermedio", elo: "1500-1800", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Italiana.", link: "" },
    { id: 41, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Intermedio", elo: "1800-2100", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Italiana.", link: "" },
    { id: 42, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Avanzado", elo: "2100-2400", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Italiana.", link: "" },
    { id: 43, titulo: "Puzles: Italiana", apertura: "Italiana", nivel: "Avanzado", elo: "2400-2700", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Italiana.", link: "" },

    // ==========================================
    // RUY LÓPEZ
    // ==========================================
    { id: 44, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Principiante", elo: "300-600", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "" },
    { id: 45, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Principiante", elo: "600-900", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "" },
    { id: 46, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Principiante", elo: "900-1200", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "" },
    { id: 47, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Intermedio", elo: "1200-1500", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "" },
    { id: 48, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Intermedio", elo: "1500-1800", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "" },
    { id: 49, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Intermedio", elo: "1800-2100", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "" },
    { id: 50, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Avanzado", elo: "2100-2400", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "" },
    { id: 51, titulo: "Puzles: Ruy López", apertura: "Ruy López", nivel: "Avanzado", elo: "2400-2700", paginas: 148, descripcion: "148 páginas (296 caras) con 720 problemas. Colección de puzles de la apertura Ruy López.", link: "" }
];