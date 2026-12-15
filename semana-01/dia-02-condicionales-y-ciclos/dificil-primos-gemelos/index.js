const n = 20;

if (Number.isNaN(n) || n < 2 || n % 1 !== 0 || n > 100000) {
  console.log("Entrada inválida: N debe ser un entero mayor o igual a 2.");
} else {
  let parejas = "";
  let contadorParejas = 0;
  let operaciones = 0;

  for (let p = 2; p + 2 <= n; p++) {
    if (p > 2 && p % 2 === 0) {
      continue;
    }

    let pEsPrimo = true;
    for (let d = 2; d * d <= p; d++) {
      operaciones++;
      if (p % d === 0) {
        pEsPrimo = false;
        break;
      }
    }

    let qEsPrimo = false;
    if (pEsPrimo) {
      qEsPrimo = true;
      const q = p + 2;
      for (let d = 2; d * d <= q; d++) {
        operaciones++;
        if (q % d === 0) {
          qEsPrimo = false;
          break;
        }
      }
    }

    if (pEsPrimo && qEsPrimo) {
      parejas += `(${p}, ${p + 2}) `;
      contadorParejas++;
    }
  }

  if (contadorParejas === 0) {
    console.log(`Sin parejas · Parejas: 0 | Operaciones: ${operaciones}`);
  } else {
    console.log(`${parejas.trim()} · Parejas: ${contadorParejas} | Operaciones: ${operaciones}`);
  }
}
