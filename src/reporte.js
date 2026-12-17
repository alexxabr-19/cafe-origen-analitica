
const ventas = require("./datos.js");

const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia
} = require("./analitica.js");

function formatoPesos(valor) {
    return `$${valor.toLocaleString("es-CO", {
        maximumFractionDigits: 2
    })}`;
}

console.log("      CAFÉ ORIGEN ANALÍTICA v0.1");

console.log("\n1. RESUMEN GENERAL");

console.log(`Total vendido: ${formatoPesos(totalVendido(ventas))}`);
console.log(`Unidades vendidas: ${unidadesVendidas(ventas)}`);
console.log(`Ticket promedio: ${formatoPesos(ticketPromedio(ventas))}`);

const mayor = ventaMayor(ventas);

if (mayor !== null) {
    console.log(`Venta mayor: ${mayor.producto}`);
    console.log(`Valor: ${formatoPesos(valorVenta(mayor))}`);
} else {
    console.log("No hay ventas");
}

console.log("\n2. VENTAS POR CIUDAD");

const ciudades = totalPorCiudad(ventas);

for (const ciudad in ciudades) {
    console.log(`${ciudad}: ${formatoPesos(ciudades[ciudad])}`);
}

console.log("\n3. UNIDADES POR PRODUCTO");

console.table(unidadesPorProducto(ventas));

console.log("\n4. TOP 3 PRODUCTOS POR VALOR");

const top = topProductosPorValor(ventas, 3);

for (let i = 0; i < top.length; i++) {
    console.log(`${i + 1}. ${top[i]}`);
}

console.log("\n5. RESUMEN POR FECHA");

function mostrarResumenDia(fecha) {
    const ventasDia = ventasDelDia(ventas, fecha);

    console.log(`\nFecha: ${fecha}`);
    console.log(`Registros: ${ventasDia.length}`);
    console.log(`Total vendido: ${formatoPesos(totalVendido(ventasDia))}`);
    console.log(`Unidades: ${unidadesVendidas(ventasDia)}`);
    console.log(`Ticket promedio: ${formatoPesos(ticketPromedio(ventasDia))}`);
}

mostrarResumenDia("2026-09-01");
mostrarResumenDia("2026-09-10");

console.log("          FIN DEL REPORTE");

