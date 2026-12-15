
const ventas = require("./datos.js");

const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad
} = require("./analitica.js");

const unaVenta = [ventas[0]];
const ventasVacias = [];

console.log("Prueba valor venta:");
console.log(valorVenta(ventas[0]));

console.log("Arreglo completo: ");
console.log("Total vendido:", totalVendido(ventas));
console.log("Unidades vendidas:", unidadesVendidas(ventas));
console.log("Venta mayor:", ventaMayor(ventas));
console.log("Ticket promedio:", ticketPromedio(ventas));
console.log("Ventas Medellín:", ventasPorCiudad(ventas, "Medellín"));

console.log("Una sola venta: ");
console.log("Total vendido:", totalVendido(unaVenta));
console.log("Unidades vendidas:", unidadesVendidas(unaVenta));
console.log("Venta mayor:", ventaMayor(unaVenta));
console.log("Ticket promedio:", ticketPromedio(unaVenta));
console.log("Ventas Medellín:", ventasPorCiudad(unaVenta, "Medellín"));

console.log("Arreglo vacío: ");
console.log("Total vendido:", totalVendido(ventasVacias));
console.log("Unidades vendidas:", unidadesVendidas(ventasVacias));
console.log("Venta mayor:", ventaMayor(ventasVacias));
console.log("Ticket promedio:", ticketPromedio(ventasVacias));
console.log("Ventas Medellín:", ventasPorCiudad(ventasVacias, "Medellín"));

console.log("Normalización de ciudades: ");
console.log(ventasPorCiudad(ventas, "  MEDELLÍN  "));

console.log("Venta con cantidad cero:");
console.log("Valor venta:", valorVenta(ventas[7]));
console.log("Ticket promedio:", ticketPromedio([ventas[7]]));
