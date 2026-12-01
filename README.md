# Proyecto Final SC-609 — Grupo 3 · Back-End

API REST con **Node.js + Express + MongoDB (mongoose)**, misma estructura del laboratorio de la Unidad 5.

## Requisitos
- Node.js
- MongoDB Community corriendo en `localhost:27017`, con `mongosh`
- Postman (para probar)

## Cómo correrlo
```bash
npm install          # instala express, mongoose, body-parser, cors y nodemon
npm run seed         # crea la BD ProyectoG3 con las 12 colecciones e índices
npm run dev          # levanta la API en http://localhost:5000
```

## Endpoints
| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/api/cursos` | Listar todos |
| GET | `/api/cursos?buscar=texto` | Buscar por nombre o código (`$regex`) |
| GET | `/api/cursos/:id` | Obtener uno |
| POST | `/api/cursos` | Agregar |
| PUT | `/api/cursos/:id` | Actualizar |
| DELETE | `/api/cursos/:id` | Eliminar |

Ejemplo de body (POST/PUT):
```json
{ "codigo": "SC-505", "nombre": "Ingeniería de Software", "descripcion": "Metodologías ágiles",
  "profesor": "Laura Jiménez Mora", "creditos": 4, "cupo": 30, "modalidad": "Presencial" }
```
`modalidad`: Presencial | Virtual | Híbrida — `estado`: Abierto | Cerrado.

## Base de datos `ProyectoG3` (12 colecciones, 5 documentos c/u)
Sedes, Carreras, Profesores, **Cursos**, Estudiantes, Aulas, Horarios, Matriculas, Evaluaciones, Calificaciones, Pagos, Usuarios.

Índices: `Cursos.codigo` (único), `Cursos.nombre`, `Estudiantes.carnet` (único), `Matriculas.{estudiante, cuatrimestre}` (compuesto).

## Estructura
```
backend/
├── datos/
│   ├── crear_bd_colecciones.js              # script mongosh (12 colecciones + índices)
│   └── Proyecto_G3_Cursos.postman_collection.json
├── src/
│   ├── config/db.js
│   ├── models/Curso.js
│   ├── services/cursoService.js
│   ├── controllers/cursoController.js
│   ├── routes/cursoRoutes.js
│   └── app.js
└── package.json
```

## Para el Front-End
La API tiene `cors` activado, así que `index.html` puede consumirla directo con `fetch('http://localhost:5000/api/cursos')`.
