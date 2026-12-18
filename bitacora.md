# Bitácora — Café Origen Analítica

## MiniReto Día 1 - Parte 1

### Diccionario de datos

| Propiedad | Tipo de dato | Significado |
|---|---|---|
| id | Number | Identificador único de cada venta. |
| fecha | String | Fecha de la venta en formato AAAA-MM-DD. |
| cliente | String | Código identificador del cliente. |
| producto | String | Nombre del producto vendido. |
| ciudad | String | Ciudad donde se realizó la venta. |
| cantidad | Number | Cantidad de unidades vendidas. |
| precio | Number | Precio unitario del producto. |

### Casos borde detectados

**1. Inconsistencia en los nombres de las ciudades**
Se encontró que Medellín aparece escrita con mayúscula inicial y también completamente en minúsculas.
**Decisión:** normalizar los nombres de las ciudades utilizando `trim()` y `toLowerCase()` al realizar los análisis, sin modificar los datos originales.

**2. Venta con cantidad igual a cero**
El registro con ID 8 tiene una cantidad de cero unidades.
**Decisión:** conservar el registro original. Al calcular el valor de esta venta, el resultado será cero.

**3. Clientes repetidos**
Los clientes C01, C02 y C03 aparecen en diferentes registros de ventas.
**Decisión:** conservar todas las compras, ya que un cliente puede realizar varias ventas. Cuando se necesite calcular la cantidad de clientes únicos, se evitará contar varias veces el mismo identificador.

### Integridad de los datos
Se conservarán los 12 registros originales sin modificar sus valores. Las transformaciones necesarias se realizarán mediante las funciones de análisis.



## MiniReto Día 1 - Parte 2

### Plan de los algoritmos en pseudocódigo

#### 1. valorVenta

- Recibir un registro de venta.
- Multiplicar la cantidad por el precio unitario.
- Retornar el resultado.

#### 2. totalVendido

- Inicializar el acumulador total en 0.
- Recorrer cada venta del arreglo.
- Calcular el valor de cada venta.
- Sumar el valor al acumulador.
- Retornar el total acumulado.

#### 3. unidadesVendidas

- Inicializar el acumulador de unidades en 0.
- Recorrer cada venta del arreglo.
- Sumar la cantidad de cada venta al acumulador.
- Retornar las unidades acumuladas.

#### 4. ventaMayor

- Si el arreglo está vacío, retornar null.
- Inicializar la venta mayor con el primer registro.
- Recorrer las ventas del arreglo.
- Comparar el valor de la venta actual con el valor de la venta mayor.
- Si el valor actual es superior, actualizar la venta mayor.
- Retornar el registro completo de la venta mayor.

#### 5. ticketPromedio

- Inicializar el contador de ventas válidas en 0.
- Obtener el valor total vendido.
- Recorrer cada venta del arreglo.
- Si la cantidad es mayor que 0, incrementar el contador.
- Si el contador es igual a 0, retornar 0.
- Dividir el valor total entre el contador de ventas válidas.
- Retornar el promedio.

#### 6. ventasPorCiudad

- Inicializar el acumulador total en 0.
- Normalizar el nombre de la ciudad recibida.
- Recorrer cada venta del arreglo.
- Normalizar la ciudad de cada registro.
- Si ambas ciudades coinciden, sumar el valor de la venta al acumulador.
- Retornar el total acumulado.


### Tabla de traza 1: totalVendido

Valor inicial del acumulador: total = 0.

| ID | Cantidad | Precio | Valor venta | Total acumulado |
|---|---:|---:|---:|---:|
| 1 | 2 | 42000 | 84000 | 84000 |
| 2 | 1 | 26000 | 26000 | 110000 |
| 3 | 1 | 95000 | 95000 | 205000 |
| 4 | 1 | 42000 | 42000 | 247000 |
| 5 | 3 | 45000 | 135000 | 382000 |
| 6 | 2 | 26000 | 52000 | 434000 |
| 7 | 1 | 120000 | 120000 | 554000 |
| 8 | 0 | 42000 | 0 | 554000 |
| 9 | 2 | 45000 | 90000 | 644000 |
| 10 | 4 | 42000 | 168000 | 812000 |
| 11 | 1 | 95000 | 95000 | 907000 |
| 12 | 3 | 26000 | 78000 | 985000 |

**Resultado manual:** 985000.

### Tabla de traza 2: ventaMayor

Valor inicial de mayor: registro con ID 1, cuyo valor es 84000.

| ID actual | Valor actual | ¿Supera al mayor? | ID mayor | Valor mayor |
|---|---:|---|---|---:|
| 1 | 84000 | No | 1 | 84000 |
| 2 | 26000 | No | 1 | 84000 |
| 3 | 95000 | Sí | 3 | 95000 |
| 4 | 42000 | No | 3 | 95000 |
| 5 | 135000 | Sí | 5 | 135000 |
| 6 | 52000 | No | 5 | 135000 |
| 7 | 120000 | No | 5 | 135000 |
| 8 | 0 | No | 5 | 135000 |
| 9 | 90000 | No | 5 | 135000 |
| 10 | 168000 | Sí | 10 | 168000 |
| 11 | 95000 | No | 10 | 168000 |
| 12 | 78000 | No | 10 | 168000 |

**Resultado manual:** registro con ID 10, cuyo valor es 168000.

### Decisiones sobre casos borde

| Función | Resultado con arreglo vacío | Justificación |
|---|---|---|
| totalVendido | 0 | No existen valores para acumular. |
| unidadesVendidas | 0 | No existen unidades vendidas. |
| ventaMayor | null | No existe un registro que pueda considerarse el mayor. |
| ticketPromedio | 0 | Se evita dividir entre cero cuando no hay ventas válidas. |
| ventasPorCiudad | 0 | No existen ventas para la ciudad consultada. |

La función valorVenta recibe un objeto individual y no un arreglo. Si la cantidad de la venta es cero, retorna cero.

En caso de empate en ventaMayor, se conserva el primer registro encontrado con el valor máximo.

Las funciones no modifican los datos originales.

### Verificación de resultados
Se ejecutó el archivo src/pruebas.js mediante Node.js y se comprobó que los resultados obtenidos coinciden con las tablas de traza manuales.
El total vendido fue de $985.000 y la venta de mayor valor corresponde al registro con ID 10, con un valor de $168.000.
Las pruebas con el arreglo completo, un solo elemento y un arreglo vacío se ejecutaron correctamente.
También se comprobó que la normalización de ciudades permite obtener el mismo resultado independientemente de las mayúsculas y los espacios sobrantes en la ciudad consultada.
La venta con cantidad cero retorna un valor de 0 y no genera errores en el cálculo del ticket promedio.
No se obtuvieron resultados NaN ni errores de ejecución en las pruebas realizadas.



## MiniReto Día 1 - Parte 3

#### 1. totalVendidoM

- ¿Qué recorro? El arreglo completo de ventas.
- ¿Qué filtro? No se aplica ningún filtro.
- ¿Qué transformo? Cada venta en su valor monetario mediante map y valorVenta.
- ¿Qué acumulo? El valor de todas las ventas mediante reduce, comenzando en cero.
- ¿Cómo agrupo? No se requiere agrupación.

#### 2. unidadesVendidasM

- ¿Qué recorro? El arreglo completo de ventas.
- ¿Qué filtro? No se aplica ningún filtro.
- ¿Qué transformo? Cada registro en su cantidad de unidades mediante map.
- ¿Qué acumulo? Las cantidades vendidas mediante reduce, comenzando en cero.
- ¿Cómo agrupo? No se requiere agrupación.

#### 3. ventasPorCiudadM

- ¿Qué recorro? El arreglo de ventas.
- ¿Qué filtro? Las ventas cuya ciudad normalizada coincide con la ciudad solicitada.
- ¿Qué transformo? Los nombres de las ciudades a minúsculas y sin espacios sobrantes. También transformo las ventas filtradas en sus valores monetarios mediante totalVendidoM.
- ¿Qué acumulo? El valor vendido en la ciudad seleccionada.
- ¿Cómo agrupo? No se requiere agrupación, porque se consulta una sola ciudad.

#### 4. totalPorCiudad

- ¿Qué recorro? Todas las ventas mediante reduce.
- ¿Qué filtro? No se excluye ningún registro.
- ¿Qué transformo? Los nombres de las ciudades mediante trim y toLowerCase.
- ¿Qué acumulo? El valor monetario de las ventas de cada ciudad.
- ¿Cómo agrupo? Utilizo un objeto como diccionario, donde cada clave representa una ciudad normalizada y cada valor representa su total vendido.

#### 5. unidadesPorProducto

- ¿Qué recorro? Todas las ventas mediante reduce.
- ¿Qué filtro? No se aplica ningún filtro.
- ¿Qué transformo? No se modifican los nombres de los productos.
- ¿Qué acumulo? Las cantidades vendidas de cada producto.
- ¿Cómo agrupo? Utilizo el nombre del producto como clave de un objeto y acumulo las unidades correspondientes.

#### 6. topProductosPorValor

- ¿Qué recorro? Todas las ventas y posteriormente los productos agrupados.
- ¿Qué filtro? No se filtran ventas. Se seleccionan los primeros k productos mediante slice después de ordenar.
- ¿Qué transformo? Cada venta en su valor monetario. Después convierto el objeto agrupado en un arreglo mediante Object.entries y extraigo los nombres mediante map.
- ¿Qué acumulo? El valor monetario generado por cada producto.
- ¿Cómo agrupo? Utilizo el nombre del producto como clave de un objeto y acumulo su valor vendido mediante reduce.


### Resultados obtenidos

| Indicador | Resultado |
|---|---|
| Total vendido | 985000 |
| Unidades vendidas | 21 |
| Ventas en Medellín | 356000 |
| Cantidad de ciudades agrupadas | 4 |
| Primer producto por valor | Origen Huila 500 g |
| Segundo producto por valor | Origen Sierra 500 g |
| Tercer producto por valor | Prensa francesa |


## MiniReto Día 1 - Parte 4

### Registro de depuración

#### Error 1: Ciudades duplicadas

**Síntoma:** Bogotá aparece dos veces en la agrupación de ventas por ciudad.
**Entrada que lo produce:** registros con los nombres "Bogotá" y "Bogotá ", donde el segundo contiene un espacio al final.
**Hipótesis:** JavaScript interpreta los nombres como textos diferentes debido al espacio sobrante.
**Prueba realizada:** se creó un arreglo con dos ventas de Bogotá, una con espacio al final y otra sin espacio. Se mostraron los nombres originales y se ejecutó la función totalPorCiudad.
**Causa:** si los nombres no se normalizan, se utilizan claves diferentes para representar una misma ciudad.
**Corrección:** utilizar trim() para eliminar espacios sobrantes y toLowerCase() para convertir los nombres a minúsculas antes de agrupar.
**Resultado esperado:** un único grupo llamado bogotá con un total de 78000.

#### Error 2: Ticket promedio devuelve NaN

**Síntoma:** el ticket promedio devuelve NaN al consultar un día sin ventas.
**Entrada que lo produce:** consultar la fecha 2026-09-10, que no contiene registros de ventas.
**Hipótesis:** se está realizando una división entre cero.
**Prueba realizada:** se filtraron las ventas de esa fecha, se mostró la cantidad de registros y se comparó una división sin validación con el resultado de ticketPromedio.
**Causa:** al no existir ventas válidas, tanto el total vendido como el contador son iguales a cero. La operación 0 / 0 produce NaN.
**Corrección:** validar si el contador es igual a cero antes de realizar la división. En ese caso, retornar 0.
**Resultado esperado:** el ticket promedio de un día sin ventas es 0.


## MiniReto Día 2 - Parte 6

### Objetivo

Analizar la complejidad de la función clientesRecurrentes, medir su tiempo de ejecución y estimar su comportamiento con grandes cantidades de ventas.

### Tabla de traza: clientesRecurrentes

Arreglo de clientes utilizado: C01, C02, C01, C03, C02.

| i | j | Cliente i | Cliente j | ¿Coinciden? | Recurrentes |
|---|---|---|---|---|---|
| 0 | 1 | C01 | C02 | No | [] |
| 0 | 2 | C01 | C01 | Sí | [C01] |
| 0 | 3 | C01 | C03 | No | [C01] |
| 0 | 4 | C01 | C02 | No | [C01] |
| 1 | 2 | C02 | C01 | No | [C01] |
| 1 | 3 | C02 | C03 | No | [C01] |
| 1 | 4 | C02 | C02 | Sí | [C01, C02] |
| 2 | 3 | C01 | C03 | No | [C01, C02] |
| 2 | 4 | C01 | C02 | No | [C01, C02] |
| 3 | 4 | C03 | C02 | No | [C01, C02] |

Resultado de la traza: 10 comparaciones entre clientes.

### Generalización

El primer ciclo selecciona cada venta y el segundo la compara con todas las ventas siguientes.
La cantidad de comparaciones se calcula mediante la fórmula n × (n - 1) / 2.
Los ciclos anidados presentan un crecimiento cuadrático O(n²).

### Predicción antes de medir

Se espera que, al duplicar la cantidad de ventas, el número de comparaciones entre clientes aumente aproximadamente cuatro veces.
Por esta razón, se espera que el tiempo de ejecución también aumente aproximadamente cuatro veces, aunque puede variar debido al equipo, las condiciones de ejecución y el costo adicional del método includes.


### Verificación con los datos originales
Se ejecutó la función clientesRecurrentes con los 12 registros originales y se obtuvo el siguiente resultado:

[C01, C02, C03]
El resultado coincide con los clientes recurrentes esperados.

### Resultados de las mediciones

Se utilizó el generador de ventas del MiniReto 5 y se midió el tiempo de ejecución mediante console.time y console.timeEnd.

| Cantidad de ventas | Comparaciones entre clientes | Tiempo (ms) | Factor de crecimiento |
|---|---:|---:|---:|
| 1000 | 499500 | 7.201 | — |
| 2000 | 1999000 | 22.400 | 3.11 |
| 4000 | 7998000 | 91.947 | 4.10 |
| 8000 | 31996000 | 498.054 | 5.42 |
| 16000 | 127992000 | 2050.000 | 4.12 |

### Comparación entre predicción y resultados
Se predijo que al duplicar la cantidad de ventas, el tiempo de ejecución aumentaría aproximadamente cuatro veces.
Los resultados muestran un crecimiento cercano a esta predicción, aunque existen variaciones debido a las condiciones de ejecución y al costo de las búsquedas adicionales.
La función presenta una complejidad temporal cuadrática O(n²), debido a los dos ciclos anidados.

### Estimación para grandes volúmenes

Se utilizó como referencia la última medición: 16000 ventas en 2.050 segundos.

Fórmula utilizada:
Tiempo estimado = tiempo base × (cantidad nueva / cantidad base)²

**Para 100000 ventas:**

2.050 × (100000 / 16000)² = 80.08 segundos.

Tiempo estimado: 1 minuto y 20 segundos.

**Para 1000000 de ventas:**

2.050 × (1000000 / 16000)² = 8007.81 segundos.

Tiempo estimado: aproximadamente 2 horas y 13 minutos.

Estas estimaciones se calcularon a partir de las mediciones reales, suponiendo un crecimiento cuadrático.

### Costo oculto del método includes
El método includes busca un cliente dentro del arreglo recurrentes para evitar agregarlo más de una vez.
En el peor caso, debe recorrer todo el arreglo de clientes recurrentes antes de encontrar el elemento o determinar que no existe.
Si existen r clientes recurrentes, una búsqueda puede tener un costo O(r).
Sin embargo, debido al operador &&, esta búsqueda solamente se realiza cuando los clientes de las dos ventas coinciden. El costo acumulado de estas búsquedas está limitado por la distribución de los clientes y la cantidad de ventas.
El peor caso temporal de la función completa sigue siendo O(n²), pero includes agrega trabajo adicional que puede aumentar el tiempo de ejecución.

### Segunda medición y prueba con 100000 ventas
Como la estimación inicial para 100000 ventas fue de 80.08 segundos, se realizó la prueba porque el tiempo estimado era inferior a dos minutos.

| Cantidad de ventas | Tiempo real (ms) |
|---:|---:|
| 1000 | 9.479 |
| 2000 | 30.690 |
| 4000 | 90.277 |
| 8000 | 501.505 |
| 16000 | 1860 |
| 100000 | 106606 |

### Comparación entre estimación y resultado real

- Tiempo estimado: 80.08 segundos.
- Tiempo real: 106.606 segundos.
- Diferencia aproximada: 26.53 segundos.
- El tiempo real fue aproximadamente un 33.12 % superior al estimado.

La función terminó antes de los dos minutos. Las diferencias entre las mediciones demuestran que Big O describe el crecimiento del trabajo, pero no determina exactamente el tiempo de ejecución.

### Nueva estimación para 1000000 de ventas
Se utilizó como referencia el tiempo real obtenido con 100000 ventas.
106.606 × (1000000 / 100000)² = 10660.6 segundos.
El nuevo tiempo estimado es de 2 horas, 57 minutos y 40.6 segundos.
No se ejecutó la prueba con un millón de ventas debido al elevado tiempo de procesamiento estimado.

### Conclusión
El reporte de clientes recurrentes funciona correctamente con pocas ventas, pero se vuelve considerablemente más lento cuando aumenta el historial.
Esto sucede porque el sistema compara cada venta con todas las siguientes, realizando una gran cantidad de trabajo repetitivo.
Con 100000 ventas, el reporte tardó 1 minuto y 46.606 segundos. Según esta medición, procesar un millón de ventas podría tardar aproximadamente tres horas.
Ante el crecimiento comercial esperado de Café Origen, será necesario mejorar la forma en que el sistema identifica a los clientes recurrentes para reducir los tiempos de espera y garantizar un mejor rendimiento.


## MiniReto Día 2 - Parte 7

### Objetivo

Analizar la complejidad espacial de las funciones del motor y comparar una cadena de métodos de arreglo con una solución de recorrido único.

### Comparación de las funciones

Se implementaron dos versiones para calcular el total vendido en una ciudad: totalCiudadCadena y totalCiudadUnaPasada.

| Característica | totalCiudadCadena | totalCiudadUnaPasada |
|---|---|---|
| Recorridos de arreglos | 4 | 1 |
| Arreglos intermedios | 3 | 0 |
| Complejidad temporal | O(n) | O(n) |
| Complejidad espacial | O(n) | O(1) |
| Modifica los datos originales | No | No |

### Análisis de complejidad temporal

La función totalCiudadCadena utiliza map, filter, map y reduce.
El primer map normaliza las ciudades, filter selecciona las ventas correspondientes a la ciudad consultada, el segundo map calcula el valor de cada venta y reduce suma los valores.
Los cuatro recorridos son consecutivos y no están anidados.
En el peor caso, cuando todas las ventas coinciden con la ciudad buscada, se realizan 4n visitas a elementos.
Al eliminar las constantes, O(4n) se simplifica a O(n).
La función totalCiudadUnaPasada realiza todas las operaciones mediante un solo ciclo for...of, por lo que también tiene una complejidad temporal O(n).

### Análisis de complejidad espacial

La versión encadenada crea tres arreglos intermedios y una copia de cada objeto de venta durante el primer map. La memoria adicional crece proporcionalmente a la cantidad de ventas, por lo que su complejidad espacial es O(n).
La versión de una pasada utiliza únicamente variables y un acumulador, sin crear arreglos intermedios. Su complejidad espacial auxiliar es O(1).

### Clasificación espacial del motor

Se analiza la memoria adicional utilizada por cada función, incluyendo las estructuras nuevas que devuelve, pero sin contar los datos originales recibidos.

| Función | Complejidad espacial | Justificación |
|---|---|---|
| valorVenta | O(1) | Utiliza una variable para calcular el valor. |
| totalVendido | O(1) | Utiliza un acumulador. |
| totalVendidoM | O(n) | Crea un arreglo de valores mediante map. |
| unidadesVendidas | O(1) | Utiliza un acumulador. |
| unidadesVendidasM | O(n) | Crea un arreglo de cantidades. |
| ventaMayor | O(1) | Guarda una referencia a la venta mayor. |
| ticketPromedio | O(1) | Utiliza variables y acumuladores. |
| ventasPorCiudad | O(1) | Utiliza variables y un acumulador. |
| ventasPorCiudadM | O(n) | Crea arreglos mediante filter y map. |
| totalPorCiudad | O(c) | Crea un objeto con las ciudades distintas. |
| unidadesPorProducto | O(p) | Crea un objeto con los productos distintos. |
| topProductosPorValor | O(p) | Crea agrupaciones y arreglos de productos. |
| ventasDelDia | O(n) | Crea un arreglo de ventas filtradas. |
| totalVendidoI | O(1) | Utiliza un acumulador y un contador. |
| ventaMayorI | O(1) | Utiliza variables y un contador. |
| totalPorCiudadI | O(c) | Crea un objeto agrupado por ciudad. |
| primeraVenta | O(1) | Accede directamente al primer registro. |
| clientesRecurrentes | O(n) | Guarda los clientes recurrentes encontrados. |
| totalCiudadCadena | O(n) | Crea tres arreglos intermedios. |
| totalCiudadUnaPasada | O(1) | Utiliza variables y un acumulador. |
| generarVentas | O(n) | Crea un arreglo con n ventas. |

### Consideraciones sobre las agrupaciones

La variable c representa la cantidad de ciudades diferentes y p representa la cantidad de productos diferentes.
En los datos generados existen cuatro ciudades y cinco productos, por lo que las funciones de agrupación utilizan espacio constante respecto a la cantidad de ventas.
Si la cantidad de ciudades o productos diferentes crece proporcionalmente a las ventas, estas funciones pueden alcanzar una complejidad espacial O(n) en el peor caso.


### Verificación de resultados

Se ejecutó el archivo src/verificar.js dos veces, utilizando el generador de datos con 10000 ventas y consultando la ciudad de Medellín.

| Ejecución | Cantidad de ventas | totalCiudadCadena | totalCiudadUnaPasada | Comparación |
|---|---:|---:|---:|---|
| 1 | 10000 | 489431000 | 489431000 | OK |
| 2 | 10000 | 490635000 | 490635000 | OK |

En ambas ejecuciones, las funciones devolvieron exactamente el mismo resultado.

Los valores cambiaron entre ejecuciones debido a que el generador utiliza datos aleatorios. Sin embargo, dentro de cada ejecución se utilizó el mismo arreglo para ambas funciones.

Se comprobó que la versión de una pasada permite obtener el mismo resultado que la cadena de métodos sin necesidad de crear arreglos intermedios.

### Conclusión

Dos algoritmos pueden tener la misma complejidad temporal y utilizar diferentes cantidades de memoria adicional.
En este caso, ambas funciones tienen una complejidad temporal O(n), pero la cadena de métodos tiene una complejidad espacial O(n), mientras que la versión de una pasada tiene una complejidad espacial O(1).
Por esta razón, la versión de una pasada es más conveniente para un servidor con memoria limitada.

### Decisión final

Se selecciona totalCiudadUnaPasada como la versión preferida para calcular las ventas por ciudad.
Aunque ambas funciones tienen una complejidad temporal O(n), la versión de una pasada realiza menos recorridos y no crea arreglos intermedios.
La cadena de métodos es legible, pero la versión con for...of también es fácil de comprender y utiliza menos memoria adicional.
Debido a que el servidor del marketplace tendrá memoria limitada, se prioriza el uso eficiente de los recursos.
Se conservan ambas implementaciones como evidencia de la comparación realizada.

## MiniReto Día 2 - Parte 8

### Objetivo
Consolidar el análisis temporal y espacial del motor de analítica en un informe técnico de rendimiento correspondiente a la versión v0.2.

### Actividades realizadas
Se amplió el archivo medir.js para obtener los tiempos de ejecución de las funciones del motor utilizando 10000 ventas generadas aleatoriamente.
Se utilizaron las mediciones de los MiniRetos anteriores para clasificar las funciones según su complejidad temporal y espacial.
Se creó el archivo RENDIMIENTO.md para documentar las mediciones, las proyecciones, los riesgos y el plan de optimización.

### Principales resultados

| Indicador | Resultado |
|---|---|
| Tiempo de clientesRecurrentes con 10000 ventas | 590.925 ms |
| Tiempo de totalCiudadCadena con 10000 ventas | 1.199 ms |
| Tiempo de totalCiudadUnaPasada con 10000 ventas | 1.000 ms |
| Tiempo real de clientesRecurrentes con 100000 ventas | 106.606 segundos |
| Proyección de clientesRecurrentes con 1000000 de ventas, basada en 100000 ventas | 2 horas, 57 minutos y 40.6 segundos |
| Función de mayor riesgo | clientesRecurrentes |
| Complejidad temporal actual | O(n²) |
| Complejidad temporal propuesta | O(n) |

### Decisiones tomadas

Se priorizó la función clientesRecurrentes para la siguiente etapa de optimización debido a su crecimiento cuadrático.
Se seleccionó totalCiudadUnaPasada como la versión preferida para las consultas por ciudad, debido a que utiliza memoria adicional constante.
Se conservaron las implementaciones anteriores como evidencia del proceso de aprendizaje y comparación de algoritmos.

### Conclusión

Durante el Día 2 se comprobó que la eficiencia de un algoritmo no depende únicamente de que produzca un resultado correcto.
También es necesario analizar cómo aumenta su tiempo de ejecución y su consumo de memoria cuando crece la cantidad de datos.
Las mediciones realizadas permitieron identificar problemas de rendimiento y establecer prioridades de optimización fundamentadas en evidencia.


## MiniReto Día 3 - Parte 9

## Optimización de clientes recurrentes

### 1. Entender

- Entrada: un arreglo de ventas.
- Salida: los identificadores de los clientes que realizaron más de una compra, sin repetirlos.
- Restricciones: procesar 100000 ventas en menos de un segundo y no modificar el arreglo original.

### 2. Ejemplos y casos borde

| Clientes de las ventas | Resultado esperado |
|---|---|
| C01, C02, C01, C03, C02 | C01, C02 |
| C01, C02, C03 | Ninguno |
| C01, C01, C01 | C01 |
| C01 | Ninguno |
| Arreglo vacío | Ninguno |

### 3. Fuerza bruta

La solución original compara cada venta con todas las siguientes para encontrar clientes repetidos.
Los ciclos anidados realizan n × (n - 1) / 2 comparaciones, lo que representa un crecimiento cuadrático O(n²).
Además, includes realiza búsquedas dentro del arreglo de recurrentes, por lo que el peor caso de la función completa puede llegar a O(n³).

### 4. Optimizar

Utilizar un Set para guardar los clientes que ya fueron vistos y otro para almacenar los recurrentes.
También se puede utilizar un Map para contar las compras de cada cliente y seleccionar aquellos que tengan más de una.
De esta manera, se evita comparar cada venta con todas las demás. Ambas soluciones tienen un tiempo esperado O(n) y un espacio O(n) en el peor caso.

### 5. Implementar

Se crearon tres funciones:

- clientesRecurrentesSet: guarda los clientes vistos y los recurrentes en dos Set.
- comprasPorCliente: utiliza un Map para contar las compras de cada cliente.
- clientesRecurrentesMap: selecciona los clientes que tienen más de una compra.

### 6. Probar

| Caso | Original | Set | Map | Resultado |
|---|---:|---:|---:|---|
| 12 ventas | 3 | 3 | 3 | OK |
| 5000 ventas | 1320 | 1320 | 1320 | OK |
| Arreglo vacío | 0 | 0 | 0 | OK |
| Una venta | 0 | 0 | 0 | OK |
| Un cliente con tres compras | 1 | 1 | 1 | OK |
| Tres clientes diferentes | 0 | 0 | 0 | OK |

Se ordenaron los resultados antes de compararlos. Las tres funciones devolvieron los mismos clientes en todas las pruebas.

### Medición de tiempos

| Ventas | Original (ms) | Set (ms) | Map (ms) |
|---:|---:|---:|---:|
| 1000 | 3.713 | 0.296 | 0.279 |
| 10000 | 623.530 | 2.552 | 3.489 |
| 100000 | 106606 | 24.586 | 18.133 |

El tiempo de la función original con 100000 ventas se tomó de una medición anterior para evitar repetir una prueba tan lenta.
Los resultados muestran que las versiones con Set y Map tienen un crecimiento cercano al lineal, mientras que la versión original crece mucho más rápido.
Ambas versiones optimizadas cumplen el requisito de procesar 100000 ventas en menos de un segundo.

### Intercambio entre tiempo y memoria
Las nuevas funciones utilizan memoria adicional para guardar los clientes vistos o la cantidad de compras de cada uno.
Su complejidad espacial es O(n) en el peor caso, pero su complejidad temporal esperada es O(n).
Se utiliza más memoria para evitar comparaciones repetidas y reducir el tiempo de ejecución. Considero que este intercambio es conveniente porque permite procesar grandes cantidades de ventas sin generar tiempos de espera elevados.



## MiniReto Día 3 - Parte 10

### Combo regalo
La solución por fuerza bruta compara todos los pares de productos. La versión optimizada utiliza un Map para guardar los precios vistos y buscar el complemento de cada producto sin repetir recorridos.

**Traza para 87000:**

| Producto | Precio | Complemento | Precios guardados antes de buscar | ¿Encontrado? |
|---|---:|---:|---|---|
| Nariño 250 g | 26000 | 61000 | Ninguno | No |
| Huila 500 g | 42000 | 45000 | 26000 | No |
| Sierra 500 g | 45000 | 42000 | 26000, 42000 | Sí |

Resultado: Origen Huila 500 g y Origen Sierra 500 g.

### Pruebas de combos

| Valor | Fuerza bruta | Map |
|---:|---|---|
| 87000 | Huila 500 g y Sierra 500 g | Huila 500 g y Sierra 500 g |
| 61000 | Nariño 250 g y Taza de cerámica | Nariño 250 g y Taza de cerámica |
| 10000 | null | null |

### Producto estrella por ciudad

Se utilizó un Map por ciudad para contar las apariciones de cada producto.

| Ciudad | Producto estrella |
|---|---|
| Medellín | Origen Huila 500 g |
| Bogotá | Origen Nariño 250 g |
| Cali | Prensa francesa |
| Pereira | Origen Huila 500 g |

En caso de empate, se selecciona el producto que apareció primero en las ventas de la ciudad.

### Primer cliente único

Se cuentan las compras de cada cliente mediante un Map y después se recorren las ventas hasta encontrar un cliente con una sola compra.
Resultado obtenido: C04.

### Casos borde

| Caso | Resultado obtenido |
|---|---|
| Catálogo vacío | null |
| Ventas vacías para producto estrella | Map vacío |
| Ventas vacías para cliente único | null |
| Sin clientes únicos | null |
| Empate entre Café y Taza | Café |
| Catálogo con un solo producto | null |

### Complejidad

| Función | Tiempo | Espacio | Justificación |
|---|---|---|---|
| comboRegalo | O(n²) | O(1) | Compara los pares mediante dos ciclos anidados. |
| comboRegaloMap | O(n) | O(n) | Recorre el catálogo una vez y guarda los precios vistos. |
| productoEstrellaPorCiudad | O(n) | O(n) | Cuenta las apariciones y recorre los productos agrupados. |
| primerClienteUnico | O(n) | O(n) | Realiza dos recorridos y guarda las compras por cliente. |

Las complejidades temporales de las funciones con Map consideran que las búsquedas e inserciones tienen un costo promedio constante. La memoria se clasifica según el peor caso.


## MiniReto Día 3 - Parte 11

### Ventana deslizante

La fuerza bruta suma cada grupo de k días desde cero. La ventana deslizante aprovecha el total anterior, restando el día que sale y sumando el que entra.

**Primeras tres posiciones de la ventana:**

```text
Días:      1    2    3    4    5    6    7    8    9

Ventana 1:
         [320  410  280  390  510  620  700] 300  290

Ventana 2:
          320 [410  280  390  510  620  700  300] 290

Ventana 3:
          320  410 [280  390  510  620  700  300  290]
```

- Ventana 1: 3230.
- Ventana 2: 3230 - 320 + 300 = 3210.
- Ventana 3: 3210 - 410 + 290 = 3090.

### Comparación de resultados

| Cantidad de días | Fuerza bruta | Ventana deslizante | Resultado |
|---:|---|---|---|
| 30 | Inicio: 24, total: 3670 | Inicio: 24, total: 3670 | OK |
| 100000 | Inicio: 46109, total: 6442 | Inicio: 46109, total: 6442 | OK |

La mejor semana de septiembre fue del día 24 al 30, con un total de $3670000.

### Comparación de tiempos

| Cantidad de días | Fuerza bruta | Ventana deslizante |
|---:|---:|---:|
| 100000 | 6.722 ms | 2.709 ms |

La ventana deslizante redujo el tiempo de ejecución aproximadamente un 59.7 % en esta prueba.

### Dos punteros
Se ordenan los productos por precio y se ubica un puntero en cada extremo del arreglo.

Si la suma supera el presupuesto, se mueve el puntero derecho. Si la suma está dentro del presupuesto, se compara con la mejor suma guardada y se mueve el puntero izquierdo. Si la suma es exacta, termina la búsqueda.

**Traza para un presupuesto de 100000:**

Precios ordenados: [18000, 26000, 35000, 42000, 45000, 79000, 95000, 120000].

| Izquierda | Derecha | Suma | Acción |
|---:|---:|---:|---|
| 18000 | 120000 | 138000 | Supera el presupuesto. Mover derecha. |
| 18000 | 95000 | 113000 | Supera el presupuesto. Mover derecha. |
| 18000 | 79000 | 97000 | Guardar combinación y mover izquierda. |
| 26000 | 79000 | 105000 | Supera el presupuesto. Mover derecha. |
| 26000 | 45000 | 71000 | No mejora la suma. Mover izquierda. |
| 35000 | 45000 | 80000 | No mejora la suma. Mover izquierda. |
| 42000 | 45000 | 87000 | No mejora la suma. Mover izquierda. |

Los punteros se encuentran y termina el ciclo. La mejor suma encontrada es 97000.

### Pruebas de presupuesto

| Presupuesto | Productos | Total |
|---:|---|---:|
| 100000 | Filtros de papel x100 y Origen Huila 1 kg | 97000 |
| 140000 | Origen Sierra 500 g y Prensa francesa | 140000 |
| 40000 | null | Sin solución |

### Casos borde

| Caso | Resultado |
|---|---|
| k mayor que la cantidad de días | null |
| Arreglo de días vacío | null |
| k igual a cero | null |
| Empate entre ventanas | Se conserva la primera |
| Catálogo vacío | null |
| Catálogo con un solo producto | null |
| Presupuesto insuficiente | null |

### Complejidad

| Función | Tiempo | Espacio | Justificación |
|---|---|---|---|
| mejorSemanaBruta | O(n × k) | O(1) | Suma nuevamente los k días de cada ventana. |
| mejorSemana | O(n) | O(1) | Calcula la primera ventana y actualiza el total con una suma y una resta. |
| parMasCercano | O(n log n) | O(n) | Ordena una copia del catálogo y realiza un recorrido con dos punteros. |

Cuando k es fijo, la fuerza bruta también es O(n), pero realiza más operaciones.

En parMasCercano, el ordenamiento cuesta O(n log n) y la búsqueda con dos punteros cuesta O(n). Si los precios ya estuvieran ordenados y no fuera necesario ordenarlos nuevamente, la búsqueda sería lineal.


## MiniReto Día 3 - Parte 12

### Integración del motor v1.0

Se actualizaron las secciones del reporte y se integraron las funciones optimizadas de clientes recurrentes, productos estrella, combos de regalo, cliente para cupón, mejor semana y productos por presupuesto.

Se utilizó process.argv para permitir la ejecución del reporte con los datos originales o con una cantidad de ventas generadas.

### Pruebas del reporte final

| Cantidad de ventas | Tiempo | Resultado |
|---:|---:|---|
| 12 | 49.412 ms | Correcto |
| 10000 | 72.539 ms | Correcto |
| 100000 | 279.635 ms | Correcto |

El comando completo con 100000 ventas tardó 0.3208699 segundos, incluyendo la generación de datos.

### Comparación de versiones

| Cantidad de ventas | v0.1 | v1.0 |
|---:|---:|---:|
| 10000 | 56.285 ms | 32.906 ms |
| 100000 | 64.712 ms | 161.862 ms |

Se utilizaron los mismos datos para ambas versiones. La v1.0 realiza más análisis y mantiene un tiempo de ejecución inferior a cinco segundos.

Se actualizaron README.md y RENDIMIENTO.md con la documentación del producto y las mediciones realizadas.

## Resumen de los 12 MiniRetos

| MiniReto | Qué construí | Estrategia aplicada |
|---|---|---|
| 1 | Repositorio y arreglo de ventas. | Organización de datos mediante objetos. |
| 2 | Indicadores básicos de ventas. | Ciclos, acumuladores y validación de arreglos vacíos. |
| 3 | Agrupaciones y rankings. | Métodos de arreglos, normalización y ordenamiento. |
| 4 | Reporte v0.1. | Integración de funciones y depuración de errores. |
| 5 | Generador de ventas y medición de operaciones. | Conteo de operaciones y análisis de complejidad. |
| 6 | Análisis de clientes recurrentes. | Medición de tiempos e identificación del problema de los ciclos anidados. |
| 7 | Optimización de ventas por ciudad. | Un solo recorrido para evitar arreglos intermedios. |
| 8 | Informe de rendimiento v0.2. | Comparación de tiempos, memoria y proyección de crecimiento. |
| 9 | Clientes recurrentes optimizados. | Uso de Set y Map para evitar ciclos anidados. |
| 10 | Combos de regalo y análisis de frecuencias. | Búsqueda de complementos y conteo con Map. |
| 11 | Mejor semana y productos por presupuesto. | Ventana deslizante y dos punteros. |
| 12 | Motor de analítica v1.0. | Integración de módulos, medición y documentación. |

### Observación sobre los commits
Los cambios de los MiniRetos 8 y 9 quedaron en un mismo commit porque olvidé realizar el commit del reto 8 antes de continuar con el siguiente. Ambos retos están incluidos en el repositorio.

### Reflexión final
Durante este proyecto aprendí que un algoritmo no solo debe funcionar correctamente, sino que también debe aprovechar los recursos disponibles.
Aprendí a identificar problemas de rendimiento, comparar diferentes soluciones y elegir estructuras de datos adecuadas para cada problema.
El motor final permite procesar 100000 ventas en menos de un segundo en las pruebas realizadas y responder diferentes preguntas comerciales mediante un solo comando.