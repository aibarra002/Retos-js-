const km = 42.5;
const minutos = 125;
const factorMillas = 0.621371;

const millas = Math.round(km * factorMillas * 100) / 100;
const horas = Math.floor(minutos / 60);
const minRestantes = minutos % 60;
const horasTotales = minutos / 60;
const velocidad = Math.round((km / horasTotales) * 10) / 10;

const resumen = `Recorrido: ${km} km (${millas} mi) | Duración: ${horas} h ${minRestantes} min | Velocidad: ${velocidad} km/h.`;

console.log(resumen);
