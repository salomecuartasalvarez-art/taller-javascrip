let precio = "350";
console.log("Precio inicial:", precio, "| Tipo:", typeof precio);

precio = Number(precio);
console.log("Precio convertido a numero:", precio, "| Tipo:", typeof precio);

precio += 100;
console.log("Precio despues de sumar 100:", precio);

precio = String(precio);
console.log("Precio convertido a string:", precio, "| Tipo:", typeof precio);

precio += " pesos colombianos";
console.log("Precio final:", precio);