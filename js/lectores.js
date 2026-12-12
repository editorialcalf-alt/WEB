/* ==========================================
   LÓGICA PÁGINA DE BIENVENIDA QR (lectores.html)
   ========================================== */

window.addEventListener('load', () => {
    const params = new URLSearchParams(window.location.search);
    const aperturaParam = params.get('apertura');
    const esAperturaValida = aperturaParam && typeof CALF_APERTURAS_MAP !== 'undefined' && CALF_APERTURAS_MAP[aperturaParam];

    const tituloEl = document.getElementById('lectores-titulo');
    const subtituloEl = document.getElementById('lectores-subtitulo');
    const btnTest = document.getElementById('btn-lectores-test');
    const btnProb = document.getElementById('btn-lectores-problemas');
    const tituloColeccion = document.getElementById('lectores-coleccion-titulo');
    const descColeccion = document.getElementById('lectores-coleccion-desc');
    const gridColeccion = document.getElementById('lectores-coleccion-grid');

    // Personalizar bienvenida si el lector viene de un QR específico de apertura
    if (esAperturaValida) {
        document.title = `Extras de ${aperturaParam} | Editorial CALF`;
        tituloEl.textContent = `¡Gracias por entrenar ${aperturaParam} con CALF!`;
        subtituloEl.textContent = `Has escaneado el QR de tu libro en papel. Aquí tienes acceso directo a tus extras interactivos gratuitos de ${aperturaParam}, el Test de Nivel y tu ventaja para nuestras ediciones digitales.`;

        btnTest.href = `test.html?apertura=${encodeURIComponent(aperturaParam)}`;
        btnProb.href = `problemas.html?apertura=${encodeURIComponent(aperturaParam)}`;
        btnProb.textContent = `Practicar ${aperturaParam} gratis →`;

        tituloColeccion.textContent = `Colección completa: ${aperturaParam}`;
        descColeccion.textContent = `Consulta todos los niveles disponibles de ${aperturaParam} para planificar tu siguiente salto de ELO.`;

        const librosApertura = catalogoLibros.filter(l => l.apertura === aperturaParam);
        gridColeccion.innerHTML = librosApertura.map(l => generarTarjetaLibroHTML(l, 'ELO')).join('');
    } else {
        const destacados = [];
        const vistas = new Set();
        for (const libro of catalogoLibros) {
            if (!vistas.has(libro.apertura) && libro.nivel === 'Intermedio') {
                destacados.push(libro);
                vistas.add(libro.apertura);
            }
        }
        gridColeccion.innerHTML = destacados.map(l => generarTarjetaLibroHTML(l, 'ELO')).join('');
    }

    // Configurar bloque de cupón y enlace Gumroad desde config-tienda.js
    if (typeof CALF_TIENDA_CONFIG !== 'undefined') {
        const cuponEl = document.getElementById('cupon-codigo-texto');
        const descDescEl = document.getElementById('cupon-descripcion');
        const btnGumroad = document.getElementById('btn-lectores-gumroad');

        cuponEl.textContent = CALF_TIENDA_CONFIG.cuponLectores || 'LECTORCALF20';
        descDescEl.textContent = `${CALF_TIENDA_CONFIG.descuentoTexto}. Usa este código al comprar en Gumroad:`;

        const serieMatch = typeof series !== 'undefined' && esAperturaValida
            ? series.find(s => s.nombre === aperturaParam)
            : null;
        let linkGumroad = serieMatch
            ? obtenerLinkGumroadSerie(serieMatch.id)
            : (CALF_TIENDA_CONFIG.gumroadTiendaUrl || '');

        // Si apunta a un producto concreto (/l/...), añadir el cupón al final para auto-aplicarlo en Gumroad
        if (linkGumroad && linkGumroad.includes('/l/') && CALF_TIENDA_CONFIG.cuponLectores) {
            linkGumroad = `${linkGumroad.replace(/\/+$/, '')}/${CALF_TIENDA_CONFIG.cuponLectores}`;
        }

        if (linkGumroad) {
            btnGumroad.href = linkGumroad;
            btnGumroad.textContent = esAperturaValida
                ? `Ver Pack ${aperturaParam} (-20%) →`
                : 'Ir a la tienda digital (Gumroad) →';
        } else {
            btnGumroad.removeAttribute('href');
            btnGumroad.classList.add('oculto');
            document.getElementById('aviso-gumroad-pronto').classList.remove('oculto');
        }
    }

    // Botón copiar cupón
    const btnCopiar = document.getElementById('btn-copiar-cupon');
    btnCopiar.addEventListener('click', async () => {
        const codigo = document.getElementById('cupon-codigo-texto').textContent.trim();
        try {
            await navigator.clipboard.writeText(codigo);
            btnCopiar.textContent = '¡Copiado! ✓';
        } catch (_) {
            btnCopiar.textContent = codigo;
        }
        setTimeout(() => {
            btnCopiar.textContent = 'Copiar';
        }, 2200);
    });
});
