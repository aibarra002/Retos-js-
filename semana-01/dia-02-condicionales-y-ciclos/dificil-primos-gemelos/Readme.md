# Primos Gemelos hasta N

**Autora:** Carolina Ibarra  
**Clan:** Ubuntu  
**Ruta:** `js-retos/semana-01/dia-02-condicionales-y-ciclos/dificil-primos-gemelos/`

## Descripción
Programa que busca todas las parejas de números primos gemelos `(p, p + 2)` hasta un límite `N` y cuenta cuántas divisiones tuvo que hacer para encontrarlas.

* **Entrada:** Un número entero `n` (entre `2` y `100000`).
* **Salida:** Las parejas encontradas, el total de parejas y el número de operaciones (o `Sin parejas` si no hay ninguna).
* **Restricciones:** Sin funciones ni arreglos (solo ciclos y variables), usando `break`, `continue` y revisando divisores solo hasta la raíz cuadrada (`d * d <= numero`).

## Cómo funciona paso a paso
1. **Validación:** Primero reviso que `n` sea un número entero entre `2` y `100000`. Si no cumple, muestro un mensaje de error.
2. **Ciclo principal:** Recorro los números `p` desde `2` mientras `p + 2 <= n`. Si `p` es mayor que `2` y es par, uso `continue` para saltarlo porque ningún par mayor que 2 es primo.
3. **Revisar si `p` es primo:** Con un ciclo interno pruebo divisores `d` desde `2` mientras `d * d <= p`. Cada vez que entro a probar, sumo `1` a `operaciones`. Si el residuo da `0`, marco que no es primo y corto el ciclo con `break`.
4. **Revisar si `p + 2` es primo:** Si `p` sí fue primo, hago exactamente la misma prueba para `q = p + 2`.
5. **Guardar pareja:** Si ambos son primos, guardo la pareja `(p, p + 2)` en un texto con `+=` y sumo `1` al contador de parejas.

### Ejemplo de recorrido (`n = 6`)
* **`p = 2`:** Es primo. Luego reviso `q = 4`: entra con `d = 2` (`operaciones = 1`), `4 % 2 === 0`, no es primo (`break`). No se guarda nada.
* **`p = 3`:** Es primo. Luego reviso `q = 5`: entra con `d = 2` (`operaciones = 2`), `5 % 2 !== 0`, sí es primo. Se guarda `(3, 5)` y `contadorParejas = 1`.
* **`p = 4`:** Es par mayor que `2`, así que `continue` lo salta.
* **`p = 5`:** `5 + 2` da `7`, que ya se pasa de `6`, así que termina el ciclo.
* **Resultado:** `(3, 5) · Parejas: 1 | Operaciones: 2`.

## Tabla de Pruebas

| Caso | `n` | Esperado | Obtenido |
| :--- | :---: | :--- | :--- |
| **Ejemplo 1** | `20` | `(3, 5) (5, 7) (11, 13) (17, 19) · Parejas: 4` | `(3, 5) (5, 7) (11, 13) (17, 19) · Parejas: 4 \| Operaciones: 15` |
| **Ejemplo 2** | `6` | `(3, 5) · Parejas: 1` | `(3, 5) · Parejas: 1 \| Operaciones: 2` |
| **Borde 1** | `4` | `Sin parejas · Parejas: 0` | `Sin parejas · Parejas: 0 \| Operaciones: 1` |
| **Borde 2** | `1` | `Entrada inválida: N debe ser un entero mayor o igual a 2.` | `Entrada inválida: N debe ser un entero mayor o igual a 2.` |
| **Propio 1** | `13` | `(3, 5) (5, 7) (11, 13) · Parejas: 3` | `(3, 5) (5, 7) (11, 13) · Parejas: 3 \| Operaciones: 8` |
| **Propio 2** | `50` | `(3, 5) (5, 7) (11, 13) (17, 19) (29, 31) (41, 43) · Parejas: 6` | `(3, 5) (5, 7) (11, 13) (17, 19) (29, 31) (41, 43) · Parejas: 6 \| Operaciones: 66` |
