
/* 
================================================================================
ARCHIVO MODIFICADO: js/InterfazUI.js
CAMBIO: Maneja los 6 campos de entrada y muestra matriz 3x3
================================================================================
*/

import { Producto } from './Producto.js';
import { Validador } from './Validador.js';
import { Graficador } from './Graficador.js';

/**
 * Clase principal para manejar la interfaz de usuario con matriz 3x3
 */
export class InterfazUI {
    constructor() {
        this.graficador = new Graficador();
        this.inicializar();
    }

    /**
     * Inicializa todos los event listeners
     */
    inicializar() {
        // Botón de predicción
        document.getElementById('predictBtn').addEventListener('click', () => {
            this.realizarPrediccion();
        });

        // Botón de limpiar
        document.getElementById('clearBtn').addEventListener('click', () => {
            this.limpiarCampos();
        });

        // Botón de documentación
        document.getElementById('docBtn').addEventListener('click', () => {
            this.mostrarDocumentacion();
        });

        // Cerrar modal
        document.getElementById('closeModal').addEventListener('click', () => {
            this.cerrarModal();
        });

        // Cerrar modal al hacer clic fuera
        document.getElementById('docModal').addEventListener('click', (e) => {
            if (e.target.id === 'docModal') {
                this.cerrarModal();
            }
        });

        // Enter en el formulario
        document.getElementById('predictionForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.realizarPrediccion();
        });
    }

    /**
     * Obtiene los datos del formulario (ahora 6 campos + tipo + período)
     * @returns {Object} Datos del formulario
     */
    obtenerDatosFormulario() {
        return {
            nombre: document.getElementById('productName').value,
            precio: document.getElementById('currentPrice').value,
            demanda: document.getElementById('currentDemand').value,
            costos: document.getElementById('currentCosts').value,
            variacionPrecio: document.getElementById('variationPrice').value,
            variacionDemanda: document.getElementById('variationDemand').value,
            variacionCostos: document.getElementById('variationCosts').value,
            tipoVariacion: document.querySelector('input[name="variationType"]:checked').value,
            periodo: document.getElementById('predictionPeriod').value
        };
    }

    /**
     * Realiza la predicción de precios con matriz 3x3
     */
    realizarPrediccion() {
        try {
            // Obtener datos del formulario
            const datos = this.obtenerDatosFormulario();

            // Validar datos
            const datosValidados = Validador.validarTodos(
                datos.nombre,
                datos.precio,
                datos.demanda,
                datos.costos,
                datos.variacionPrecio,
                datos.variacionDemanda,
                datos.variacionCostos
            );

            // Crear producto y realizar predicción
            const producto = new Producto(
                datosValidados.nombre,
                datosValidados.precio,
                datosValidados.demanda,
                datosValidados.costos,
                datosValidados.variacionPrecio,
                datosValidados.variacionDemanda,
                datosValidados.variacionCostos,
                datos.tipoVariacion
            );

            const resultado = producto.predecirPrecio(datos.periodo);

            // Mostrar matrices
            this.mostrarMatrices(resultado);

            // Mostrar resultados en tabla
            this.mostrarResultados(producto, resultado);

            // Crear gráfico
            this.graficador.crearGrafico(
                {
                    precio: resultado.precioActual,
                    demanda: resultado.demandaActual,
                    costos: resultado.costosActuales
                },
                {
                    precio: resultado.precioFuturo,
                    demanda: resultado.demandaFutura,
                    costos: resultado.costosFuturos
                },
                datos.periodo,
                datosValidados.nombre
            );

            // Mostrar mensaje de éxito
            this.mostrarMensajeExito(resultado);

            // Scroll suave a resultados
            document.getElementById('resultsSection').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });

        } catch (error) {
            this.mostrarError(error.message);
        }
    }

    /**
     * Muestra las matrices A y A^n en formato visual
     * @param {Object} resultado - Resultado de la predicción
     */
    mostrarMatrices(resultado) {
        // Función helper para formatear matriz
        const formatearMatriz = (matriz) => {
            return matriz.map(fila => 
                '[' + fila.map(val => val.toFixed(6).padStart(10)).join(', ') + ']'
            ).join('\n');
        };

        // Mostrar Matriz A
        const matrizAElement = document.getElementById('matrixA');
        matrizAElement.textContent = formatearMatriz(resultado.matriz);

        // Mostrar Matriz A^n
        const matrizAnElement = document.getElementById('matrixAn');
        matrizAnElement.textContent = `A^${resultado.n} =\n` + formatearMatriz(resultado.matrizPotencia);
    }

    /**
     * Muestra los resultados en la tabla
     * @param {Producto} producto - Instancia del producto
     * @param {Object} resultado - Resultado de la predicción
     */
    mostrarResultados(producto, resultado) {
        // Mostrar sección de resultados
        document.getElementById('resultsSection').style.display = 'block';

        // Obtener datos formateados
        const datosTabla = producto.obtenerDatosTabla(resultado);

        // Limpiar tabla
        const tbody = document.getElementById('resultsTableBody');
        tbody.innerHTML = '';

        // Crear fila
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td><strong>${datosTabla.nombre}</strong></td>
            <td>${datosTabla.precioActual}</td>
            <td>${datosTabla.demandaActual}</td>
            <td>${datosTabla.costosActuales}</td>
            <td><small>${datosTabla.variaciones}</small></td>
            <td>${datosTabla.tipo}</td>
            <td>${datosTabla.periodo}</td>
            <td><strong>${datosTabla.precioFuturo}</strong></td>
            <td><strong>${datosTabla.demandaFutura}</strong></td>
            <td><strong>${datosTabla.costosFuturos}</strong></td>
        `;

        tbody.appendChild(fila);

        // Animación de entrada
        fila.style.animation = 'fadeIn 0.5s ease';
    }

    /**
     * Muestra un mensaje de éxito con los 3 factores
     * @param {Object} resultado - Resultado de la predicción
     */
    mostrarMensajeExito(resultado) {
        const iconoPrecio = resultado.cambioPorcentualPrecio > 0 ? '📈' : '📉';
        const iconoDemanda = resultado.cambioPorcentualDemanda > 0 ? '📈' : '📉';
        const iconoCostos = resultado.cambioPorcentualCostos > 0 ? '📈' : '📉';

        const mensaje = `
            ✅ <strong>Predicción Completada (Matriz 3×3)</strong><br><br>
            <strong>${resultado.nombre}</strong><br><br>
            ${iconoPrecio} <strong>Precio:</strong><br>
            Actual: S/ ${resultado.precioActual.toFixed(2)}<br>
            Futuro: S/ ${resultado.precioFuturo.toFixed(2)}<br>
            Cambio: <span style="color: ${resultado.cambioPorcentualPrecio > 0 ? '#7bf1a8' : '#ff006e'}">${resultado.cambioPorcentualPrecio > 0 ? '+' : ''}${resultado.cambioPorcentualPrecio.toFixed(2)}%</span><br><br>
            
            ${iconoDemanda} <strong>Demanda:</strong><br>
            Actual: ${resultado.demandaActual.toFixed(0)} unidades<br>
            Futura: ${resultado.demandaFutura.toFixed(0)} unidades<br>
            Cambio: <span style="color: ${resultado.cambioPorcentualDemanda > 0 ? '#7bf1a8' : '#ff006e'}">${resultado.cambioPorcentualDemanda > 0 ? '+' : ''}${resultado.cambioPorcentualDemanda.toFixed(2)}%</span><br><br>
            
            ${iconoCostos} <strong>Costos:</strong><br>
            Actuales: S/ ${resultado.costosActuales.toFixed(2)}<br>
            Futuros: S/ ${resultado.costosFuturos.toFixed(2)}<br>
            Cambio: <span style="color: ${resultado.cambioPorcentualCostos > 0 ? '#ff006e' : '#7bf1a8'}">${resultado.cambioPorcentualCostos > 0 ? '+' : ''}${resultado.cambioPorcentualCostos.toFixed(2)}%</span>
        `;

        this.mostrarNotificacion(mensaje, 'success');
    }

    /**
     * Muestra un error
     * @param {string} mensaje - Mensaje de error
     */
    mostrarError(mensaje) {
        this.mostrarNotificacion(`❌ <strong>Error:</strong><br>${mensaje}`, 'error');
    }

    /**
     * Muestra una notificación temporal
     * @param {string} mensaje - Mensaje a mostrar
     * @param {string} tipo - Tipo de notificación (success, error)
     */
    mostrarNotificacion(mensaje, tipo) {
        // Crear elemento de notificación
        const notif = document.createElement('div');
        notif.className = `notification notification-${tipo}`;
        notif.innerHTML = mensaje;
        notif.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${tipo === 'success' ? '#16213e' : '#1a1a2e'};
            color: white;
            padding: 1.5rem 2rem;
            border-radius: 12px;
            border-left: 4px solid ${tipo === 'success' ? '#7bf1a8' : '#ff006e'};
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            max-width: 400px;
            max-height: 80vh;
            overflow-y: auto;
        `;

        document.body.appendChild(notif);

        // Eliminar después de 8 segundos (más tiempo por más información)
        setTimeout(() => {
            notif.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => notif.remove(), 300);
        }, 8000);
    }

    /**
     * Limpia todos los campos del formulario
     */
    limpiarCampos() {
        document.getElementById('predictionForm').reset();
        document.getElementById('variationPrice').value = '2.0';
        document.getElementById('variationDemand').value = '1.5';
        document.getElementById('variationCostos').value = '1.0';
        document.getElementById('resultsSection').style.display = 'none';
        this.graficador.destruir();
        
        this.mostrarNotificacion('🗑️ Campos limpiados correctamente', 'success');
    }

    /**
     * Muestra el modal de documentación
     */
    mostrarDocumentacion() {
        document.getElementById('docModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    /**
     * Cierra el modal de documentación
     */
    cerrarModal() {
        document.getElementById('docModal').classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Agregar estilos para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);