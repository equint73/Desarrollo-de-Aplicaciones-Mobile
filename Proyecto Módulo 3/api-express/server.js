const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const libros = [
  { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez", categoria: "Novela" },
  { id: 2, titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", categoria: "Clásico" },
  { id: 3, titulo: "El principito", autor: "Antoine de Saint-Exupéry", categoria: "Fábula" },
  { id: 4, titulo: "1984", autor: "George Orwell", categoria: "Distopía" },
  { id: 5, titulo: "Fahrenheit 451", autor: "Ray Bradbury", categoria: "Distopía" },
  { id: 6, titulo: "Crónica de una muerte anunciada", autor: "Gabriel García Márquez", categoria: "Novela" },
  { id: 7, titulo: "La metamorfosis", autor: "Franz Kafka", categoria: "Novela" },
  { id: 8, titulo: "Rayuela", autor: "Julio Cortázar", categoria: "Novela" },
  { id: 9, titulo: "Pedro Páramo", autor: "Juan Rulfo", categoria: "Novela" },
  { id: 10, titulo: "El hobbit", autor: "J. R. R. Tolkien", categoria: "Fantasía" }
];

app.get("/", (_req, res) => {
  res.json({
    mensaje: "API funcionando",
    endpoint: "/api/libros?q=texto"
  });
});

// GET /api/libros?q=garcia
// El querystring "q" filtra por título, autor o categoría.
app.get("/api/libros", (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();

  if (!q) {
    return res.json(libros);
  }

  const resultados = libros.filter((libro) =>
    libro.titulo.toLowerCase().includes(q) ||
    libro.autor.toLowerCase().includes(q) ||
    libro.categoria.toLowerCase().includes(q)
  );

  res.json(resultados);
});

app.get("/api/libros/:id", (req, res) => {
  const id = Number(req.params.id);
  const libro = libros.find((item) => item.id === id);

  if (!libro) {
    return res.status(404).json({ mensaje: "Libro no encontrado" });
  }

  res.json(libro);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`API disponible en http://localhost:${PORT}`);
});
