const ventas = require("./datos");
const { totalVendido, unidadesVendidas, ventaMayor, ticketPromedio } = require("./analitica");

console.log("Con las 12 ventas:");
console.log("Total vendido:", totalVendido(ventas));
console.log("Unidades:", unidadesVendidas(ventas));
console.log("Venta mayor: id", ventaMayor(ventas).id);
console.log("Ticket promedio:", ticketPromedio(ventas));

console.log("\nCon el arreglo vacío:");
console.log("Total vendido:", totalVendido([]));
console.log("Venta mayor:", ventaMayor([]));
console.log("Ticket promedio:", ticketPromedio([]));