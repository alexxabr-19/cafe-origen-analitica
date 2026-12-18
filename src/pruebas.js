
const ventas = require("./datos.js");

const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalPorCiudad,
    ventasDelDia,
    clientesRecurrentes
} = require("./analitica.js");

const unaVenta = [ventas[0]];
const ventasVacias = [];

console.log("Prueba valor venta:");
console.log(valorVenta(ventas[0]));

console.log("\nArreglo completo:");
console.log("Total vendido:", totalVendido(ventas));
console.log("Unidades vendidas:", unidadesVendidas(ventas));
console.log("Venta mayor:", ventaMayor(ventas));
console.log("Ticket promedio:", ticketPromedio(ventas));
console.log("Ventas Medellín:", ventasPorCiudad(ventas, "Medellín"));

console.log("\nUna sola venta:");
console.log("Total vendido:", totalVendido(unaVenta));
console.log("Unidades vendidas:", unidadesVendidas(unaVenta));
console.log("Venta mayor:", ventaMayor(unaVenta));
console.log("Ticket promedio:", ticketPromedio(unaVenta));
console.log("Ventas Medellín:", ventasPorCiudad(unaVenta, "Medellín"));

console.log("\nArreglo vacío:");
console.log("Total vendido:", totalVendido(ventasVacias));
console.log("Unidades vendidas:", unidadesVendidas(ventasVacias));
console.log("Venta mayor:", ventaMayor(ventasVacias));
console.log("Ticket promedio:", ticketPromedio(ventasVacias));
console.log("Ventas Medellín:", ventasPorCiudad(ventasVacias, "Medellín"));

console.log("\nNormalización de ciudades:");
console.log(ventasPorCiudad(ventas, "  MEDELLÍN  "));

console.log("\nVenta con cantidad cero:");
console.log("Valor venta:", valorVenta(ventas[7]));
console.log("Ticket promedio:", ticketPromedio([ventas[7]]));

// Día 1 - parte 4

console.log("\nError 1: ciudades duplicadas");

const ventasPrueba = [
    { ciudad: "Bogotá", cantidad: 1, precio: 26000 },
    { ciudad: "Bogotá ", cantidad: 2, precio: 26000 }
];

console.log("Ciudades originales:");

for (const venta of ventasPrueba) {
    console.log(JSON.stringify(venta.ciudad));
}

console.log("Ciudades agrupadas:");
console.table(totalPorCiudad(ventasPrueba));

console.log("\nError 2: ticket promedio NaN");

const diaSinVentas = ventasDelDia(ventas, "2026-09-10");

console.log("Cantidad de ventas:", diaSinVentas.length);
console.log("Resultado sin validación:", totalVendido(diaSinVentas) / diaSinVentas.length);
console.log("Resultado corregido:", ticketPromedio(diaSinVentas));

console.log("\nClientes recurrentes:");
console.log(clientesRecurrentes(ventas));