const generarVentas = require("./generador.js");

const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    totalVendidoI,
    ventaMayorI,
    totalPorCiudadI,
    primeraVenta,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    clientesRecurrentesMap,
    mejorSemanaBruta,
    mejorSemana
} = require("./analitica.js");

const tamanos = [100, 1000, 10000, 100000];

const resultados = [];

for (const n of tamanos) {
    const ventas = generarVentas(n);

    const contadorTotal = { operaciones: 0 };
    const contadorMayor = { operaciones: 0 };
    const contadorCiudad = { operaciones: 0 };
    const contadorPrimera = { operaciones: 0 };

    totalVendidoI(ventas, contadorTotal);
    ventaMayorI(ventas, contadorMayor);
    totalPorCiudadI(ventas, contadorCiudad);
    primeraVenta(ventas, contadorPrimera);

    resultados.push({
        n: n,
        totalVendido: contadorTotal.operaciones,
        ventaMayor: contadorMayor.operaciones,
        totalPorCiudad: contadorCiudad.operaciones,
        primeraVenta: contadorPrimera.operaciones
    });
}

console.log("MEDICIÓN DE OPERACIONES");

console.table(resultados);


console.log("\nMEDICIÓN DE TIEMPO - CLIENTES RECURRENTES");

const tamanosRecurrentes = [1000, 2000, 4000, 8000, 16000];

for (const n of tamanosRecurrentes) {
    const ventas = generarVentas(n);

    const etiqueta = `${n} ventas`;

    console.time(etiqueta);

    clientesRecurrentes(ventas);

    console.timeEnd(etiqueta);
}

console.log("\nMEDICIÓN GENERAL - 10000 VENTAS");

const ventasInforme = generarVentas(10000);

console.time("valorVenta");
valorVenta(ventasInforme[0]);
console.timeEnd("valorVenta");

console.time("totalVendido");
totalVendido(ventasInforme);
console.timeEnd("totalVendido");

console.time("unidadesVendidas");
unidadesVendidas(ventasInforme);
console.timeEnd("unidadesVendidas");

console.time("ventaMayor");
ventaMayor(ventasInforme);
console.timeEnd("ventaMayor");

console.time("ticketPromedio");
ticketPromedio(ventasInforme);
console.timeEnd("ticketPromedio");

console.time("ventasPorCiudad");
ventasPorCiudad(ventasInforme, "Medellín");
console.timeEnd("ventasPorCiudad");

console.time("totalVendidoM");
totalVendidoM(ventasInforme);
console.timeEnd("totalVendidoM");

console.time("unidadesVendidasM");
unidadesVendidasM(ventasInforme);
console.timeEnd("unidadesVendidasM");

console.time("ventasPorCiudadM");
ventasPorCiudadM(ventasInforme, "Medellín");
console.timeEnd("ventasPorCiudadM");

console.time("totalPorCiudad");
totalPorCiudad(ventasInforme);
console.timeEnd("totalPorCiudad");

console.time("unidadesPorProducto");
unidadesPorProducto(ventasInforme);
console.timeEnd("unidadesPorProducto");

console.time("topProductosPorValor");
topProductosPorValor(ventasInforme, 3);
console.timeEnd("topProductosPorValor");

console.time("ventasDelDia");
ventasDelDia(ventasInforme, "2026-09-01");
console.timeEnd("ventasDelDia");

console.time("clientesRecurrentes");
clientesRecurrentes(ventasInforme);
console.timeEnd("clientesRecurrentes");

console.time("totalCiudadCadena");
totalCiudadCadena(ventasInforme, "Medellín");
console.timeEnd("totalCiudadCadena");

console.time("totalCiudadUnaPasada");
totalCiudadUnaPasada(ventasInforme, "Medellín");
console.timeEnd("totalCiudadUnaPasada");

console.time("generarVentas");
generarVentas(10000);
console.timeEnd("generarVentas");


console.log("\nCOMPARACIÓN DE RENDIMIENTO");

const tamanosOptimizacion = [1000, 10000, 100000];

for (const n of tamanosOptimizacion) {
    const ventas = generarVentas(n);

    console.log(`\nCantidad de ventas: ${n}`);

    if (n <= 10000) {
        console.time("Original");
        clientesRecurrentes(ventas);
        console.timeEnd("Original");
    } else {
        console.log("Original: no ejecutada");
    }

    console.time("Set");
    clientesRecurrentesSet(ventas);
    console.timeEnd("Set");

    console.time("Map");
    clientesRecurrentesMap(ventas);
    console.timeEnd("Map");
}

console.log("\nRENDIMIENTO DE VENTANA DESLIZANTE");

const diasPrueba = [];

for (let i = 0; i < 100000; i++) {
    diasPrueba.push(Math.floor(Math.random() * 1000) + 1);
}

console.time("Fuerza bruta");
mejorSemanaBruta(diasPrueba, 7);
console.timeEnd("Fuerza bruta");

console.time("Ventana deslizante");
mejorSemana(diasPrueba, 7);
console.timeEnd("Ventana deslizante");