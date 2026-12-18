const generarVentas = require("./generador.js");

const {
    totalVendidoI,
    ventaMayorI,
    totalPorCiudadI,
    primeraVenta,
    clientesRecurrentes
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
