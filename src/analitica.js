function valorVenta(venta) {
    let precioVenta = venta.cantidad * venta.precio;
    return precioVenta;
}

function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total += valorVenta(venta);
    }

    return total;
}

function totalVendidoM(ventas) {
    const valores = ventas.map(venta => valorVenta(venta));

    const total = valores.reduce((acumulador, valor) => {
        return acumulador + valor;
    }, 0);

    return total;
}

function topProductosPorValor(ventas, k) {
    const porProducto = ventas.reduce((grupos, venta) => {
        const producto = venta.producto;

        if (grupos[producto] === undefined) {
            grupos[producto] = 0;
        }

        grupos[producto] += valorVenta(venta);

        return grupos;
    }, {});

    const productos = Object.entries(porProducto);

    const productosOrdenados = [...productos].sort((a, b) => {
        return b[1] - a[1];
    });

    const topProductos = productosOrdenados.slice(0, k);

    return topProductos.map(producto => producto[0]);
}

function unidadesVendidas(ventas) {
    let unidades = 0;

    for (const venta of ventas) {
        unidades += venta.cantidad;
    }

    return unidades;
}

function unidadesVendidasM(ventas) {
    const cantidades = ventas.map(venta => venta.cantidad);

    const total = cantidades.reduce((acumulador, cantidad) => {
        return acumulador + cantidad;
    }, 0);

    return total;
}

function unidadesPorProducto(ventas) {
    return ventas.reduce((grupos, venta) => {
        const producto = venta.producto;

        if (grupos[producto] === undefined) {
            grupos[producto] = 0;
        }

        grupos[producto] += venta.cantidad;

        return grupos;
    }, {});
}

function ventaMayor(ventas) {
    if (ventas.length === 0) {
        return null;
    }

    let mayor = ventas[0];

    for (const venta of ventas) {
        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }

    return mayor;
}


function ticketPromedio(ventas) {
    let contador = 0;
    let total = totalVendido(ventas);

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            contador++;
        }
    }

    if (contador === 0) {
        return 0;
    }

    return total / contador;
}

function ventasPorCiudad(ventas, ciudad) {
    let total = 0;
    let ciudadBuscada = ciudad.trim().toLowerCase();

    for (const venta of ventas) {
        let ciudadVenta = venta.ciudad.trim().toLowerCase();

        if (ciudadVenta === ciudadBuscada) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function ventasPorCiudadM(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    const ventasFiltradas = ventas.filter(venta => {
        const ciudadVenta = venta.ciudad.trim().toLowerCase();

        return ciudadVenta === ciudadBuscada;
    });

    return totalVendidoM(ventasFiltradas);
}

function totalPorCiudad(ventas) {
    return ventas.reduce((grupos, venta) => {
        const ciudad = venta.ciudad.trim().toLowerCase();

        if (grupos[ciudad] === undefined) {
            grupos[ciudad] = 0;
        }

        grupos[ciudad] += valorVenta(venta);

        return grupos;
    }, {});
}


function ventasDelDia(ventas, fecha) {
    return ventas.filter(venta => {
        return venta.fecha === fecha;
    });
}

function totalVendidoI(ventas, contador) {
    let total = 0;

    for (const venta of ventas) {
        contador.operaciones++;
        total += valorVenta(venta);
    }

    return total;
}

function ventaMayorI(ventas, contador) {
    if (ventas.length === 0) {
        return null;
    }

    let mayor = ventas[0];

    contador.operaciones++;

    for (let i = 1; i < ventas.length; i++) {
        contador.operaciones++;

        contador.operaciones++;

        if (valorVenta(ventas[i]) > valorVenta(mayor)) {
            mayor = ventas[i];
        }
    }

    return mayor;
}


function totalPorCiudadI(ventas, contador) {
    return ventas.reduce((grupos, venta) => {
        contador.operaciones++;

        const ciudad = venta.ciudad.trim().toLowerCase();

        contador.operaciones++;

        if (grupos[ciudad] === undefined) {
            grupos[ciudad] = 0;
        }

        grupos[ciudad] += valorVenta(venta);

        return grupos;
    }, {});
}


function primeraVenta(ventas, contador) {
    contador.operaciones++;

    if (ventas.length === 0) {
        return null;
    }

    contador.operaciones++;

    return ventas[0];
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)) {

                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes;
}

function totalCiudadCadena(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    return ventas
        .map(venta => {
            return {
                ...venta,
                ciudad: venta.ciudad.trim().toLowerCase()
            };
        })
        .filter(venta => {
            return venta.ciudad === ciudadBuscada;
        })
        .map(venta => {
            return valorVenta(venta);
        })
        .reduce((total, valor) => {
            return total + valor;
        }, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    let total = 0;

    for (const venta of ventas) {
        const ciudadVenta = venta.ciudad.trim().toLowerCase();

        if (ciudadVenta === ciudadBuscada) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente);
        } else {
            vistos.add(venta.cliente);
        }
    }

    return [...recurrentes];
}

function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const venta of ventas) {
        const cliente = venta.cliente;

        if (compras.has(cliente)) {
            compras.set(cliente, compras.get(cliente) + 1);
        } else {
            compras.set(cliente, 1);
        }
    }

    return compras;
}

function clientesRecurrentesMap(ventas) {
    const compras = comprasPorCliente(ventas);
    const recurrentes = [];

    for (const [cliente, cantidad] of compras) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}

function comboRegalo(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }

    return null;
}

function comboRegaloMap(catalogo, valor) {
    const vistos = new Map();

    for (const producto of catalogo) {
        const complemento = valor - producto.precio;

        if (vistos.has(complemento)) {
            return [vistos.get(complemento), producto];
        }

        vistos.set(producto.precio, producto);
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const ciudades = new Map();

    for (const venta of ventas) {
        const ciudad = venta.ciudad.trim().toLowerCase();
        const producto = venta.producto;

        if (!ciudades.has(ciudad)) {
            ciudades.set(ciudad, new Map());
        }

        const productos = ciudades.get(ciudad);

        if (productos.has(producto)) {
            productos.set(producto, productos.get(producto) + 1);
        } else {
            productos.set(producto, 1);
        }
    }

    const estrellas = new Map();

    for (const [ciudad, productos] of ciudades) {
        let estrella = null;
        let mayorFrecuencia = 0;

        for (const [producto, frecuencia] of productos) {
            if (frecuencia > mayorFrecuencia) {
                estrella = producto;
                mayorFrecuencia = frecuencia;
            }
        }

        estrellas.set(ciudad, estrella);
    }

    return estrellas;
}

function primerClienteUnico(ventas) {
    const compras = comprasPorCliente(ventas);

    for (const venta of ventas) {
        if (compras.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }

    return null;
}

function mejorSemanaBruta(dias, k) {
    if (k <= 0 || k > dias.length) {
        return null;
    }

    let mayorTotal = -Infinity;
    let inicio = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let total = 0;

        for (let j = i; j < i + k; j++) {
            total += dias[j];
        }

        if (total > mayorTotal) {
            mayorTotal = total;
            inicio = i + 1;
        }
    }

    return { inicio: inicio, total: mayorTotal };
}

function mejorSemana(dias, k) {
    if (k <= 0 || k > dias.length) {
        return null;
    }

    let total = 0;

    for (let i = 0; i < k; i++) {
        total += dias[i];
    }

    let mayorTotal = total;
    let inicio = 1;

    for (let i = k; i < dias.length; i++) {
        total = total + dias[i] - dias[i - k];

        if (total > mayorTotal) {
            mayorTotal = total;
            inicio = i - k + 2;
        }
    }

    return { inicio: inicio, total: mayorTotal };
}

function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort((a, b) => {
        return a.precio - b.precio;
    });

    let izquierda = 0;
    let derecha = ordenados.length - 1;

    let mejorPar = null;
    let mejorSuma = 0;

    while (izquierda < derecha) {
        const suma = ordenados[izquierda].precio +
            ordenados[derecha].precio;

        if (suma > presupuesto) {
            derecha--;
        } else {
            if (mejorPar === null || suma > mejorSuma) {
                mejorSuma = suma;
                mejorPar = [
                    ordenados[izquierda],
                    ordenados[derecha]
                ];
            }

            if (suma === presupuesto) {
                return mejorPar;
            }

            izquierda++;
        }
    }

    return mejorPar;
}

module.exports = {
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
    comprasPorCliente,
    clientesRecurrentesMap,
    comboRegalo,
    comboRegaloMap,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
};