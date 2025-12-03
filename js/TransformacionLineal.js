/* 
================================================================================
ARCHIVO MODIFICADO: js/TransformacionLineal.js
CAMBIO: Ahora trabaja con matrices 3x3 en lugar de 1x1
================================================================================
*/

/**
 * Clase que representa una transformación lineal para predicción de precios
 * Ahora usando matrices 3x3 para modelar tres factores simultáneos
 */
export class TransformacionLineal {
    /**
     * @param {number} variacionPrecio - Variación del precio base
     * @param {number} variacionDemanda - Variación por demanda
     * @param {number} variacionCostos - Variación por costos
     */
    constructor(variacionPrecio, variacionDemanda, variacionCostos) {
        this.variacionPrecio = variacionPrecio;
        this.variacionDemanda = variacionDemanda;
        this.variacionCostos = variacionCostos;
        this.matriz = this._crearMatriz();
    }

    /**
     * Crea la matriz de transformación 3x3
     * @returns {Array<Array<number>>} Matriz 3x3
     */
    _crearMatriz() {
        const factorPrecio = 1 + (this.variacionPrecio / 100);
        const factorDemanda = 1 + (this.variacionDemanda / 100);
        const factorCostos = 1 + (this.variacionCostos / 100);
        
        // Matriz diagonal con los factores de transformación
        return [
            [factorPrecio, 0, 0],
            [0, factorDemanda, 0],
            [0, 0, factorCostos]
        ];
    }

    /**
     * Multiplica dos matrices 3x3
     * @param {Array<Array<number>>} A - Primera matriz
     * @param {Array<Array<number>>} B - Segunda matriz
     * @returns {Array<Array<number>>} Resultado de A × B
     */
    _multiplicarMatrices(A, B) {
        const resultado = [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0]
        ];
        
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                for (let k = 0; k < 3; k++) {
                    resultado[i][j] += A[i][k] * B[k][j];
                }
            }
        }
        
        return resultado;
    }

    /**
     * Eleva la matriz a la potencia n: A^n
     * @param {number} n - Exponente (número de períodos)
     * @returns {Array<Array<number>>} Matriz elevada a la potencia n
     */
    elevarPotencia(n) {
        if (n === 0) {
            // Matriz identidad
            return [
                [1, 0, 0],
                [0, 1, 0],
                [0, 0, 1]
            ];
        }
        
        if (n === 1) {
            return this.matriz;
        }
        
        // Multiplicación sucesiva para calcular A^n
        let resultado = this.matriz;
        for (let i = 1; i < n; i++) {
            resultado = this._multiplicarMatrices(resultado, this.matriz);
        }
        
        return resultado;
    }

    /**
     * Multiplica una matriz 3x3 por un vector de precios [precio, demanda, costos]
     * @param {Array<Array<number>>} matriz - Matriz 3x3
     * @param {Array<number>} vector - Vector de 3 elementos
     * @returns {Array<number>} Vector resultado
     */
    _multiplicarMatrizPorVector(matriz, vector) {
        return [
            matriz[0][0] * vector[0] + matriz[0][1] * vector[1] + matriz[0][2] * vector[2],
            matriz[1][0] * vector[0] + matriz[1][1] * vector[1] + matriz[1][2] * vector[2],
            matriz[2][0] * vector[0] + matriz[2][1] * vector[1] + matriz[2][2] * vector[2]
        ];
    }

    /**
     * Aplica la transformación lineal
     * @param {number} precio - Precio actual
     * @param {number} demanda - Factor de demanda actual
     * @param {number} costos - Factor de costos actual
     * @param {number} n - Número de períodos
     * @returns {Object} {matrizPotencia, precioFuturo, demandaFutura, costosFuturos}
     */
    aplicar(precio, demanda, costos, n) {
        const matrizPotencia = this.elevarPotencia(n);
        const vectorInicial = [precio, demanda, costos];
        const vectorFinal = this._multiplicarMatrizPorVector(matrizPotencia, vectorInicial);
        
        return {
            matrizPotencia: matrizPotencia,
            precioFuturo: vectorFinal[0],
            demandaFutura: vectorFinal[1],
            costosFuturos: vectorFinal[2]
        };
    }

    /**
     * Convierte la matriz a string para visualización
     * @param {Array<Array<number>>} matriz - Matriz 3x3
     * @returns {string} Representación en string
     */
    matrizToString(matriz) {
        return matriz.map(fila => 
            '[' + fila.map(val => val.toFixed(4)).join(', ') + ']'
        ).join('\n');
    }

    /**
     * Obtiene información sobre la matriz de transformación
     * @returns {Object} Información de la matriz
     */
    obtenerInfoMatriz() {
        return {
            variacionPrecio: this.variacionPrecio,
            variacionDemanda: this.variacionDemanda,
            variacionCostos: this.variacionCostos,
            matriz: this.matriz,
            matrizString: this.matrizToString(this.matriz)
        };
    }
}

