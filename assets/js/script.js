let cantidad = parseInt(prompt("Ingrese la cantidad de palabras:"));

let list = [];
for (let i = 0; i < cantidad; i++) {
  contador = i + 1;
  let palabra = prompt("Ingrese palabra número " + contador + ":");
  list.push(palabra);
}

const contarVocales = (palabra) => {
  const vocales = "aeiouAEIOU";
  let cantidadVocales = 0;
  for (const letra of palabra) {
    if (vocales.includes(letra.toLowerCase())) {
      cantidadVocales++;
    }
  }
  return cantidadVocales;
};

const palabraNueva = list.join("");
const vocales = contarVocales(palabraNueva);

console.log(
  "Todas las palabras ingresadas en total tienen %d vocales.",
  vocales
);
