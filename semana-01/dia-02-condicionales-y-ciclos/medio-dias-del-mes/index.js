const mesTexto = "2";
const anioTexto = "2024";

const mes = Number(mesTexto);
const anio = Number(anioTexto);

if (Number.isNaN(mes)) {
  console.log("Entrada inválida: el mes debe ser un número.");
} else if (mes < 1 || mes > 12 || mes % 1 !== 0) {
  console.log("Entrada inválida: el mes debe estar entre 1 y 12.");
} else if (Number.isNaN(anio) || anio <= 0 || anio % 1 !== 0) {
  console.log("Entrada inválida: el año debe ser un entero positivo.");
} else {
  const esBisiesto = (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
  let dias = 0;

  switch (mes) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
      dias = 31;
      break;

    case 4:
    case 6:
    case 9:
    case 11:
      dias = 30;
      break;

    case 2:
      dias = esBisiesto ? 29 : 28;
      break;

    default:
      dias = 0;
  }

  console.log(dias);
}
