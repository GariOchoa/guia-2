
let libros = [
  {titulo: "Cien años de soledad", autor: "G. García Márquez", año: 1967},
  {titulo: "Don Quijote", autor: "Miguel de Cervantes", año: 1605},
  {titulo: "El Principito", autor: "Antoine de Saint-Exupéry", año: 1943},
  {titulo: "1984", autor: "George Orwell", año: 1949},
  {titulo: "Harry Potter y la piedra filosofal", autor: "J.K. Rowling", año: 1997},
  {titulo: "Los juegos del hambre", autor: "Suzanne Collins", año: 2008},
  {titulo: "Crepúsculo", autor: "Stephenie Meyer", año: 2005},
  {titulo: "El código Da Vinci", autor: "Dan Brown", año: 2003},
  {titulo: "Sapiens", autor: "Yuval Noah Harari", año: 2011},
  {titulo: "El alquimista", autor: "Paulo Coelho", año: 1988}
];

let pila = [];

function mostrarMenu() {
  let opcion;
  do {
    opcion = parseInt(prompt(
      "Menú de Ejercicios:\n1. Mostrar todos los libros\n2. Buscar libro por título\n3. Contar libros después del 2000\n4. Concatenar títulos\n5. Actualizar año de un libro\n6. Agregar libros a la pila (push)\n7. Eliminar último libro (pop)\n8. Ver libro en la cima (peek)\n9. Verificar si la pila está vacía\n10. Vaciar pila\n0. Salir"
    ));
    if (opcion === 1) {
      for (let i = 0; i < libros.length; i++) {
        console.log(libros[i].titulo + " - " + libros[i].autor + " - " + libros[i].año);
      }
    } else if (opcion === 2) {
      let titulo = prompt("Ingrese el título del libro:");
      let encontrado = false;
      for (let i = 0; i < libros.length; i++) {
        if (libros[i].titulo.toLowerCase() === titulo.toLowerCase()) {
          console.log("Libro encontrado:", libros[i]);
          encontrado = true;
          break;
        }
      }
      if (!encontrado) console.log("Libro no encontrado");
    } else if (opcion === 3) {
      let contador = 0;
      for (let i = 0; i < libros.length; i++) {
        if (libros[i].año > 2000) contador++;
      }
      console.log("Libros publicados después del 2000:", contador);
    } else if (opcion === 4) {
      let texto = "";
      for (let i = 0; i < libros.length; i++) {
        texto += libros[i].titulo;
        if (i < libros.length - 1) texto += " - ";
      }
      console.log(texto);
    } else if (opcion === 5) {
      let titulo = prompt("Ingrese el título del libro a actualizar:");
      let nuevoAño = parseInt(prompt("Ingrese el nuevo año:"));
      let modificado = false;
      for (let i = 0; i < libros.length; i++) {
        if (libros[i].titulo.toLowerCase() === titulo.toLowerCase()) {
          libros[i].año = nuevoAño;
          console.log("Año actualizado:", libros[i]);
          modificado = true;
          break;
        }
      }
      if (!modificado) console.log("Libro no encontrado");
    } else if (opcion === 6) {
      for (let i = 0; i < libros.length; i++) {
        pila.push(libros[i]);
      }
      console.log("Pila actual:", pila);
    } else if (opcion === 7) {
      if (pila.length > 0) {
        let eliminado = pila.pop();
        console.log("Libro eliminado:", eliminado);
      } else {
        console.log("La pila está vacía");
      }
    } else if (opcion === 8) {
      if (pila.length > 0) {
        console.log("Libro en la cima:", pila[pila.length - 1]);
      } else {
        console.log("La pila está vacía");
      }
    } else if (opcion === 9) {
      if (pila.length === 0) {
        console.log("La pila está vacía");
      } else {
        console.log("La pila tiene " + pila.length + " libros");
      }
    } else if (opcion === 10) {
      while (pila.length > 0) {
        pila.pop();
      }
      console.log("La pila se ha vaciado completamente");
    }
  } while (opcion !== 0);
}

mostrarMenu();
