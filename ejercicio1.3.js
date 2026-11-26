let color = "rojo";
console.log("Valor inicial de let:", color);

color = "azul";
console.log("Primer cambio:", color);

color = "verde";
console.log("Segundo cambio:", color);

const estado = "activo";
console.log("Valor inicial de const:", estado);

try {
  estado = "inactivo";
} catch (error) {
  console.log("No se puede reasignar const:", error.message);
}

try {
  estado = "finalizado";
} catch (error) {
  console.log("Tampoco se puede reasignar const por segunda vez:", error.message);
}

// Observacion: let permite reasignar su valor; const no permite reasignar la variable.
