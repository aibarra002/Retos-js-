# Días del Mes (Regla de Año Bisiesto)

**Autora:** Carolina Ibarra  
**Clan:** Ubuntu  
**Ruta:** `js-retos/semana-01/dia-02-condicionales-y-ciclos/medio-dias-del-mes/`

## Descripción
Programa que calcula cuántos días tiene un mes específico de un año determinado, validando las entradas y aplicando la regla de años bisiestos con excepciones mediante condicionales combinados y `switch`.

* **Entradas:** `entradaMes` y `entradaAnio` (texto o valores convertidos con `Number()`).
* **Salida:** Número de días del mes (`28`, `29`, `30` o `31`) o mensaje `Entrada inválida: <motivo>`.
* **Restricciones:** Usar comparación estricta (`===`), validar con `Number.isNaN()`, agrupar casos en `switch` con `default`, y no usar arreglos ni objetos.

## Solución Paso a Paso
1. **Conversión:** Se transforman las entradas a tipo numérico usando `Number()`.
2. **Validación:** Con `if / else if` se verifica que el mes sea un número entero entre `1` y `12`, y que el año sea un entero mayor que `0`.
3. **Cálculo bisiesto:** Se evalúa `(anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0`.
4. **Selección de días:** Un `switch` agrupa sin `break` los meses de 31 días y los de 30 días. Para febrero (`case 2`), un operador ternario asigna `29` si `esBisiesto` es verdadero o `28` si es falso.

### Tabla de Verdad: Regla de Año Bisiesto

| Año ejemplo | `anio % 4 === 0` | `anio % 100 !== 0` | `anio % 400 === 0` | Resultado (`esBisiesto`) | Motivo |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **2024** | `true` | `true` | `false` | `true` (29 días) | Divisible entre 4 y no entre 100. |
| **1900** | `true` | `false` | `false` | `false` (28 días) | Excepción: divisible entre 100 pero no entre 400. |
| **2000** | `true` | `false` | `true` | `true` (29 días) | Excepción de la excepción: divisible entre 400. |
| **2026** | `false` | `true` | `false` | `false` (28 días) | No es divisible entre 4. |

### Traza de Ejemplo (`mes = 2`, `anio = 1900`)
* `mes` es `2` (válido) y `anio` es `1900` (válido).
* `1900 % 4 === 0` (`true`) `&&` `1900 % 100 !== 0` (`false`) -> `false`.
* `1900 % 400 === 0` -> `false`.
* `esBisiesto` queda en `false`.
* Entra en `case 2`: el ternario `esBisiesto ? 29 : 28` devuelve `28`.

## Tabla de Pruebas

| Caso | `entradaMes` | `entradaAnio` | Esperado | Obtenido |
| :--- | :---: | :---: | :--- | :--- |
| **Ejemplo 1 (Bisiesto)** | `"2"` | `"2024"` | `29` | `29` |
| **Ejemplo 2 (Secular no bisiesto)** | `"2"` | `"1900"` | `28` | `28` |
| **Ejemplo 3 (Secular bisiesto)** | `"2"` | `"2000"` | `29` | `29` |
| **Ejemplo 4 (Mes de 30 días)** | `"11"` | `"2026"` | `30` | `30` |
| **Borde 1 (Mes fuera de rango)** | `"13"` | `"2026"` | `Entrada inválida: el mes debe estar entre 1 y 12.` | `Entrada inválida: el mes debe estar entre 1 y 12.` |
| **Borde 2 (Mes no numérico)** | `"abc"` | `"2026"` | `Entrada inválida: el mes debe ser un número.` | `Entrada inválida: el mes debe ser un número.` |
| **Propio 1 (Mes de 31 días)** | `"8"` | `"2026"` | `31` | `31` |
| **Propio 2 (Año negativo)** | `"5"` | `"-10"` | `Entrada inválida: el año debe ser un entero positivo.` | `Entrada inválida: el año debe ser un entero positivo.` |

## Complejidad
* **Temporal:** `O(1)` porque el programa evalúa condicionales directos y un `switch` sin ciclos, tardando siempre lo mismo sin importar el año o mes ingresado.
* **Espacial:** `O(1)` porque utiliza una cantidad fija de variables primitivas en memoria.
