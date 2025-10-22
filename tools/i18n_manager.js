// tools/i18n_manager.js
(function() {
    'use strict';
    window.GradiantTools = window.GradiantTools || {};

    const translations = {
        es: {
            TITLE: "Generador de Gradientes CSS v84",
            PREVIEW: "MUESTRA",
            HELP_TITLE: "Controles del Mouse:",
            DRAG: "Arrastrar: Mover ángulo (Lineal) o posición (Radial/Cónico).",
            CTRL_DRAG: "Ctrl + Arrastrar: Mover tamaño (Radial) o ángulo (Cónico).",
            DOUBLE_CLICK: "Doble Clic (Stop): Eliminar stop de color.",
            TYPE: "Tipo:",
            ANGLE: "Ángulo:",
            SIZE: "Tamaño:",
            POSITION: "Posición:",
            SHAPE: "Forma:",
            IMAGE_SETTINGS: "AJUSTES DE IMAGEN",
            IMAGE_URL: "URL Imagen:",
            IMAGE_UPLOAD_TITLE: "Cargar Imagen Local",
            REPEAT: "Repetición:",
            SIZE_CUSTOM: "Tamaño:",
            SELECTOR: "SELECTOR",
            NATIVE_PICKER_TITLE: "Selector de Color del Sistema",
            ADD_TO_PALETTE_TITLE: "Añadir a Paleta Personalizada",
            PALETTE: "PALETA",
            CUSTOM_PALETTE: "PALETA PERSONALIZADA",
            ROWS_INPUT: "F",
            COLS_INPUT: "C",
            START_PERCENT: "I%",
            END_PERCENT: "F%",
            LAYERS: "CAPAS",
            ADD_LAYER_TITLE: "Añadir Capa",
            DELETE_LAYER_TITLE: "Eliminar Capa",
            DUPLICATE_LAYER_TITLE: "Duplicar Capa",
            MOVE_UP_TITLE: "Mover Capa Arriba",
            MOVE_DOWN_TITLE: "Mover Capa Abajo",
            STOPS: "PARADAS",
            PRESETS: "PREAJUSTES",
            TOGGLE_TRANSPARENCY: "Mostrar/Ocultar patrón de transparencia",
            // Ajustes de imagen
            W: "W:",
            H: "H:",
            X: "X:",
            Y: "Y:",
            COLOR_VALUE_R: "R",
            COLOR_VALUE_G: "G",
            COLOR_VALUE_B: "B",
            COLOR_VALUE_A: "A",
            COLOR_VALUE_HEX: "HEX",
        },
        en: {
            TITLE: "CSS Gradient Generator v84",
            PREVIEW: "PREVIEW",
            HELP_TITLE: "Mouse Controls:",
            DRAG: "Drag: Move angle (Linear) or position (Radial/Conic).",
            CTRL_DRAG: "Ctrl + Drag: Move size (Radial) or angle (Conic).",
            DOUBLE_CLICK: "Double Click (Stop): Remove color stop.",
            TYPE: "Type:",
            ANGLE: "Angle:",
            SIZE: "Size:",
            POSITION: "Position:",
            SHAPE: "Shape:",
            IMAGE_SETTINGS: "IMAGE SETTINGS",
            IMAGE_URL: "Image URL:",
            IMAGE_UPLOAD_TITLE: "Upload Local Image",
            REPEAT: "Repeat:",
            SIZE_CUSTOM: "Size:",
            SELECTOR: "SELECTOR",
            NATIVE_PICKER_TITLE: "System Color Picker",
            ADD_TO_PALETTE_TITLE: "Add to Custom Palette",
            PALETTE: "PALETTE",
            CUSTOM_PALETTE: "CUSTOM PALETTE",
            ROWS_INPUT: "R",
            COLS_INPUT: "C",
            START_PERCENT: "I%",
            END_PERCENT: "F%",
            LAYERS: "LAYERS",
            ADD_LAYER_TITLE: "Add Layer",
            DELETE_LAYER_TITLE: "Delete Layer",
            DUPLICATE_LAYER_TITLE: "Duplicate Layer",
            MOVE_UP_TITLE: "Move Layer Up",
            MOVE_DOWN_TITLE: "Move Layer Down",
            STOPS: "STOPS",
            PRESETS: "PRESETS",
            TOGGLE_TRANSPARENCY: "Show/Hide transparency pattern",
            // Ajustes de imagen
            W: "W:",
            H: "H:",
            X: "X:",
            Y: "Y:",
            COLOR_VALUE_R: "R",
            COLOR_VALUE_G: "G",
            COLOR_VALUE_B: "B",
            COLOR_VALUE_A: "A",
            COLOR_VALUE_HEX: "HEX",
        }
    };

    class I18nManager {
        constructor() {
            this.currentLang = 'es'; 
        }
        
        get(key) {
            return (translations[this.currentLang] && translations[this.currentLang][key]) || key;
        }

        setLanguage(lang) {
            if (translations[lang]) {
                this.currentLang = lang;
                document.dispatchEvent(new CustomEvent('languageChange'));
            } else {
                console.warn(`Language '${lang}' not supported.`);
            }
        }
    }

    window.GradiantTools.I18nManager = new I18nManager();
})();