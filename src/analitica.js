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

// Normalizar texto
function normalizar(texto) {
    return texto.toLowerCase().trim();
}

//total vendido por ciudad 
function totalPorCiudad(ventas) {
    const totales = {};
    for (const venta of ventas) {
        const ciudad = normalizar(venta.ciudad);
        if (totales[ciudad] === undefined) {
            totales[ciudad] = 0;
        }
        totales[ciudad] = totales[ciudad] + valorVenta(venta);
    }
    return totales;
}

//unidades vendidas por producto 
function unidadesPorProducto(ventas) {
    const unidades = {};
    for (const venta of ventas) {
        const producto = venta.producto.trim();
        if (unidades[producto] === undefined) {
            unidades[producto] = 0;
        }
        unidades[producto] = unidades[producto] + venta.cantidad;
    }
    return unidades;
}

// productos que más dinero generaron
function topProductos(ventas, cuantos) {
    const totales = {};
    for (const venta of ventas) {
        const producto = venta.producto.trim();
        if (totales[producto] === undefined) {
            totales[producto] = 0;
        }
        totales[producto] = totales[producto] + valorVenta(venta);
    }

    const lista = Object.entries(totales);    
    lista.sort((a, b) => b[1] - a[1]);         
    return lista.slice(0, cuantos);              
}
module.exports = {
    valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio,
    normalizar, totalPorCiudad, unidadesPorProducto, topProductos
};