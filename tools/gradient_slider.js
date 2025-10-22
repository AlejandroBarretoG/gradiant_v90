/*
 * Versión: v1.1 (Refactor)
 * Reseña de Cambios: Refactorizado para Inyección de Dependencias (DI).
 * - El constructor ahora acepta '(stateManager, shadowRoot)'.
 * - El 'gradientBar' y 'stopInputsContainer' ahora se buscan
 * internamente usando 'this.shadowRoot.getElementById'.
 * - Acoplado al StateManager (aunque aún no se usa).
 */
// tools/gradient_slider.js
(function() {
    'use strict';
    window.GradiantTools = window.GradiantTools || {};

    class GradientSlider {
        constructor(stateManager, shadowRoot) {
            this.shadowRoot = shadowRoot;
            this.stateManager = stateManager;
            
            this.gradientBar = this.shadowRoot.getElementById('gradient-bar');
            this.stopInputsContainer = this.shadowRoot.getElementById('stop-inputs');
            
            this.stops = [];
            this.activeStopIndex = 0;
            this.layer = null;

            this._initEventListeners();
        }

        update(layer) {
            // ... (Sin cambios) ...
            this.layer = layer;
            this.stops = layer.stops; 
            this.activeStopIndex = layer.activeStopIndex;
            this.render();
        }

        render() {
            // ... (Sin cambios) ...
            if (!this.layer) return;
            this.gradientBar.innerHTML = '';
            this.stopInputsContainer.innerHTML = '';
            const isNoColorStops = this.layer.isRestrictedType;
            this.gradientBar.style.background = window.GradiantTools.generateSingleGradientCss(this.layer);
            this.gradientBar.classList.toggle('is-no-stops', isNoColorStops);
            this.stops.forEach((stop, index) => {
                const stopEl = document.createElement('div');
                stopEl.className = 'color-stop';
                stopEl.style.left = `${stop.position}%`;
                stopEl.style.backgroundColor = `rgba(${stop.color.r}, ${stop.color.g}, ${stop.color.b}, ${stop.color.a})`;
                stopEl.dataset.index = index;
                if (index === this.activeStopIndex) {
                    stopEl.classList.add('active');
                }
                this.gradientBar.appendChild(stopEl);
                const inputEl = document.createElement('input');
                inputEl.type = 'number';
                inputEl.value = stop.position;
                inputEl.dataset.index = index;
                if (index === this.activeStopIndex) {
                    inputEl.classList.add('active');
                }
                this.stopInputsContainer.appendChild(inputEl);
            });
        }

        _initEventListeners() {
            // ... (Sin cambios, los listeners se adjuntan a los elementos del DOM interno) ...
            this.gradientBar.addEventListener('mousedown', e => {
                if (e.target.classList.contains('color-stop')) {
                    this._handleStopMouseDown(e);
                } else {
                    this._handleBarMouseDown(e);
                }
            });
            this.stopInputsContainer.addEventListener('change', e => {
                const target = e.target;
                if (target.type === 'number' && target.dataset.index) {
                    if (this.layer.isRestrictedType) return;
                    const index = parseInt(target.dataset.index, 10);
                    let position = parseInt(target.value, 10);
                    position = Math.round(Math.max(0, Math.min(100, position)));
                    this._dispatchEvent('stopMove', { index, position });
                }
            });
        }

        _handleStopMouseDown(e) {
            // ... (Sin cambios) ...
            const index = parseInt(e.target.dataset.index, 10);
            this._dispatchEvent('stopSelect', { index });
            if (e.detail === 2) {
                if (this.stops.length > 2 && !this.layer.isRestrictedType) {
                    this._dispatchEvent('stopRemove', { index });
                }
                return;
            }
            if (this.layer.isRestrictedType) return;
            const onMouseMove = (moveEvent) => {
                const rect = this.gradientBar.getBoundingClientRect();
                let percent = (moveEvent.clientX - rect.left) / rect.width * 100;
                percent = Math.round(Math.max(0, Math.min(100, percent)));
                this._dispatchEvent('stopMove', { index, position: percent });
            };
            const onMouseUp = () => {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            };
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp, { once: true });
        }

        _handleBarMouseDown(e) {
            // ... (Sin cambios) ...
            if (this.layer.isRestrictedType) return;
            const rect = this.gradientBar.getBoundingClientRect();
            const position = Math.round((e.clientX - rect.left) / rect.width * 100);
            this._dispatchEvent('stopAdd', { position });
        }
        
        _dispatchEvent(eventName, detail) {
            // ... (Sin cambios, el evento se despacha sobre gradientBar, que está encapsulado) ...
            const event = new CustomEvent(eventName, {
                detail,
                bubbles: true,
                cancelable: true
            });
            this.gradientBar.dispatchEvent(event);
        }
    }

    window.GradiantTools.GradientSlider = GradientSlider;
})();