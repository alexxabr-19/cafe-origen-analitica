const generarVentas = require("./generador.js");
const ventas = require("./datos.js");
const catalogo = require("./catalogo.js");

const {
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    ventasPorCiudad,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap,
    comprasPorCliente,
    comboRegalo,
    comboRegaloMap,
    productoEstrellaPorCiudad,
    primerClienteUnico
} = require("./analitica.js");

const ventasOriginales = JSON.stringify(ventas);

// Comparar resultados de ciclos y métodos

if (totalVendido(ventas) === totalVendidoM(ventas)) {
    console.log("Total vendido: OK");
} else {
    console.log("Total vendido: DIFERENTE");
}

if (unidadesVendidas(ventas) === unidadesVendidasM(ventas)) {
    console.log("Unidades vendidas: OK");
} else {
    console.log("Unidades vendidas: DIFERENTE");
}

if (ventasPorCiudad(ventas, "Medellín") === ventasPorCiudadM(ventas, "Medellín")) {
    console.log("Ventas por ciudad: OK");
} else {
    console.log("Ventas por ciudad: DIFERENTE");
}

// Agrupaciones y ranking

console.log("Total por ciudad:");
console.table(totalPorCiudad(ventas));

console.log("Unidades por producto:");
console.table(unidadesPorProducto(ventas));

console.log("Top 3 productos por valor:");
console.log(topProductosPorValor(ventas, 3));



if (ventasOriginales === JSON.stringify(ventas)) {
    console.log("Arreglo original intacto: OK");
} else {
    console.log("Arreglo original intacto: DIFERENTE");
}

console.log("Primer ID:", ventas[0].id);

console.log("\nCOMPARACIÓN DE COMPLEJIDAD ESPACIAL");

const ventasGeneradas = generarVentas(10000);

const resultadoCadena = totalCiudadCadena(
    ventasGeneradas, "Medellín"
);

const resultadoUnaPasada = totalCiudadUnaPasada(
    ventasGeneradas, "Medellín"
);

console.log("Cantidad de ventas:", ventasGeneradas.length);
console.log("Resultado cadena:", resultadoCadena);
console.log("Resultado una pasada:", resultadoUnaPasada);

if (resultadoCadena === resultadoUnaPasada) {
    console.log("Comparación: OK");
} else {
    console.log("Comparación: DIFERENTE");
}

console.log("\nCOMPARACIÓN DE CLIENTES RECURRENTES");

function compararRecurrentes(ventas) {
    const original = clientesRecurrentes(ventas).sort();
    const resultadoSet = clientesRecurrentesSet(ventas).sort();
    const resultadoMap = clientesRecurrentesMap(ventas).sort();

    console.log("Cantidad de ventas:", ventas.length);
    console.log("Recurrentes original:", original.length);
    console.log("Recurrentes Set:", resultadoSet.length);
    console.log("Recurrentes Map:", resultadoMap.length);

    if (
        JSON.stringify(original) === JSON.stringify(resultadoSet) &&
        JSON.stringify(original) === JSON.stringify(resultadoMap)
    ) {
        console.log("Comparación: OK");
    } else {
        console.log("Comparación: DIFERENTE");
    }
}

compararRecurrentes(ventas);
compararRecurrentes(generarVentas(5000));

console.log("\nCompras por cliente:");
console.log(comprasPorCliente(ventas));

console.log("\nCasos borde:");

compararRecurrentes([]);
compararRecurrentes([{ cliente: "C01" }]);

compararRecurrentes([
    { cliente: "C01" },
    { cliente: "C01" },
    { cliente: "C01" }
]);

compararRecurrentes([
    { cliente: "C01" },
    { cliente: "C02" },
    { cliente: "C03" }
]);

const clientesUnicos = new Set(
    ventas.map(venta => venta.cliente)
);

console.log("Clientes únicos:", clientesUnicos.size);

console.log("\nCOMBOS REGALO");

const valores = [87000, 61000, 10000];

for (const valor of valores) {
    console.log("\nValor:", valor);
    console.log("Fuerza bruta:", comboRegalo(catalogo, valor));
    console.log("Map:", comboRegaloMap(catalogo, valor));
}

console.log("\nPRODUCTO ESTRELLA POR CIUDAD");
console.log(productoEstrellaPorCiudad(ventas));

console.log("\nPRIMER CLIENTE ÚNICO");
console.log(primerClienteUnico(ventas));

console.log("\nCASOS BORDE");

console.log("Catálogo vacío:", comboRegalo([], 87000));
console.log("Catálogo vacío Map:", comboRegaloMap([], 87000));

console.log("Ventas vacías:", productoEstrellaPorCiudad([]));
console.log("Cliente único vacío:", primerClienteUnico([]));

console.log("Sin clientes únicos:", primerClienteUnico([
    { cliente: "C01" },
    { cliente: "C01" }
]));

console.log("Empate de productos:", productoEstrellaPorCiudad([
    { ciudad: "Medellín", producto: "Café" },
    { ciudad: "Medellín", producto: "Taza" }
]));

console.log("Un solo producto:", comboRegaloMap([
    { producto: "Café", precio: 45000 }
], 90000));