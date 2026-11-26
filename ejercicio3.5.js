let csv = "manzana,pera,uva,mango,banano";
const frutas = csv.split(",");

console.log("Cantidad de elementos:", frutas.length);
console.log("Array unido con guiones:", frutas.join("-"));
