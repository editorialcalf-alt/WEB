/* ==========================================
   MOTOR INTERACTIVO DE TABLERO PARA PUZLES
   Soporta arrastrar y soltar + clic para mover
   ========================================== */

class TableroPuzle {
    constructor(elementId, opciones = {}) {
        this.elementId = elementId;
        this.opciones = {
            strictMode: false, // true = 1 error termina el puzle (Test de Nivel)
            delayInicioMs: 550,
            delayRivalMs: 480,
            pieceTheme: 'https://chessboardjs.com/img/chesspieces/wikipedia/{piece}.png',
            onListo: null,       // (info) => {}
            onAciertoParcial: null,
            onResuelto: null,    // (detalles) => {}
            onError: null,       // (detalles) => {}
            ...opciones
        };

        this.chess = null;
        this.board = null;
        this.puzle = null;
        this.indiceMovimiento = 0;
        this.bloqueado = true;
        this.terminado = false;
        this.errores = 0;
        this.aciertosJugador = 0;
        this.pistaNivel = 0;
        this.casillaSeleccionada = null;
        this._timers = [];

        this._bindClickHandlers();
        this._bindTouchGuard();
        this._bindResize();
    }

    _bindTouchGuard() {
        const el = document.getElementById(this.elementId);
        if (!el) return;
        if (this._onTouchMove) el.removeEventListener('touchmove', this._onTouchMove);
        if (this._onTouchStart) el.removeEventListener('touchstart', this._onTouchStart);
        if (this._onTouchEnd) el.removeEventListener('touchend', this._onTouchEnd);

        this._touchInfo = null;

        this._onTouchStart = (e) => {
            if (!e.touches || e.touches.length !== 1) return;
            const sqEl = e.target.closest('.square-55d63');
            if (!sqEl) return;
            const t = e.touches[0];
            this._touchInfo = {
                x: t.clientX,
                y: t.clientY,
                sq: sqEl.getAttribute('data-square'),
                time: Date.now()
            };
        };

        // Evita que la pantalla haga scroll en móvil al arrastrar una pieza sobre el tablero
        this._onTouchMove = (e) => {
            if (e.cancelable) {
                e.preventDefault();
            }
        };

        // Soporta toque rápido (tap-to-move) en iOS/Android aunque chessboard.js capture touchstart
        this._onTouchEnd = (e) => {
            if (!this._touchInfo || !e.changedTouches || e.changedTouches.length !== 1) return;
            const t = e.changedTouches[0];
            const dx = Math.abs(t.clientX - this._touchInfo.x);
            const dy = Math.abs(t.clientY - this._touchInfo.y);
            const dt = Date.now() - this._touchInfo.time;
            const sq = this._touchInfo.sq;
            this._touchInfo = null;

            if (dx <= 12 && dy <= 12 && dt <= 350 && sq && !this.bloqueado && !this.terminado && this.chess) {
                this._lastTouchTap = Date.now();
                this._manejarClicCasilla(sq);
            }
        };

        el.addEventListener('touchstart', this._onTouchStart, { passive: true });
        el.addEventListener('touchmove', this._onTouchMove, { passive: false });
        el.addEventListener('touchend', this._onTouchEnd, { passive: true });
    }

    _programar(fn, ms) {
        const id = setTimeout(() => {
            this._timers = this._timers.filter(t => t !== id);
            fn();
        }, ms);
        this._timers.push(id);
    }

    _limpiarTimers() {
        this._timers.forEach(clearTimeout);
        this._timers = [];
    }

    _bindResize() {
        this._onResize = () => {
            if (this.board && typeof this.board.resize === 'function') {
                this.board.resize();
            }
        };
        window.addEventListener('resize', this._onResize);
    }

    _bindClickHandlers() {
        const $el = $(`#${this.elementId}`);
        $el.off('click.tableropuzle');
        $el.on('click.tableropuzle', '.square-55d63', (e) => {
            if (this._lastTouchTap && Date.now() - this._lastTouchTap < 400) return;
            if (this.bloqueado || this.terminado || !this.chess) return;
            const sq = $(e.currentTarget).attr('data-square');
            if (!sq) return;
            this._manejarClicCasilla(sq);
        });
    }

    _limpiarClases(clases) {
        const $el = $(`#${this.elementId}`);
        clases.forEach(c => $el.find(`.${c}`).removeClass(c));
    }

    _marcarUltimoMovimiento(from, to) {
        this._limpiarClases(['sq-last-move']);
        if (from) $(`#${this.elementId} .square-${from}`).addClass('sq-last-move');
        if (to) $(`#${this.elementId} .square-${to}`).addClass('sq-last-move');
    }

    _limpiarSeleccion() {
        this.casillaSeleccionada = null;
        this._limpiarClases(['sq-selected', 'sq-legal']);
    }

    _manejarClicCasilla(sq) {
        const pieza = this.chess.get(sq);
        const turno = this.chess.turn();

        // Si ya había casilla seleccionada, intentar mover allí
        if (this.casillaSeleccionada) {
            if (this.casillaSeleccionada === sq) {
                this._limpiarSeleccion();
                return;
            }
            // Si hace clic en otra pieza propia, cambiar selección
            if (pieza && pieza.color === turno) {
                this._seleccionarCasilla(sq);
                return;
            }
            const origen = this.casillaSeleccionada;
            this._limpiarSeleccion();
            const resultado = this._intentarMovimiento(origen, sq);
            if (resultado !== 'snapback') {
                this.board.position(this.chess.fen());
            }
            return;
        }

        if (pieza && pieza.color === turno) {
            this._seleccionarCasilla(sq);
        }
    }

    _seleccionarCasilla(sq) {
        this._limpiarSeleccion();
        this.casillaSeleccionada = sq;
        $(`#${this.elementId} .square-${sq}`).addClass('sq-selected');
        const legales = this.chess.moves({ square: sq, verbose: true });
        legales.forEach(m => {
            $(`#${this.elementId} .square-${m.to}`).addClass('sq-legal');
        });
    }

    cargarPuzle(puzle) {
        this._limpiarTimers();
        this.puzle = puzle;
        this.chess = new Chess(puzle.fen);
        this.indiceMovimiento = 0;
        this.bloqueado = true;
        this.terminado = false;
        this.errores = 0;
        this.aciertosJugador = 0;
        this.pistaNivel = 0;
        this.casillaSeleccionada = null;

        // El jugador juega el color opuesto al movimiento inicial del rival (moves[0])
        this.colorJugador = this.chess.turn() === 'w' ? 'black' : 'white';
        this.colorTexto = this.colorJugador === 'white' ? 'Blancas' : 'Negras';

        const config = {
            pieceTheme: this.opciones.pieceTheme,
            draggable: true,
            position: puzle.fen,
            orientation: this.colorJugador,
            onDragStart: (origen, pieza) => {
                if (this.bloqueado || this.terminado || !this.chess) return false;
                if (this.chess.game_over()) return false;
                if ((this.chess.turn() === 'w' && pieza.startsWith('b')) ||
                    (this.chess.turn() === 'b' && pieza.startsWith('w'))) {
                    return false;
                }
                this._limpiarSeleccion();
                return true;
            },
            onDrop: (origen, destino) => {
                if (origen === destino) return 'snapback';
                return this._intentarMovimiento(origen, destino);
            },
            onSnapEnd: () => {
                if (this.board && this.chess) {
                    this.board.position(this.chess.fen());
                }
            }
        };

        if (this.board && typeof this.board.destroy === 'function') {
            this.board.destroy();
        }
        this.board = Chessboard(this.elementId, config);
        this._bindClickHandlers();
        this._bindTouchGuard();

        this._programar(() => {
            this._ejecutarMovimientoRival(0, true);
        }, this.opciones.delayInicioMs);
    }

    _ejecutarMovimientoRival(idx, esInicio = false) {
        const uci = this.puzle.moves[idx];
        if (!uci) return;

        const from = uci.substring(0, 2);
        const to = uci.substring(2, 4);
        const promotion = uci.length > 4 ? uci.substring(4, 5) : 'q';

        const mov = this.chess.move({ from, to, promotion });
        if (mov) {
            this.board.position(this.chess.fen());
            this._marcarUltimoMovimiento(from, to);
        }

        this.indiceMovimiento = idx + 1;

        if (this.indiceMovimiento >= this.puzle.moves.length) {
            this.terminado = true;
            this.bloqueado = true;
            if (this.opciones.onResuelto) {
                this.opciones.onResuelto({
                    errores: this.errores,
                    pistaUsada: this.pistaNivel > 0,
                    puzle: this.puzle
                });
            }
            return;
        }

        this.bloqueado = false;
        if (esInicio && this.opciones.onListo) {
            this.opciones.onListo({
                colorJugador: this.colorJugador,
                colorTexto: this.colorTexto,
                puzle: this.puzle
            });
        }
    }

    _intentarMovimiento(origen, destino) {
        if (this.bloqueado || this.terminado) return 'snapback';

        const esperado = this.puzle.moves[this.indiceMovimiento];
        if (!esperado) return 'snapback';

        // Determinar promoción
        const pieza = this.chess.get(origen);
        const esCoronacion = pieza && pieza.type === 'p' && (destino[1] === '8' || destino[1] === '1');
        let promo = 'q';
        if (esCoronacion && esperado.length === 5 && esperado.startsWith(origen + destino)) {
            promo = esperado[4];
        }

        const intento = origen + destino + (esCoronacion ? promo : '');

        // Probar si el movimiento es legal en chess.js
        const movPrueba = this.chess.move({ from: origen, to: destino, promotion: promo });
        if (!movPrueba) {
            return 'snapback';
        }

        const esMateAlternativo = this.chess.in_checkmate();
        const coincide = intento === esperado || (origen + destino) === esperado;

        if (coincide || esMateAlternativo) {
            this._limpiarClases(['sq-hint-from', 'sq-hint-to', 'sq-wrong']);
            this._marcarUltimoMovimiento(origen, destino);
            this.aciertosJugador++;
            this.pistaNivel = 0;
            this.indiceMovimiento++;

            if (esMateAlternativo || this.indiceMovimiento >= this.puzle.moves.length) {
                this.terminado = true;
                this.bloqueado = true;
                if (this.opciones.onResuelto) {
                    this.opciones.onResuelto({
                        errores: this.errores,
                        pistaUsada: false,
                        puzle: this.puzle
                    });
                }
            } else {
                this.bloqueado = true;
                if (this.opciones.onAciertoParcial) {
                    this.opciones.onAciertoParcial({
                        indice: this.indiceMovimiento,
                        total: this.puzle.moves.length
                    });
                }
                const siguienteRival = this.indiceMovimiento;
                this._programar(() => {
                    this._ejecutarMovimientoRival(siguienteRival, false);
                }, this.opciones.delayRivalMs);
            }
            return;
        }

        // Movimiento legal pero incorrecto
        this.chess.undo();
        this.errores++;

        $(`#${this.elementId} .square-${destino}`).addClass('sq-wrong');
        this._programar(() => {
            this._limpiarClases(['sq-wrong']);
        }, 700);

        if (this.opciones.strictMode) {
            this.terminado = true;
            this.bloqueado = true;
        }

        if (this.opciones.onError) {
            this.opciones.onError({
                errores: this.errores,
                aciertosPrevios: this.aciertosJugador,
                terminado: this.terminado,
                puzle: this.puzle
            });
        }

        return 'snapback';
    }

    darPista() {
        if (this.terminado || this.bloqueado || !this.puzle) return null;
        const esperado = this.puzle.moves[this.indiceMovimiento];
        if (!esperado) return null;

        const from = esperado.substring(0, 2);
        const to = esperado.substring(2, 4);

        this.pistaNivel++;
        this._limpiarClases(['sq-hint-from', 'sq-hint-to']);
        $(`#${this.elementId} .square-${from}`).addClass('sq-hint-from');

        if (this.pistaNivel >= 2) {
            $(`#${this.elementId} .square-${to}`).addClass('sq-hint-to');
        }

        return { nivel: this.pistaNivel, from, to };
    }

    mostrarSolucion(onFin = null) {
        if (!this.puzle || !this.chess) return;
        this._limpiarTimers();
        this._limpiarSeleccion();
        this._limpiarClases(['sq-hint-from', 'sq-hint-to', 'sq-wrong']);
        this.bloqueado = true;
        this.terminado = true;

        const pasosRestantes = this.puzle.moves.slice(this.indiceMovimiento);
        if (pasosRestantes.length === 0) {
            if (onFin) onFin();
            return;
        }

        pasosRestantes.forEach((uci, idx) => {
            this._programar(() => {
                const from = uci.substring(0, 2);
                const to = uci.substring(2, 4);
                const promotion = uci.length > 4 ? uci.substring(4, 5) : 'q';
                const mov = this.chess.move({ from, to, promotion });
                if (mov) {
                    this.board.position(this.chess.fen());
                    this._marcarUltimoMovimiento(from, to);
                }
                this.indiceMovimiento++;
                if (idx === pasosRestantes.length - 1 && onFin) {
                    onFin();
                }
            }, idx * 650 + 150);
        });
    }

    reiniciar() {
        if (this.puzle) {
            this.cargarPuzle(this.puzle);
        }
    }

    destroy() {
        this._limpiarTimers();
        window.removeEventListener('resize', this._onResize);
        const el = document.getElementById(this.elementId);
        if (el) {
            if (this._onTouchStart) el.removeEventListener('touchstart', this._onTouchStart);
            if (this._onTouchMove) el.removeEventListener('touchmove', this._onTouchMove);
            if (this._onTouchEnd) el.removeEventListener('touchend', this._onTouchEnd);
        }
        $(`#${this.elementId}`).off('click.tableropuzle');
        if (this.board && typeof this.board.destroy === 'function') {
            this.board.destroy();
        }
    }
}
