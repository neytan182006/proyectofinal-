# Banco de Equipo Médico Solidario — Back-End

Proyecto Final SC-609 Base de Datos NoSQL · Grupo 3

API REST con **Node.js + Express + MongoDB (mongoose)**, con la misma estructura del laboratorio de la Unidad 5.

## Requisitos
- Node.js
- MongoDB Community corriendo en `localhost:27017`, con `mongosh`
- Postman (para probar)

## Cómo correrlo
```bash
npm install          # instala express, mongoose, body-parser, cors y nodemon
npm run seed         # crea la BD BancoMedicoSolidario con las 12 colecciones e índices
npm run dev          # levanta la API en http://localhost:5000
```

## Endpoints (`/api/equipos`)
| Método | Ruta | Qué hace |
|---|---|---|
| GET | `/api/equipos` | Listar todos |
| GET | `/api/equipos?buscar=silla` | Buscar por nombre o marca (`$regex`) |
| GET | `/api/equipos?estado=Disponible&categoriaId=1` | Filtrar por estado y categoría (usa el índice compuesto) |
| GET | `/api/equipos/reporte/disponibles` | Reporte de equipos disponibles por categoría (`$match`, `$group`, `$lookup`) |
| GET | `/api/equipos/:id` | Obtener uno |
| POST | `/api/equipos` | Agregar (el `_id` numérico se asigna solo) |
| PUT | `/api/equipos/:id` | Actualizar |
| DELETE | `/api/equipos/:id` | Eliminar |

Ejemplo de body (POST):
```json
{
  "nombre": "Bastón de 4 puntas",
  "categoriaId": 2,
  "donanteId": 3,
  "marca": "Drive Medical",
  "caracteristicas": { "puntas": 4, "alturaRegulable": true },
  "modalidad": "Prestamo"
}
```
- `modalidad`: `Prestamo` | `Donacion`
- `estado`: `Disponible` | `Prestado` | `En reparacion` | `Dado de baja`
- `caracteristicas` es libre: cada tipo de equipo guarda sus propios atributos (esquema flexible).

## Base de datos `BancoMedicoSolidario`
12 colecciones del Avance 1, con 5 documentos cada una y `_id` numérico:

usuarios, beneficiarios, categorias, **equipos**, donaciones, solicitudes, prestamos, devoluciones, revisiones, mantenimientos, organizaciones, notificaciones.

- **Embebido:** `direccion` y `contacto` en usuarios, beneficiarios y organizaciones.
- **Referencial por `_id`:** equipos → categorias/usuarios; prestamos → solicitudes/beneficiarios/equipos/usuarios; etc.

Índices:
- `equipos.{categoriaId, estado}` (compuesto)
- `equipos.nombre` (simple)
- `usuarios.correo` (único)
- `prestamos.estado` (simple)

## Estructura
```
backend/
├── datos/
│   ├── crear_bd_banco_medico.js                 # script mongosh (12 colecciones + índices)
│   └── BancoMedico_Equipos.postman_collection.json
├── src/
│   ├── config/db.js
│   ├── models/Equipo.js
│   ├── services/equipoService.js
│   ├── controllers/equipoController.js
│   ├── routes/equipoRoutes.js
│   └── app.js
└── package.json
```

## Para el Front-End
La API tiene `cors` activado, así que `index.html` puede consumirla directo con `fetch('http://localhost:5000/api/equipos')`.
