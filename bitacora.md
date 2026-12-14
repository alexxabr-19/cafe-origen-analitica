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