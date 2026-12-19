//cantidad × precio
function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

acumulador, total vendido
function totalVendido(ventas) {
    let total = 0;
    for (const venta of ventas) {
        total = total + valorVenta(venta);
    }
    return total;
}

//acumulador, son las unidades vendidas
function unidadesVendidas(ventas) {
    let unidades = 0;
    for (const venta of ventas) {
        unidades = unidades + venta.cantidad;
    }
    return unidades;
}

// venta mas grande
function ventaMayor(ventas) {
    let mayor = null;
    for (const venta of ventas) {
        if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }
    return mayor;
}

// Ticket promedio 
function ticketPromedio(ventas) {
    let validas = 0;
    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            validas = validas + 1;
        }
    }
    if (validas === 0) {
        return 0;
    }
    return totalVendido(ventas) / validas;
}

module.exports = { valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio };