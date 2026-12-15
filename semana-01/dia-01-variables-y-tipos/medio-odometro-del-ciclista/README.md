# Odómetro del Ciclista

**Autora:** Carolina Ibarra  
**Clan:** Ubuntu  
**Ruta:** `js-retos/semana-01/dia-01-variables-y-tipos/medio-odometro-del-ciclista/`

## Descripción
Programa que convierte los kilómetros recorridos y los minutos de una salida en bicicleta en un resumen legible con distancia en millas, tiempo en horas/minutos y velocidad promedio.

**Entradas:** `km` (número >= 0) y `minutos` (entero > 0).
**Salida:** Texto con formato `Recorrido: X km (Y mi) | Duración: H h M min | Velocidad: V km/h.`
**Restricciones:** Solo `const`/`let`, sin condicionales ni ciclos, redondeo con `Math.round` y salida con un solo template literal.

## Fórmulas (Estilo PSeInt)
**Millas:** `redondear((km * 0.621371) * 100) / 100`
**Horas:** `truncar(minutos / 60)`
 **Minutos:** `minutos MOD 60`
**Velocidad:** `redondear((km / (minutos / 60)) * 10) / 10`

### Ejemplo rápido (`km = 42.5`, `minutos = 125`)
Millas: `42.5 * 0.621371 = 26.408...` -> `26.41`
 Horas: `Math.floor(125 / 60)` -> `2`
 Minutos: `125 % 60` -> `5`
Velocidad: `42.5 / (125 / 60)` -> `20.4`

## Tabla de Pruebas

| Caso | `km` | `minutos` | Esperado | Obtenido |
| **Ejemplo 1** | `42.5` | `125` | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h.` | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h.` |
| **Ejemplo 2** | `10` | `60` | `Recorrido: 10 km (6.21 mi) \| Duración: 1 h 0 min \| Velocidad: 10 km/h.` | `Recorrido: 10 km (6.21 mi) \| Duración: 1 h 0 min \| Velocidad: 10 km/h.` |
| **Borde** | `0` | `45` | `Recorrido: 0 km (0 mi) \| Duración: 0 h 45 min \| Velocidad: 0 km/h.` | `Recorrido: 0 km (0 mi) \| Duración: 0 h 45 min \| Velocidad: 0 km/h.` |
| **Propio 1** | `15.5` | `90` | `Recorrido: 15.5 km (9.63 mi) \| Duración: 1 h 30 min \| Velocidad: 10.3 km/h.` | `Recorrido: 15.5 km (9.63 mi) \| Duración: 1 h 30 min \| Velocidad: 10.3 km/h.` |
| **Propio 2** | `80` | `200` | `Recorrido: 80 km (49.71 mi) \| Duración: 3 h 20 min \| Velocidad: 24 km/h.` | `Recorrido: 80 km (49.71 mi) \| Duración: 3 h 20 min \| Velocidad: 24 km/h.` |

## Complejidad
**Temporal:** `O(1)` porque siempre hace la misma cantidad de operaciones sin importar qué tan grandes sean los números.
**Espacial:** `O(1)` porque usa una cantidad fija de variables en memoria.
