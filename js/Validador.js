/* 
================================================================================
ARCHIVO MODIFICADO: js/Validador.js
CAMBIO: Ahora valida 6 campos en lugar de 3
================================================================================
*/

/**
 * Clase para validar los datos ingresados por el usuario
 */
export class Validador {
    /**
     * Valida que el nombre no esté vacío
     */
    static validarNombre(nombre) {
        if (!nombre || nombre.trim() === "") {
            throw new Error("El nombre del producto no puede estar vacío");
        }
        return true;
    }

    /**
     * Valida que un valor sea un número positivo
     */
    static validarNumeroPositivo(valor, nombreCampo) {
        const numeroFloat = parseFloat(valor);
        
        if (isNaN(numeroFloat)) {
            throw new Error(`${nombreCampo} debe ser un número válido`);
        }
        
        if (numeroFloat <= 0) {
            throw new Error(`${nombreCampo} debe ser mayor a 0`);
        }
        
        return numeroFloat;
    }

    /**
     * Valida que un valor sea un número (puede ser negativo)
     */
    static validarNumero(valor, nombreCampo) {
        const numeroFloat = parseFloat(valor);
        
        if (isNaN(numeroFloat)) {
            throw new Error(`${nombreCampo} debe ser un número válido`);
        }
        
        return numeroFloat;
    }

    /**
     * Valida todos los datos de entrada para matriz 3x3
     */
    static validarTodos(nombre, precio, demanda, costos, varPrecio, varDemanda, varCostos) {
        this.validarNombre(nombre);
        const precioVal = this.validarNumeroPositivo(precio, "El precio");
        const demandaVal = this.validarNumeroPositivo(demanda, "La demanda");
        const costosVal = this.validarNumeroPositivo(costos, "Los costos");
        const varPrecioVal = this.validarNumero(varPrecio, "La variación del precio");
        const varDemandaVal = this.validarNumero(varDemanda, "La variación de la demanda");
        const varCostosVal = this.validarNumero(varCostos, "La variación de los costos");
        
        return {
            nombre: nombre.trim(),
            precio: precioVal,
            demanda: demandaVal,
            costos: costosVal,
            variacionPrecio: varPrecioVal,
            variacionDemanda: varDemandaVal,
            variacionCostos: varCostosVal
        };
    }
}

