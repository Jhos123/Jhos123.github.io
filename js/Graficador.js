/* 
================================================================================
ARCHIVO MODIFICADO: js/Graficador.js
CAMBIO: Ahora grafica los 3 factores (precio, demanda, costos)
================================================================================
*/

/**
 * Clase para crear gráficos con los 3 factores de la matriz 3x3
 */
export class Graficador {
    constructor() {
        this.chart = null;
    }

    /**
     * Crea un gráfico comparativo de los 3 factores
     * @param {Object} datosIniciales - {precio, demanda, costos}
     * @param {Object} datosFinales - {precio, demanda, costos}
     * @param {string} periodo - Período de predicción
     * @param {string} nombreProducto - Nombre del producto
     */
    crearGrafico(datosIniciales, datosFinales, periodo, nombreProducto) {
        const canvas = document.getElementById('priceChart');
        const ctx = canvas.getContext('2d');

        // Destruir gráfico anterior si existe
        if (this.chart) {
            this.chart.destroy();
        }

        // Crear nuevo gráfico con los 3 factores
        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Precio (S/)', 'Demanda (unidades)', 'Costos (S/)'],
                datasets: [
                    {
                        label: 'Valores Actuales',
                        data: [
                            datosIniciales.precio,
                            datosIniciales.demanda,
                            datosIniciales.costos
                        ],
                        backgroundColor: 'rgba(0, 217, 255, 0.8)',
                        borderColor: 'rgba(0, 217, 255, 1)',
                        borderWidth: 2
                    },
                    {
                        label: `Valores en ${periodo}`,
                        data: [
                            datosFinales.precio,
                            datosFinales.demanda,
                            datosFinales.costos
                        ],
                        backgroundColor: 'rgba(255, 0, 110, 0.8)',
                        borderColor: 'rgba(255, 0, 110, 1)',
                        borderWidth: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            color: '#ffffff',
                            font: {
                                size: 14,
                                weight: 'bold'
                            },
                            padding: 20
                        }
                    },
                    title: {
                        display: true,
                        text: `Predicción Multi-factorial: ${nombreProducto}`,
                        color: '#00d9ff',
                        font: {
                            size: 18,
                            weight: 'bold'
                        },
                        padding: {
                            top: 10,
                            bottom: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(22, 33, 62, 0.95)',
                        titleColor: '#00d9ff',
                        bodyColor: '#ffffff',
                        borderColor: '#00d9ff',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: true,
                        callbacks: {
                            label: function(context) {
                                const label = context.dataset.label || '';
                                const value = context.parsed.y;
                                
                                // Formatear según el tipo de dato
                                if (context.dataIndex === 0 || context.dataIndex === 2) {
                                    // Precio y Costos
                                    return `${label}: S/ ${value.toFixed(2)}`;
                                } else {
                                    // Demanda
                                    return `${label}: ${value.toFixed(0)} unidades`;
                                }
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: '#ffffff',
                            font: {
                                size: 12
                            },
                            callback: function(value) {
                                return value.toFixed(0);
                            }
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)',
                            borderColor: '#00d9ff'
                        }
                    },
                    x: {
                        ticks: {
                            color: '#ffffff',
                            font: {
                                size: 12,
                                weight: 'bold'
                            }
                        },
                        grid: {
                            display: false,
                            borderColor: '#00d9ff'
                        }
                    }
                },
                animation: {
                    duration: 1000,
                    easing: 'easeInOutQuart'
                }
            }
        });
    }

    /**
     * Destruye el gráfico actual
     */
    destruir() {
        if (this.chart) {
            this.chart.destroy();
            this.chart = null;
        }
    }
}

