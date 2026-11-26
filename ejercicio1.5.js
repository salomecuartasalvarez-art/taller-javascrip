let x = "Estoy fuera del bloque";

{
  let y = "Estoy dentro del bloque";
  console.log("y dentro del bloque:", y);
}

console.log("x fuera del bloque:", x);

try {
  console.log("y fuera del bloque:", y);
} catch (error) {
  console.log("No se puede acceder a y fuera del bloque:", error.message);
}

// let tiene alcance de bloque: y solo existe dentro de las llaves donde se declaro.