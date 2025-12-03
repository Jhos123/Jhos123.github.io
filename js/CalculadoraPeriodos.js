/* 
================================================================================
ARCHIVO 6: js/CalculadoraPeriodos.js
INSTRUCCIÓN: Crear archivo "CalculadoraPeriodos.js" dentro de la carpeta "js"
================================================================================
*/

/**
 * Clase para calcular el número de períodos según el tipo de variación
 */
export class CalculadoraPeriodos {
    // Tabla de conversiones entre tipos de variación y períodos
    static CONVERSIONES = {
        "diaria": {
            "1 día": 1,
            "1 semana": 7,
            "1 mes": 30,
            "3 meses": 90,
            "6 meses": 180,
            "1 año": 365
        },
        "semanal": {
            "1 día": 0.14,
            "1 semana": 1,
            "1 mes": 4,
            "3 meses": 12,
            "6 meses": 26,
            "1 año": 52
        },
        "mensual": {
            "1 día": 0.033,
            "1 semana": 0.25,
            "1 mes": 1,
            "3 meses": 3,
            "6 meses": 6,
            "1 año": 12
        }
    };

    /**
     * Calcula el número de períodos (n) para la transformación
     * @param {string} tipoVariacion - Tipo de variación (diaria/semanal/mensual)
     * @param {string} periodo - Período de predicción
     * @returns {number} Número de períodos
     */
    static obtenerN(tipoVariacion, periodo) {
        return this.CONVERSIONES[tipoVariacion][periodo];
    }

    /**
     * Obtiene la lista de períodos disponibles
     * @returns {Array<string>} Lista de períodos
     */
    static obtenerPeriodosDisponibles() {
        return ["1 día", "1 semana", "1 mes", "3 meses", "6 meses", "1 año"];
    }
}
