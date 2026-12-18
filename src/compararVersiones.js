const generarVentas = require("./generador.js");

const tamanos = [10000, 100000];

for (const n of tamanos) {
    const ventas = generarVentas(n);

    console.log("\nCantidad de ventas:", n);

    // Reemplazar temporalmente los datos de ambas versiones
    const rutaV01 = require.resolve("../../cafe-origen-v01/src/datos.js");
    const rutaV10 = require.resolve("./datos.js");

    require(rutaV01);
    require(rutaV10);

    require.cache[rutaV01].exports = ventas;
    require.cache[rutaV10].exports = ventas;

    const reporteV01 = require.resolve("../../cafe-origen-v01/src/reporte.js");
    const reporteV10 = require.resolve("./reporte.js");

    // Permitir que ambos reportes se ejecuten nuevamente
    delete require.cache[reporteV01];
    delete require.cache[reporteV10];

    console.time("Tiempo v0.1");
    require(reporteV01);
    console.timeEnd("Tiempo v0.1");

    console.time("Tiempo v1.0");
    require(reporteV10);
    console.timeEnd("Tiempo v1.0");
}