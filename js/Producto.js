/* 
================================================================================
ARCHIVO MODIFICADO: js/Producto.js
CAMBIO: Ahora maneja 3 variaciones y matriz 3x3
================================================================================
*/

import { TransformacionLineal } from './TransformacionLineal.js';
import { CalculadoraPeriodos } from './CalculadoraPeriodos.js';

/**
 * Clase que representa un producto con tres factores de variación
 */
export class Producto {
    /**
     * @param {string} nombre - Nombre del producto
     * @param {number} precioActual - Precio actual
     * @param {number} demandaActual - Factor de demanda actual
     * @param {number} costosActuales - Factor de costos actual
     * @param {number} variacionPrecio - % variación del precio
     * @param {number} variacionDemanda - % variación de la demanda
     * @param {number} variacionCostos - % variación de los costos
     * @param {string} tipoVariacion - Tipo de variación (diaria/semanal/mensual)
     */
    constructor(nombre, precioActual, demandaActual, costosActuales, 
                variacionPrecio, variacionDemanda, variacionCostos, tipoVariacion) {
        this.nombre = nombre;
        this.precioActual = precioActual;
        this.demandaActual = demandaActual;
        this.costosActuales = costosActuales;
        this.variacionPrecio = variacionPrecio;
        this.variacionDemanda = variacionDemanda;
        this.variacionCostos = variacionCostos;
        this.tipoVariacion = tipoVariacion;
        this.transformacion = new TransformacionLineal(
            variacionPrecio, 
            variacionDemanda, 
            variacionCostos
        );
    }

    /**
     * Predice los valores futuros del producto
     * @param {string} periodo - Período de predicción
     * @returns {Object} Diccionario con los resultados
     */
    predecirPrecio(periodo) {
        // Calcular n
        const n = CalculadoraPeriodos.obtenerN(this.tipoVariacion, periodo);
        
        // Aplicar transformación
        const resultado = this.transformacion.aplicar(
            this.precioActual,
            this.demandaActual,
            this.costosActuales,
            n
        );
        
        // Calcular cambios porcentuales
        const cambioPorcentualPrecio = ((resultado.precioFuturo - this.precioActual) / this.precioActual) * 100;
        const cambioPorcentualDemanda = ((resultado.demandaFutura - this.demandaActual) / this.demandaActual) * 100;
        const cambioPorcentualCostos = ((resultado.costosFuturos - this.costosActuales) / this.costosActuales) * 100;
        
        return {
            nombre: this.nombre,
            precioActual: this.precioActual,
            demandaActual: this.demandaActual,
            costosActuales: this.costosActuales,
            variacionPrecio: this.variacionPrecio,
            variacionDemanda: this.variacionDemanda,
            variacionCostos: this.variacionCostos,
            tipoVariacion: this.tipoVariacion,
            periodo: periodo,
            n: n,
            matriz: this.transformacion.matriz,
            matrizPotencia: resultado.matrizPotencia,
            precioFuturo: resultado.precioFuturo,
            demandaFutura: resultado.demandaFutura,
            costosFuturos: resultado.costosFuturos,
            cambioPorcentualPrecio: cambioPorcentualPrecio,
            cambioPorcentualDemanda: cambioPorcentualDemanda,
            cambioPorcentualCostos: cambioPorcentualCostos
        };
    }

    /**
     * Formatea los datos para mostrar en la tabla
     * @param {Object} resultado - Resultado de la predicción
     * @returns {Object} Datos formateados
     */
    obtenerDatosTabla(resultado) {
        return {
            nombre: resultado.nombre,
            precioActual: `S/ ${resultado.precioActual.toFixed(2)}`,
            demandaActual: resultado.demandaActual.toFixed(2),
            costosActuales: `S/ ${resultado.costosActuales.toFixed(2)}`,
            variaciones: `P:${resultado.variacionPrecio > 0 ? '+' : ''}${resultado.variacionPrecio.toFixed(1)}% | D:${resultado.variacionDemanda > 0 ? '+' : ''}${resultado.variacionDemanda.toFixed(1)}% | C:${resultado.variacionCostos > 0 ? '+' : ''}${resultado.variacionCostos.toFixed(1)}%`,
            tipo: resultado.tipoVariacion.charAt(0).toUpperCase() + resultado.tipoVariacion.slice(1),
            periodo: resultado.periodo,
            precioFuturo: `S/ ${resultado.precioFuturo.toFixed(2)}`,
            demandaFutura: resultado.demandaFutura.toFixed(2),
            costosFuturos: `S/ ${resultado.costosFuturos.toFixed(2)}`
        };
    }
}



