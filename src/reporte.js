const ventasOriginales = require("./datos.js");
const generarVentas = require("./generador.js");
const catalogo = require("./catalogo.js");
const ventasDiarias = require("./ventasDiarias.js");

const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentesMap,
    productoEstrellaPorCiudad,
    comboRegaloMap,
    primerClienteUnico,
    mejorSemana,
    parMasCercano
} = require("./analitica.js");

function formatoMoneda(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

let ventas = ventasOriginales;

if (process.argv[2] !== undefined) {
    const cantidad = Number(process.argv[2]);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        console.log("Ingresa una cantidad de ventas válida.");
        process.exit(1);
    }

    ventas = generarVentas(cantidad);
}

console.time("Tiempo total del reporte");

console.log("\nCAFÉ ORIGEN ANALÍTICA v1.0");
console.log("Cantidad de ventas:", ventas.length);

console.log("\nRESUMEN GENERAL");

console.log("Total vendido:", formatoMoneda(totalVendido(ventas)));
console.log("Unidades vendidas:", unidadesVendidas(ventas));
console.log("Ticket promedio:", formatoMoneda(ticketPromedio(ventas)));

const mayor = ventaMayor(ventas);

if (mayor !== null) {
    console.log("Venta mayor:", mayor.producto);
    console.log("Valor:", formatoMoneda(mayor.precio * mayor.cantidad));
}

console.log("\nVENTAS POR CIUDAD");

const ciudades = totalPorCiudad(ventas);

for (const ciudad in ciudades) {
    console.log(ciudad + ":", formatoMoneda(ciudades[ciudad]));
}

console.log("\nUNIDADES POR PRODUCTO");

const productos = unidadesPorProducto(ventas);

for (const producto in productos) {
    console.log(producto + ":", productos[producto]);
}

console.log("\nTOP 3 PRODUCTOS POR VALOR");

const top = topProductosPorValor(ventas, 3);

for (let i = 0; i < top.length; i++) {
    console.log((i + 1) + ".", top[i]);
}

console.log("\nRESUMEN DEL DÍA");

const fecha = "2026-09-01";
const ventasFecha = ventasDelDia(ventas, fecha);

console.log("Fecha:", fecha);
console.log("Registros:", ventasFecha.length);
console.log("Total:", formatoMoneda(totalVendido(ventasFecha)));
console.log("Unidades:", unidadesVendidas(ventasFecha));
console.log("Ticket promedio:", formatoMoneda(ticketPromedio(ventasFecha)));

console.log("\nCLIENTES RECURRENTES");

const recurrentes = clientesRecurrentesMap(ventas);

console.log("Cantidad:", recurrentes.length);
console.log("Primeros 10 clientes:", recurrentes.slice(0, 10));

console.log("\nPRODUCTO ESTRELLA POR CIUDAD");

const estrellas = productoEstrellaPorCiudad(ventas);

for (const [ciudad, producto] of estrellas) {
    console.log(ciudad + ":", producto);
}

console.log("\nCOMBO DE REGALO SUGERIDO");

const combo = comboRegaloMap(catalogo, 87000);

if (combo !== null) {
    for (const producto of combo) {
        console.log(producto.producto, formatoMoneda(producto.precio));
    }

    console.log("Total:", formatoMoneda(combo[0].precio + combo[1].precio));
} else {
    console.log("No existe una combinación exacta.");
}

console.log("\nCLIENTE PARA CUPÓN");

const cliente = primerClienteUnico(ventas);

if (cliente !== null) {
    console.log("Cliente seleccionado:", cliente);
} else {
    console.log("No hay clientes con una sola compra.");
}

console.log("\nMEJOR SEMANA DE SEPTIEMBRE");

const semana = mejorSemana(ventasDiarias, 7);

if (semana !== null) {
    console.log("Día de inicio:", semana.inicio);
    console.log("Día de finalización:", semana.inicio + 6);
    console.log("Total:", formatoMoneda(semana.total * 1000));
}

console.log("\nPRODUCTOS POR PRESUPUESTO");

const presupuesto = 100000;
const par = parMasCercano(catalogo, presupuesto);

console.log("Presupuesto:", formatoMoneda(presupuesto));

if (par !== null) {
    for (const producto of par) {
        console.log(producto.producto, formatoMoneda(producto.precio));
    }

    console.log("Total:", formatoMoneda(par[0].precio + par[1].precio));
} else {
    console.log("No existe una combinación válida.");
}

console.log("\nRENDIMIENTO");

console.timeEnd("Tiempo total del reporte");