// =====================================================================
// Proyecto Final SC-609 - Grupo 3
// Crea la BD ProyectoG3, sus 12 colecciones con datos iniciales e índices.
// Ejecutar:  mongosh --file datos/crear_bd_colecciones.js   (o: npm run seed)
// OJO: borra y vuelve a crear las colecciones (deja la BD limpia).
// =====================================================================

use("ProyectoG3");

const colecciones = ["Sedes", "Carreras", "Profesores", "Cursos", "Estudiantes", "Aulas",
  "Horarios", "Matriculas", "Evaluaciones", "Calificaciones", "Pagos", "Usuarios"];

colecciones.forEach(c => db.getCollection(c).drop());
colecciones.forEach(c => db.createCollection(c));

// ---------- 1. Sedes ----------
db.Sedes.insertMany([
  { _id: "S01", nombre: "Sede Central", provincia: "San José", direccion: "Barrio Tournón", telefono: "2206-8600" },
  { _id: "S02", nombre: "Sede Heredia", provincia: "Heredia", direccion: "Frente al Parque Central", telefono: "2260-1111" },
  { _id: "S03", nombre: "Sede Cartago", provincia: "Cartago", direccion: "300 m sur de la Basílica", telefono: "2551-2222" },
  { _id: "S04", nombre: "Sede Alajuela", provincia: "Alajuela", direccion: "Costado norte del Mercado", telefono: "2440-3333" },
  { _id: "S05", nombre: "Sede Virtual", provincia: "N/A", direccion: "Campus Virtual", telefono: "2206-8700" }
]);

// ---------- 2. Carreras ----------
db.Carreras.insertMany([
  { _id: "CA01", nombre: "Ingeniería en Sistemas", grado: "Bachillerato", duracion_cuatrimestres: 12, sede: "S01" },
  { _id: "CA02", nombre: "Ingeniería Industrial", grado: "Bachillerato", duracion_cuatrimestres: 12, sede: "S02" },
  { _id: "CA03", nombre: "Administración de Empresas", grado: "Bachillerato", duracion_cuatrimestres: 10, sede: "S03" },
  { _id: "CA04", nombre: "Diseño Gráfico", grado: "Diplomado", duracion_cuatrimestres: 6, sede: "S04" },
  { _id: "CA05", nombre: "Ciberseguridad", grado: "Licenciatura", duracion_cuatrimestres: 5, sede: "S05" }
]);

// ---------- 3. Profesores ----------
db.Profesores.insertMany([
  { _id: "P01", nombre: "Laura Jiménez Mora", correo: "ljimenez@proyecto.ac.cr", especialidad: "Bases de Datos", sede: "S01" },
  { _id: "P02", nombre: "Carlos Rojas Vargas", correo: "crojas@proyecto.ac.cr", especialidad: "Programación Web", sede: "S02" },
  { _id: "P03", nombre: "María Solano Castro", correo: "msolano@proyecto.ac.cr", especialidad: "Redes", sede: "S03" },
  { _id: "P04", nombre: "José Araya Quesada", correo: "jaraya@proyecto.ac.cr", especialidad: "Matemática", sede: "S04" },
  { _id: "P05", nombre: "Ana Vega Chaves", correo: "avega@proyecto.ac.cr", especialidad: "Seguridad", sede: "S05" }
]);

// ---------- 4. Cursos (la que usa la API: _id automático) ----------
db.Cursos.insertMany([
  { codigo: "SC-609", nombre: "Base de Datos NoSQL", descripcion: "Modelo documental y MongoDB", profesor: "Laura Jiménez Mora", creditos: 4, cupo: 30, modalidad: "Presencial", estado: "Abierto" },
  { codigo: "SC-403", nombre: "Desarrollo Web", descripcion: "Aplicaciones web con Node.js y Express", profesor: "Carlos Rojas Vargas", creditos: 4, cupo: 25, modalidad: "Híbrida", estado: "Abierto" },
  { codigo: "SC-204", nombre: "Principios de Redes", descripcion: "Modelo OSI, TCP/IP y subneteo", profesor: "María Solano Castro", creditos: 3, cupo: 20, modalidad: "Presencial", estado: "Abierto" },
  { codigo: "MA-101", nombre: "Cálculo I", descripcion: "Límites, derivadas e integrales", profesor: "José Araya Quesada", creditos: 4, cupo: 35, modalidad: "Virtual", estado: "Cerrado" },
  { codigo: "SC-701", nombre: "Seguridad Informática", descripcion: "Fundamentos de ciberseguridad", profesor: "Ana Vega Chaves", creditos: 3, cupo: 20, modalidad: "Virtual", estado: "Abierto" }
]);

// ---------- 5. Estudiantes ----------
db.Estudiantes.insertMany([
  { _id: "E01", carnet: "FI-2024-001", nombre: "Andrés Pérez Soto", correo: "aperez@est.ac.cr", carrera: "CA01", edad: 21 },
  { _id: "E02", carnet: "FI-2024-002", nombre: "Valeria Mora Rojas", correo: "vmora@est.ac.cr", carrera: "CA01", edad: 20 },
  { _id: "E03", carnet: "FI-2023-015", nombre: "Diego Castro León", correo: "dcastro@est.ac.cr", carrera: "CA02", edad: 23 },
  { _id: "E04", carnet: "FI-2022-030", nombre: "Sofía Ramírez Ulate", correo: "sramirez@est.ac.cr", carrera: "CA03", edad: 24 },
  { _id: "E05", carnet: "FI-2025-007", nombre: "Kevin Brenes Solís", correo: "kbrenes@est.ac.cr", carrera: "CA05", edad: 19 }
]);

// ---------- 6. Aulas ----------
db.Aulas.insertMany([
  { _id: "A01", numero: "Lab 31", tipo: "Laboratorio", capacidad: 30, sede: "S01" },
  { _id: "A02", numero: "Aula 12", tipo: "Teórica", capacidad: 40, sede: "S01" },
  { _id: "A03", numero: "Lab 5", tipo: "Laboratorio", capacidad: 25, sede: "S02" },
  { _id: "A04", numero: "Aula 8", tipo: "Teórica", capacidad: 35, sede: "S03" },
  { _id: "A05", numero: "Zoom 1", tipo: "Virtual", capacidad: 100, sede: "S05" }
]);

// ---------- 7. Horarios ----------
db.Horarios.insertMany([
  { _id: "H01", curso: "SC-609", dia: "Jueves", hora_inicio: "18:00", hora_fin: "21:00", aula: "A01" },
  { _id: "H02", curso: "SC-403", dia: "Lunes", hora_inicio: "18:00", hora_fin: "21:00", aula: "A03" },
  { _id: "H03", curso: "SC-204", dia: "Martes", hora_inicio: "08:00", hora_fin: "11:00", aula: "A04" },
  { _id: "H04", curso: "MA-101", dia: "Miércoles", hora_inicio: "13:00", hora_fin: "16:00", aula: "A05" },
  { _id: "H05", curso: "SC-701", dia: "Sábado", hora_inicio: "09:00", hora_fin: "12:00", aula: "A05" }
]);

// ---------- 8. Matriculas (relación embebida: lista de cursos dentro de la matrícula) ----------
db.Matriculas.insertMany([
  { _id: "M01", estudiante: "E01", cuatrimestre: "III-2026", cursos: ["SC-609", "SC-403"], fecha: new Date("2026-09-01") },
  { _id: "M02", estudiante: "E02", cuatrimestre: "III-2026", cursos: ["SC-609", "SC-204"], fecha: new Date("2026-09-02") },
  { _id: "M03", estudiante: "E03", cuatrimestre: "III-2026", cursos: ["MA-101"], fecha: new Date("2026-09-02") },
  { _id: "M04", estudiante: "E04", cuatrimestre: "III-2026", cursos: ["SC-403", "SC-701"], fecha: new Date("2026-09-03") },
  { _id: "M05", estudiante: "E05", cuatrimestre: "III-2026", cursos: ["SC-701", "SC-204", "SC-609"], fecha: new Date("2026-09-04") }
]);

// ---------- 9. Evaluaciones ----------
db.Evaluaciones.insertMany([
  { _id: "EV01", curso: "SC-609", nombre: "Simulación 1", porcentaje: 15, semana: 5 },
  { _id: "EV02", curso: "SC-609", nombre: "Proyecto Final", porcentaje: 35, semana: 14 },
  { _id: "EV03", curso: "SC-403", nombre: "Parcial", porcentaje: 25, semana: 7 },
  { _id: "EV04", curso: "SC-204", nombre: "Práctica Packet Tracer", porcentaje: 20, semana: 9 },
  { _id: "EV05", curso: "MA-101", nombre: "Examen Final", porcentaje: 30, semana: 15 }
]);

// ---------- 10. Calificaciones ----------
db.Calificaciones.insertMany([
  { _id: "CL01", estudiante: "E01", evaluacion: "EV01", nota: 92 },
  { _id: "CL02", estudiante: "E02", evaluacion: "EV01", nota: 85 },
  { _id: "CL03", estudiante: "E01", evaluacion: "EV03", nota: 78 },
  { _id: "CL04", estudiante: "E03", evaluacion: "EV05", nota: 64 },
  { _id: "CL05", estudiante: "E05", evaluacion: "EV04", nota: 99 }
]);

// ---------- 11. Pagos ----------
db.Pagos.insertMany([
  { _id: "PG01", estudiante: "E01", monto: 285000, metodo: "Tarjeta", estado: "Pagado", fecha: new Date("2026-09-01") },
  { _id: "PG02", estudiante: "E02", monto: 285000, metodo: "SINPE", estado: "Pagado", fecha: new Date("2026-09-02") },
  { _id: "PG03", estudiante: "E03", monto: 142500, metodo: "Transferencia", estado: "Pendiente", fecha: new Date("2026-09-02") },
  { _id: "PG04", estudiante: "E04", monto: 285000, metodo: "Tarjeta", estado: "Pagado", fecha: new Date("2026-09-03") },
  { _id: "PG05", estudiante: "E05", monto: 427500, metodo: "SINPE", estado: "Pendiente", fecha: new Date("2026-09-04") }
]);

// ---------- 12. Usuarios ----------
db.Usuarios.insertMany([
  { _id: "U01", usuario: "admin", rol: "Administrador", correo: "admin@proyecto.ac.cr", activo: true },
  { _id: "U02", usuario: "ljimenez", rol: "Profesor", correo: "ljimenez@proyecto.ac.cr", activo: true },
  { _id: "U03", usuario: "crojas", rol: "Profesor", correo: "crojas@proyecto.ac.cr", activo: true },
  { _id: "U04", usuario: "aperez", rol: "Estudiante", correo: "aperez@est.ac.cr", activo: true },
  { _id: "U05", usuario: "kbrenes", rol: "Estudiante", correo: "kbrenes@est.ac.cr", activo: false }
]);

// ---------- Índices ----------
db.Cursos.createIndex({ codigo: 1 }, { unique: true });   // índice único (no se repite el código)
db.Cursos.createIndex({ nombre: 1 });                      // índice simple para búsquedas
db.Estudiantes.createIndex({ carnet: 1 }, { unique: true });
db.Matriculas.createIndex({ estudiante: 1, cuatrimestre: 1 }); // índice compuesto

// ---------- Resumen ----------
print("\nBD ProyectoG3 creada. Documentos por colección:");
colecciones.forEach(c => print("  " + c + ": " + db.getCollection(c).countDocuments()));
print("\nÍndices de Cursos:");
printjson(db.Cursos.getIndexes().map(i => i.name));
