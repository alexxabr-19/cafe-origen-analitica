# Informe de rendimiento — Café Origen Analítica v0.2

## 1. Introducción

Café Origen Analítica es un motor desarrollado en JavaScript para analizar información de ventas, calcular indicadores, agrupar datos y generar reportes comerciales.

El objetivo de este informe es analizar la complejidad temporal y espacial de sus funciones, identificar riesgos de rendimiento y proponer mejoras para trabajar con grandes volúmenes de información.

## 2. Metodología

Las pruebas se realizaron mediante Node.js, utilizando el generador de ventas desarrollado en el MiniReto 5.

Se utilizaron contadores de operaciones y los métodos console.time y console.timeEnd para medir el rendimiento de las funciones.

Para la clasificación se utilizan las siguientes variables:

- n: cantidad de ventas.
- c: cantidad de ciudades diferentes.
- p: cantidad de productos diferentes.
- r: cantidad de clientes recurrentes.

La complejidad espacial considera la memoria adicional utilizada, incluyendo las estructuras nuevas que devuelve cada función, sin contar el arreglo original recibido.

Los registros se consideran de tamaño fijo.

## 3. Clasificación de las funciones

Las siguientes mediciones corresponden a un conjunto de 10000 ventas.

| Función | Qué hace | Tiempo Big O | Espacio Big O | Justificación | Medición |
|---|---|---|---|---|---|
| valorVenta | Calcula el valor de una venta. | O(1) | O(1) | Realiza una multiplicación y utiliza una variable. | 0.015 ms |
| totalVendido | Calcula el total monetario. | O(n) | O(1) | Recorre las ventas y utiliza un acumulador. | 0.559 ms |
| unidadesVendidas | Suma las unidades vendidas. | O(n) | O(1) | Recorre las ventas y acumula las cantidades. | 0.502 ms |
| ventaMayor | Encuentra la venta de mayor valor. | O(n) | O(1) | Recorre las ventas y conserva una referencia a la mayor. | 1.293 ms |
| ticketPromedio | Calcula el promedio de las ventas válidas. | O(n) | O(1) | Realiza dos recorridos consecutivos y utiliza acumuladores. | 1.713 ms |
| ventasPorCiudad | Calcula el total vendido en una ciudad. | O(n) | O(1) | Normaliza, compara y acumula mediante un ciclo. | 1.100 ms |
| totalVendidoM | Calcula el total mediante métodos de arreglo. | O(n) | O(n) | Utiliza map y reduce, creando un arreglo intermedio. | 0.506 ms |
| unidadesVendidasM | Calcula las unidades mediante métodos. | O(n) | O(n) | Crea un arreglo de cantidades con map y las suma con reduce. | 0.425 ms |
| ventasPorCiudadM | Calcula las ventas de una ciudad mediante métodos. | O(n) | O(n) | Utiliza filter y totalVendidoM, creando arreglos intermedios. | 0.970 ms |
| totalPorCiudad | Agrupa el valor vendido por ciudad. | O(n) | O(c) | Recorre las ventas y crea un objeto con una clave por ciudad. | 2.445 ms |
| unidadesPorProducto | Agrupa las unidades por producto. | O(n) | O(p) | Recorre las ventas y crea un objeto con una clave por producto. | 0.963 ms |
| topProductosPorValor | Obtiene los productos con mayor valor vendido. | O(n + p log p) | O(p) | Agrupa las ventas, convierte los grupos en un arreglo, ordena y selecciona los primeros productos. | 0.887 ms |
| ventasDelDia | Filtra las ventas de una fecha. | O(n) | O(n) | Recorre las ventas mediante filter y crea un arreglo con las coincidencias. | 0.306 ms |
| totalVendidoI | Calcula el total y cuenta operaciones. | O(n) | O(1) | Realiza un recorrido y utiliza un acumulador y un contador. | 10000 operaciones |
| ventaMayorI | Encuentra la venta mayor y cuenta operaciones. | O(n) | O(1) | Recorre las ventas y realiza comparaciones. | 19999 operaciones |
| totalPorCiudadI | Agrupa por ciudad y cuenta operaciones. | O(n) | O(c) | Recorre las ventas y crea un objeto agrupado. | 20000 operaciones |
| primeraVenta | Obtiene la primera venta. | O(1) | O(1) | Accede directamente a la primera posición del arreglo. | 2 operaciones |
| clientesRecurrentes | Identifica clientes con más de una compra. | O(n²) | O(r) | Compara pares de ventas mediante ciclos anidados y almacena los clientes recurrentes. | 590.925 ms |
| totalCiudadCadena | Calcula el total por ciudad mediante métodos encadenados. | O(n) | O(n) | Realiza cuatro recorridos y crea tres arreglos intermedios y copias de los registros. | 1.199 ms |
| totalCiudadUnaPasada | Calcula el total por ciudad mediante un ciclo. | O(n) | O(1) | Normaliza, compara y acumula durante un único recorrido. | 1.000 ms |
| generarVentas | Genera datos de prueba. | O(n) | O(n) | Crea un arreglo con n objetos de venta. | 2.786 ms |

### Consideraciones sobre las agrupaciones

El generador utiliza un catálogo fijo de cuatro ciudades y cinco productos.

Por esta razón, las funciones que agrupan por ciudad o producto utilizan memoria constante O(1) respecto a la cantidad de ventas, mientras estos catálogos permanezcan fijos.

Si los catálogos aumentan proporcionalmente a las ventas, su complejidad espacial puede alcanzar O(n).

La función topProductosPorValor tiene una complejidad temporal O(n + p log p), considerando el comportamiento del ordenamiento utilizado en Node.js. Con un catálogo fijo de productos, se simplifica a O(n).

La función clientesRecurrentes utiliza O(r) de memoria para almacenar los clientes encontrados, lo que puede alcanzar O(n) en el peor caso.

## 4. Evidencia de mediciones

### 4.1. Medición de operaciones

| Cantidad de ventas | totalVendidoI | ventaMayorI | totalPorCiudadI | primeraVenta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 199 | 200 | 2 |
| 1000 | 1000 | 1999 | 2000 | 2 |
| 10000 | 10000 | 19999 | 20000 | 2 |
| 100000 | 100000 | 199999 | 200000 | 2 |

Los resultados confirman que las tres primeras funciones presentan crecimiento lineal O(n), mientras que primeraVenta mantiene un crecimiento constante O(1).

Las fórmulas obtenidas para arreglos no vacíos son:

- totalVendidoI: n.
- ventaMayorI: 2n - 1.
- totalPorCiudadI: 2n.
- primeraVenta: 2.

Los contadores registran las visitas y comparaciones seleccionadas, no todas las instrucciones ejecutadas por JavaScript.

### 4.2. Medición de clientes recurrentes

| Cantidad de ventas | Comparaciones entre clientes | Primera medición (ms) | Segunda medición (ms) | Tercera medición (ms) |
|---:|---:|---:|---:|---:|
| 1000 | 499500 | 7.201 | 9.479 | 5.647 |
| 2000 | 1999000 | 22.400 | 30.690 | 24.002 |
| 4000 | 7998000 | 91.947 | 90.277 | 78.750 |
| 8000 | 31996000 | 498.054 | 501.505 | 543.126 |
| 16000 | 127992000 | 2050 | 1860 | 1533 |
| 100000 | 4999950000 | — | 106606 | — |

La cantidad de comparaciones se calcula mediante la fórmula:

n × (n - 1) / 2

Al duplicar la cantidad de ventas, el número de comparaciones aumenta aproximadamente cuatro veces.

Los tiempos presentan variaciones entre ejecuciones, pero muestran una tendencia de crecimiento cuadrático.

El método includes agrega búsquedas adicionales dentro del arreglo de clientes recurrentes. Estas búsquedas solamente se realizan cuando coinciden los clientes de las ventas comparadas.

Aunque una búsqueda individual puede costar O(r), el costo acumulado de estas búsquedas está limitado por la cantidad y distribución de las compras de cada cliente. Para esta implementación, el peor caso temporal sigue siendo O(n²).

### 4.3. Comparación de las versiones por ciudad

| Característica | totalCiudadCadena | totalCiudadUnaPasada |
|---|---:|---:|
| Recorridos de arreglos | 4 | 1 |
| Arreglos intermedios | 3 | 0 |
| Complejidad temporal | O(n) | O(n) |
| Complejidad espacial | O(n) | O(1) |
| Tiempo con 10000 ventas | 1.199 ms | 1.000 ms |

Los cuatro recorridos de la versión encadenada son consecutivos, no anidados.

En el peor caso, cuando todas las ventas coinciden con la ciudad buscada, se realizan 4n visitas a elementos.

Al eliminar las constantes, O(4n) se simplifica a O(n).

Se realizaron dos pruebas de equivalencia con 10000 ventas generadas aleatoriamente:

| Ejecución | Resultado cadena | Resultado una pasada | Comparación |
|---|---:|---:|---|
| 1 | 489431000 | 489431000 | OK |
| 2 | 490635000 | 490635000 | OK |

Ambas versiones devolvieron exactamente el mismo resultado dentro de cada ejecución.

Se selecciona totalCiudadUnaPasada como la versión preferida debido a su menor consumo de memoria adicional y su facilidad de comprensión.

## 5. Proyección

Se estima el comportamiento de las funciones con 1000000 de ventas utilizando las mediciones realizadas.

Para las funciones lineales se utiliza la siguiente fórmula:

Tiempo estimado = tiempo base × (cantidad nueva / cantidad base)

Para las funciones cuadráticas:

Tiempo estimado = tiempo base × (cantidad nueva / cantidad base)²

Las funciones constantes mantienen aproximadamente el mismo costo por llamada.

Al pasar de 10000 a 1000000 de ventas, la cantidad de registros aumenta 100 veces.

### 5.1. Proyección de tiempos

| Función | Tiempo base con 10000 ventas | Tiempo estimado con 1000000 de ventas |
|---|---:|---:|
| valorVenta | 0.015 ms | 0.015 ms |
| totalVendido | 0.559 ms | 55.9 ms |
| unidadesVendidas | 0.502 ms | 50.2 ms |
| ventaMayor | 1.293 ms | 129.3 ms |
| ticketPromedio | 1.713 ms | 171.3 ms |
| ventasPorCiudad | 1.100 ms | 110 ms |
| totalVendidoM | 0.506 ms | 50.6 ms |
| unidadesVendidasM | 0.425 ms | 42.5 ms |
| ventasPorCiudadM | 0.970 ms | 97 ms |
| totalPorCiudad | 2.445 ms | 244.5 ms |
| unidadesPorProducto | 0.963 ms | 96.3 ms |
| topProductosPorValor | 0.887 ms | 88.7 ms |
| ventasDelDia | 0.306 ms | 30.6 ms |
| clientesRecurrentes | 590.925 ms | 5909.25 segundos |
| totalCiudadCadena | 1.199 ms | 119.9 ms |
| totalCiudadUnaPasada | 1.000 ms | 100 ms |
| generarVentas | 2.786 ms | 278.6 ms |

Estas proyecciones suponen que se mantienen las características de los datos, los catálogos y las condiciones de ejecución.

El tiempo de valorVenta corresponde a una sola llamada, independientemente del tamaño del arreglo.

### 5.2. Proyección de operaciones

| Función | Operaciones con 10000 ventas | Operaciones estimadas con 1000000 de ventas |
|---|---:|---:|
| totalVendidoI | 10000 | 1000000 |
| ventaMayorI | 19999 | 1999999 |
| totalPorCiudadI | 20000 | 2000000 |
| primeraVenta | 2 | 2 |

Estas funciones se evaluaron mediante contadores. No se asignan tiempos de ejecución porque no fueron medidos individualmente con un temporizador.

### 5.3. Proyección de clientes recurrentes

En el MiniReto 6 se realizó una prueba adicional con 100000 ventas.

- Tiempo estimado inicial: 80.08 segundos.
- Tiempo real: 106.606 segundos.
- Diferencia aproximada: 26.53 segundos.

Utilizando esta medición como referencia:

106.606 × (1000000 / 100000)² = 10660.6 segundos.

Tiempo estimado: 2 horas, 57 minutos y 40.6 segundos.

La proyección realizada con 10000 ventas produce un resultado diferente, de aproximadamente 1 hora y 38 minutos.

Se considera preferible utilizar la medición de 100000 ventas como referencia para el diagnóstico, debido a que corresponde a un volumen más cercano al objetivo.

No se ejecutó la función con un millón de ventas debido al elevado tiempo estimado.

### 5.4. Limitaciones de las estimaciones

Big O describe cómo crece el trabajo de un algoritmo, pero no garantiza un tiempo exacto de ejecución.

Los resultados pueden variar debido al equipo utilizado, la memoria disponible, las optimizaciones de Node.js y la distribución de los datos generados.

Las mediciones individuales de funciones muy rápidas también pueden verse afectadas por la precisión del temporizador.

Por lo tanto, las proyecciones deben interpretarse como aproximaciones y no como tiempos garantizados.

## 6. Riesgos

Las funciones se clasifican de mayor a menor riesgo considerando primero su crecimiento temporal y después su consumo de memoria adicional.

| Prioridad | Funciones | Justificación |
|---|---|---|
| 1 - Muy alto | clientesRecurrentes | Presenta crecimiento cuadrático y realiza comparaciones repetitivas. |
| 2 - Alto | totalCiudadCadena, ventasPorCiudadM, totalVendidoM, unidadesVendidasM, ventasDelDia, generarVentas | Utilizan memoria proporcional a la cantidad de ventas. |
| 3 - Medio | topProductosPorValor, totalPorCiudad, totalPorCiudadI, unidadesPorProducto | Su consumo de recursos depende del tamaño de los catálogos. |
| 4 - Bajo | totalVendido, totalVendidoI, unidadesVendidas, ventaMayor, ventaMayorI, ticketPromedio, ventasPorCiudad, totalCiudadUnaPasada | Presentan crecimiento lineal y memoria adicional constante. |
| 5 - Muy bajo | valorVenta, primeraVenta | Presentan tiempo y memoria constantes. |

La función clientesRecurrentes representa el principal riesgo de rendimiento para el crecimiento del negocio.

Las funciones que crean arreglos intermedios también deben considerarse debido a las limitaciones de memoria del servidor del marketplace.

## 7. Plan de optimización

### Función prioritaria: clientesRecurrentes

**Problema identificado**

La función compara cada venta con todas las ventas siguientes para determinar si un cliente realizó más de una compra.

También utiliza includes para comprobar si el cliente ya fue agregado al arreglo de resultados.

Estas operaciones generan trabajo repetitivo cuando aumenta la cantidad de registros.

**Propuesta de mejora**

Utilizar un objeto o diccionario para almacenar la cantidad de compras realizadas por cada cliente.

Durante un recorrido de las ventas, se registraría cada identificador de cliente y se incrementaría su cantidad de compras.

Posteriormente, se identificarían los clientes cuya cantidad de compras sea mayor que uno.

De esta manera, no sería necesario comparar cada venta con todas las demás ni realizar búsquedas repetitivas en el arreglo de clientes recurrentes.

**Complejidad esperada**

| Característica | Implementación actual | Implementación propuesta |
|---|---|---|
| Complejidad temporal | O(n²) | O(n) |
| Complejidad espacial | O(r), hasta O(n) | O(n) en el peor caso |

La propuesta supone un acceso promedio constante a las propiedades del diccionario.

Se utilizaría memoria adicional para almacenar la información de los clientes, pero se reduciría considerablemente el trabajo necesario.

La optimización no se implementa en esta versión, ya que corresponde a la siguiente etapa del proyecto.


## Comparación de rendimiento v0.1 vs. v1.0

Para realizar la comparación se recuperó la versión v0.1 desde el commit `87e3ca6` utilizando `git worktree`.

Se generó un arreglo de ventas para cada tamaño y se utilizaron los mismos datos en ambas versiones. La medición incluye la carga y ejecución de cada reporte, pero no la generación de las ventas.

| Cantidad de ventas | v0.1 | v1.0 |
|---:|---:|---:|
| 10000 | 56.285 ms | 32.906 ms |
| 100000 | 64.712 ms | 161.862 ms |

Los indicadores básicos coincidieron en ambas versiones.

Con 10000 ventas, la v1.0 tardó menos en esta ejecución. Con 100000 ventas, la v1.0 tardó más porque incluye nuevos análisis que no estaban presentes en la v0.1.

Los tiempos pueden variar entre ejecuciones, por lo que esta comparación no demuestra que una versión sea siempre más rápida que la otra.

## Rendimiento del reporte final

| Cantidad de ventas | Tiempo |
|---:|---:|
| 12 | 49.412 ms |
| 10000 | 72.539 ms |
| 100000 | 279.635 ms |

Estos tiempos corresponden a la ejecución independiente del reporte v1.0, sin incluir la generación de ventas.

## Nuevas funciones y complejidades

| Función | Tiempo | Espacio |
|---|---|---|
| clientesRecurrentesSet | O(n) | O(n) |
| comprasPorCliente | O(n) | O(n) |
| clientesRecurrentesMap | O(n) | O(n) |
| comboRegalo | O(n²) | O(1) |
| comboRegaloMap | O(n) | O(n) |
| productoEstrellaPorCiudad | O(n) | O(n) |
| primerClienteUnico | O(n) | O(n) |
| mejorSemanaBruta | O(n × k) | O(1) |
| mejorSemana | O(n) | O(1) |
| parMasCercano | O(n log n) | O(n) |

Las complejidades temporales de Set y Map consideran operaciones de búsqueda e inserción de costo promedio constante.

Las versiones por fuerza bruta se conservan para realizar pruebas y comparaciones, pero no se utilizan en el reporte final.

## Estrategias de optimización

- Set y Map: evitar ciclos anidados para identificar clientes recurrentes.
- Búsqueda de complementos: encontrar combos de regalo con un solo recorrido.
- Conteo de frecuencias: identificar productos estrella y clientes con una sola compra.
- Ventana deslizante: reutilizar las sumas anteriores para encontrar la mejor semana.
- Dos punteros: encontrar la mejor combinación de productos sin superar un presupuesto.

## Conclusión

La versión v1.0 conserva los indicadores básicos e integra nuevos análisis comerciales mediante algoritmos optimizados. El reporte procesa 100000 ventas en menos de un segundo en las mediciones realizadas, sin incluir la generación de datos.
