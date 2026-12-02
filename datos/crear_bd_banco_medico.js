// =====================================================================
// Proyecto Final SC-609 - Grupo 3 - Banco de Equipo Médico Solidario
// Crea la BD BancoMedicoSolidario con las 12 colecciones del Avance 1,
// datos iniciales (5 documentos c/u) e índices.
// Ejecutar:  mongosh --file datos/crear_bd_banco_medico.js   (o: npm run seed)
// OJO: borra y vuelve a crear las colecciones (deja la BD limpia).
// =====================================================================

use("BancoMedicoSolidario");

const colecciones = ["usuarios", "beneficiarios", "categorias", "equipos", "donaciones", "solicitudes",
  "prestamos", "devoluciones", "revisiones", "mantenimientos", "organizaciones", "notificaciones"];

colecciones.forEach(c => db.getCollection(c).drop());
colecciones.forEach(c => db.createCollection(c));

// ---------- 1. usuarios (dirección embebida) ----------
db.usuarios.insertMany([
  { _id: 1, nombre: "Matias Camacho", correo: "matias@gmail.com", telefono: "8888-1111", rol: "donante", direccion: { provincia: "San Jose", canton: "Central" }, fechaRegistro: new Date("2026-10-01") },
  { _id: 2, nombre: "Laura Solano", correo: "laura.solano@gmail.com", telefono: "8888-2222", rol: "donante", direccion: { provincia: "Heredia", canton: "Barva" }, fechaRegistro: new Date("2026-10-02") },
  { _id: 3, nombre: "Pedro Vargas", correo: "pvargas@gmail.com", telefono: "8888-3333", rol: "donante", direccion: { provincia: "Cartago", canton: "Paraiso" }, fechaRegistro: new Date("2026-10-03") },
  { _id: 4, nombre: "Ana Quesada", correo: "aquesada@bancomedico.org", telefono: "8888-4444", rol: "voluntario", direccion: { provincia: "San Jose", canton: "Goicoechea" }, fechaRegistro: new Date("2026-10-04") },
  { _id: 5, nombre: "Neytan Bourrouet", correo: "admin@bancomedico.org", telefono: "8888-5555", rol: "administrador", direccion: { provincia: "San Jose", canton: "Montes de Oca" }, fechaRegistro: new Date("2026-10-01") }
]);

// ---------- 2. beneficiarios (contacto embebido) ----------
db.beneficiarios.insertMany([
  { _id: 1, nombre: "Rosa Jiménez", edad: 78, condicion: "Adulto mayor", equipoRequerido: "Andadera", contacto: { telefono: "7000-1111", cuidador: "Carlos Jiménez" }, direccion: { provincia: "San Jose", canton: "Desamparados" } },
  { _id: 2, nombre: "Luis Mora", edad: 35, condicion: "Recuperación de cirugía", equipoRequerido: "Muletas", contacto: { telefono: "7000-2222", cuidador: null }, direccion: { provincia: "Alajuela", canton: "Central" } },
  { _id: 3, nombre: "Elena Castro", edad: 62, condicion: "Discapacidad motora", equipoRequerido: "Silla de ruedas", contacto: { telefono: "7000-3333", cuidador: "Marta Castro" }, direccion: { provincia: "Puntarenas", canton: "Esparza" } },
  { _id: 4, nombre: "Jorge Rojas", edad: 85, condicion: "Adulto mayor", equipoRequerido: "Cama ortopédica", contacto: { telefono: "7000-4444", cuidador: "Silvia Rojas" }, direccion: { provincia: "Guanacaste", canton: "Liberia" } },
  { _id: 5, nombre: "Daniela Brenes", edad: 19, condicion: "Fractura de pierna", equipoRequerido: "Silla de ruedas", contacto: { telefono: "7000-5555", cuidador: "Ana Brenes" }, direccion: { provincia: "Heredia", canton: "Santo Domingo" } }
]);

// ---------- 3. categorias ----------
db.categorias.insertMany([
  { _id: 1, nombre: "Sillas de ruedas", descripcion: "Equipos utilizados para facilitar la movilidad de personas con dificultades para caminar.", estado: "Activa" },
  { _id: 2, nombre: "Muletas y bastones", descripcion: "Apoyo para caminar durante la recuperación.", estado: "Activa" },
  { _id: 3, nombre: "Andaderas", descripcion: "Soporte estable para personas con poco equilibrio.", estado: "Activa" },
  { _id: 4, nombre: "Camas ortopédicas", descripcion: "Camas manuales o eléctricas para cuidados en casa.", estado: "Activa" },
  { _id: 5, nombre: "Otros equipos ortopédicos", descripcion: "Sillas de baño, collarines, férulas y similares.", estado: "Activa" }
]);

// ---------- 4. equipos (caracteristicas flexibles según el tipo: schema-less) ----------
db.equipos.insertMany([
  { _id: 1, nombre: "Silla de ruedas manual", categoriaId: 1, donanteId: 1, marca: "Drive Medical", caracteristicas: { tipo: "Manual", material: "Aluminio", plegable: true }, modalidad: "Prestamo", estado: "Disponible", fechaIngreso: new Date("2026-10-12") },
  { _id: 2, nombre: "Muletas axilares", categoriaId: 2, donanteId: 2, marca: "Invacare", caracteristicas: { alturaRegulable: true, alturaMinCm: 115, alturaMaxCm: 135 }, modalidad: "Prestamo", estado: "Prestado", fechaIngreso: new Date("2026-10-13") },
  { _id: 3, nombre: "Andadera con ruedas", categoriaId: 3, donanteId: 3, marca: "Medline", caracteristicas: { ruedas: 4, frenos: true, asiento: true }, modalidad: "Donacion", estado: "Disponible", fechaIngreso: new Date("2026-10-14") },
  { _id: 4, nombre: "Cama ortopédica eléctrica", categoriaId: 4, donanteId: 1, marca: "Hill-Rom", caracteristicas: { tipo: "Eléctrica", posiciones: 3, barandas: true }, modalidad: "Prestamo", estado: "En reparacion", fechaIngreso: new Date("2026-10-15") },
  { _id: 5, nombre: "Silla de ruedas deportiva", categoriaId: 1, donanteId: 2, marca: "Karma", caracteristicas: { tipo: "Manual", anchoAsientoCm: 45, tipoRueda: "Neumática" }, modalidad: "Prestamo", estado: "Disponible", fechaIngreso: new Date("2026-10-16") }
]);

// ---------- 5. donaciones ----------
db.donaciones.insertMany([
  { _id: 1, donanteId: 1, equipoId: 1, fechaDonacion: new Date("2026-10-12"), estadoRecibido: "Bueno", observaciones: "Incluye cojín" },
  { _id: 2, donanteId: 2, equipoId: 2, fechaDonacion: new Date("2026-10-13"), estadoRecibido: "Bueno", observaciones: "" },
  { _id: 3, donanteId: 3, equipoId: 3, fechaDonacion: new Date("2026-10-14"), estadoRecibido: "Excelente", observaciones: "Casi sin uso" },
  { _id: 4, donanteId: 1, equipoId: 4, fechaDonacion: new Date("2026-10-15"), estadoRecibido: "Regular", observaciones: "Motor con ruido" },
  { _id: 5, donanteId: 2, equipoId: 5, fechaDonacion: new Date("2026-10-16"), estadoRecibido: "Bueno", observaciones: "" }
]);

// ---------- 6. solicitudes ----------
db.solicitudes.insertMany([
  { _id: 1, beneficiarioId: 3, categoriaId: 1, fechaSolicitud: new Date("2026-10-20"), motivo: "Movilidad diaria", estado: "Aprobada" },
  { _id: 2, beneficiarioId: 2, categoriaId: 2, fechaSolicitud: new Date("2026-10-21"), motivo: "Recuperación de rodilla", estado: "Aprobada" },
  { _id: 3, beneficiarioId: 1, categoriaId: 3, fechaSolicitud: new Date("2026-10-25"), motivo: "Riesgo de caídas", estado: "Pendiente" },
  { _id: 4, beneficiarioId: 4, categoriaId: 4, fechaSolicitud: new Date("2026-10-28"), motivo: "Cuidados en casa", estado: "En espera" },
  { _id: 5, beneficiarioId: 5, categoriaId: 1, fechaSolicitud: new Date("2026-11-01"), motivo: "Fractura temporal", estado: "Aprobada" }
]);

// ---------- 7. prestamos (referencias por _id) ----------
db.prestamos.insertMany([
  { _id: 1, solicitudId: 1, beneficiarioId: 3, equipoId: 1, administradorId: 5, fechaPrestamo: new Date("2026-10-22"), fechaDevolucionEsperada: new Date("2026-11-22"), fechaDevolucionReal: new Date("2026-11-02"), estado: "Finalizado", observaciones: "Silla entregada en buen estado" },
  { _id: 2, solicitudId: 2, beneficiarioId: 2, equipoId: 2, administradorId: 5, fechaPrestamo: new Date("2026-10-23"), fechaDevolucionEsperada: new Date("2026-12-23"), fechaDevolucionReal: null, estado: "Activo", observaciones: "" },
  { _id: 3, solicitudId: 5, beneficiarioId: 5, equipoId: 5, administradorId: 5, fechaPrestamo: new Date("2026-11-03"), fechaDevolucionEsperada: new Date("2026-11-20"), fechaDevolucionReal: new Date("2026-11-19"), estado: "Finalizado", observaciones: "" },
  { _id: 4, solicitudId: 1, beneficiarioId: 3, equipoId: 5, administradorId: 4, fechaPrestamo: new Date("2026-11-05"), fechaDevolucionEsperada: new Date("2026-11-25"), fechaDevolucionReal: new Date("2026-11-24"), estado: "Finalizado", observaciones: "Préstamo de reemplazo" },
  { _id: 5, solicitudId: 2, beneficiarioId: 2, equipoId: 3, administradorId: 4, fechaPrestamo: new Date("2026-10-01"), fechaDevolucionEsperada: new Date("2026-10-31"), fechaDevolucionReal: new Date("2026-10-30"), estado: "Finalizado", observaciones: "" }
]);

// ---------- 8. devoluciones ----------
db.devoluciones.insertMany([
  { _id: 1, prestamoId: 1, equipoId: 1, fechaDevolucion: new Date("2026-11-02"), estadoEquipo: "Bueno", recibidoPor: 5 },
  { _id: 2, prestamoId: 3, equipoId: 5, fechaDevolucion: new Date("2026-11-19"), estadoEquipo: "Bueno", recibidoPor: 5 },
  { _id: 3, prestamoId: 4, equipoId: 5, fechaDevolucion: new Date("2026-11-24"), estadoEquipo: "Regular", recibidoPor: 4 },
  { _id: 4, prestamoId: 5, equipoId: 3, fechaDevolucion: new Date("2026-10-30"), estadoEquipo: "Excelente", recibidoPor: 4 },
  { _id: 5, prestamoId: 1, equipoId: 1, fechaDevolucion: new Date("2026-11-02"), estadoEquipo: "Bueno", recibidoPor: 4, observaciones: "Segunda revisión del recibido" }
]);

// ---------- 9. revisiones ----------
db.revisiones.insertMany([
  { _id: 1, equipoId: 1, revisadoPor: 4, fecha: new Date("2026-10-12"), momento: "Ingreso", resultado: "Apto" },
  { _id: 2, equipoId: 1, revisadoPor: 4, fecha: new Date("2026-11-02"), momento: "Devolución", resultado: "Apto" },
  { _id: 3, equipoId: 4, revisadoPor: 5, fecha: new Date("2026-10-15"), momento: "Ingreso", resultado: "Requiere reparación" },
  { _id: 4, equipoId: 5, revisadoPor: 4, fecha: new Date("2026-11-24"), momento: "Devolución", resultado: "Apto con observaciones" },
  { _id: 5, equipoId: 3, revisadoPor: 5, fecha: new Date("2026-10-30"), momento: "Devolución", resultado: "Apto" }
]);

// ---------- 10. mantenimientos ----------
db.mantenimientos.insertMany([
  { _id: 1, equipoId: 4, tipo: "Correctivo", descripcion: "Cambio de motor", costo: 45000, fechaInicio: new Date("2026-10-16"), fechaFin: null, estado: "En proceso" },
  { _id: 2, equipoId: 1, tipo: "Preventivo", descripcion: "Lubricación de ruedas", costo: 5000, fechaInicio: new Date("2026-11-03"), fechaFin: new Date("2026-11-03"), estado: "Finalizado" },
  { _id: 3, equipoId: 5, tipo: "Correctivo", descripcion: "Cambio de neumático", costo: 12000, fechaInicio: new Date("2026-11-25"), fechaFin: new Date("2026-11-26"), estado: "Finalizado" },
  { _id: 4, equipoId: 3, tipo: "Preventivo", descripcion: "Ajuste de frenos", costo: 3000, fechaInicio: new Date("2026-10-31"), fechaFin: new Date("2026-10-31"), estado: "Finalizado" },
  { _id: 5, equipoId: 2, tipo: "Preventivo", descripcion: "Cambio de gomas", costo: 2500, fechaInicio: new Date("2026-10-13"), fechaFin: new Date("2026-10-13"), estado: "Finalizado" }
]);

// ---------- 11. organizaciones ----------
db.organizaciones.insertMany([
  { _id: 1, nombre: "Asociación Acompáñame", tipo: "ONG", contacto: { telefono: "2445-0000", correo: "info@acompaname.org" }, rol: "Punto de acopio", provincia: "Alajuela" },
  { _id: 2, nombre: "Municipalidad de San José", tipo: "Municipalidad", contacto: { telefono: "2547-6000", correo: "social@msj.go.cr" }, rol: "Difusión", provincia: "San Jose" },
  { _id: 3, nombre: "Asociación Comunal de Paraíso", tipo: "Asociación comunal", contacto: { telefono: "2574-1111", correo: "adiparaiso@gmail.com" }, rol: "Punto de acopio", provincia: "Cartago" },
  { _id: 4, nombre: "Fundación Manos Unidas", tipo: "ONG", contacto: { telefono: "2222-3333", correo: "contacto@manosunidas.org" }, rol: "Donante institucional", provincia: "Heredia" },
  { _id: 5, nombre: "Municipalidad de Liberia", tipo: "Municipalidad", contacto: { telefono: "2690-0000", correo: "social@muniliberia.go.cr" }, rol: "Difusión", provincia: "Guanacaste" }
]);

// ---------- 12. notificaciones ----------
db.notificaciones.insertMany([
  { _id: 1, usuarioId: 5, tipo: "Solicitud", mensaje: "Nueva solicitud de andadera (#3)", fecha: new Date("2026-10-25"), leida: false },
  { _id: 2, usuarioId: 5, tipo: "Préstamo", mensaje: "Préstamo #2 vence el 23/12", fecha: new Date("2026-12-16"), leida: false },
  { _id: 3, usuarioId: 1, tipo: "Donación", mensaje: "Su silla de ruedas ya fue prestada", fecha: new Date("2026-10-22"), leida: true },
  { _id: 4, usuarioId: 4, tipo: "Devolución", mensaje: "Equipo #5 devuelto, requiere revisión", fecha: new Date("2026-11-24"), leida: true },
  { _id: 5, usuarioId: 5, tipo: "Mantenimiento", mensaje: "Cama #4 sigue en reparación", fecha: new Date("2026-11-30"), leida: false }
]);

// ---------- Índices ----------
db.equipos.createIndex({ categoriaId: 1, estado: 1 });  // compuesto: consulta de disponibilidad por tipo
db.equipos.createIndex({ nombre: 1 });                  // simple: búsquedas por nombre
db.usuarios.createIndex({ correo: 1 }, { unique: true }); // único: no se repite el correo
db.prestamos.createIndex({ estado: 1 });                // préstamos activos / vencidos

// ---------- Resumen ----------
print("\nBD BancoMedicoSolidario creada. Documentos por colección:");
colecciones.forEach(c => print("  " + c + ": " + db.getCollection(c).countDocuments()));
print("\nÍndices de equipos:");
printjson(db.equipos.getIndexes().map(i => i.name));
