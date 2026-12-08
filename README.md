# Banco de Equipo Médico Solidario

Proyecto Final SC-609 Base de Datos NoSQL · Universidad Fidélitas · Grupo 3

Aplicación web para el préstamo y la donación de equipo médico (sillas de ruedas, muletas, andaderas, camas ortopédicas), con MongoDB.

| Carpeta | Contenido |
|---|---|
| [`backend/`](backend/) | API REST Node.js + Express + MongoDB, y script de la BD `BancoMedicoSolidario` (12 colecciones) |
| [`frontend/`](frontend/) | Interfaz web HTML + JavaScript + Bootstrap 5.3.3 + CSS personalizado |

Instrucciones para correr el Back-End: ver [`backend/README.md`](backend/README.md).

## Front-End con Bootstrap 5

Bootstrap **5.3.3 está integrado** mediante CDN (jsDelivr), con comprobación de integridad SRI para CSS y JavaScript. Se necesita conexión a Internet para cargar estos recursos. El CSS personalizado se carga después de Bootstrap para conservar la paleta verde, el encabezado con degradado, las tarjetas y la identidad visual del proyecto.

Se utilizan clases y componentes reales de Bootstrap:

| Elemento | Integración |
|---|---|
| Formularios, búsqueda y filtros | `form-label`, `form-control`, `form-select`, `form-text` |
| Botones estáticos y generados por JavaScript | `btn`, `btn-primary`, `btn-outline-primary`, `btn-outline-danger`, `btn-sm` |
| Tabla dinámica de inventario | `table`, `table-hover`, `align-middle`, `table-responsive` y distintivos `badge` |
| Indicadores de inventario | `card`, `h-100` y columnas responsive |
| Registro, edición y consulta de detalle | Componente JavaScript `bootstrap.Modal`, con `modal-dialog`, `modal-content`, `modal-header`, `modal-body` y `modal-footer` |
| Distribución responsive | `container`, `row`, `col-6`, `col-md-3` y columnas adaptables para filtros |

`frontend/app.js` conserva los identificadores de los controles y las solicitudes a **`http://localhost:5000/api/equipos`**: GET para inventario y detalle, POST para crear, PUT para editar y DELETE para eliminar. La búsqueda por nombre o marca y el filtro de estado se combinan sobre el inventario cargado. El reporte utiliza `GET /api/equipos/reporte/disponibles`.

### Ejecutar la interfaz

1. Iniciar MongoDB y la API siguiendo las instrucciones del Back-End.
2. Desde la raíz del proyecto, servir los archivos estáticos:

   ```bash
   python3 -m http.server 8080 --directory frontend
   ```

3. Abrir **http://localhost:8080** en el navegador. El Front-End no requiere compilación ni instalación de paquetes npm.

### Verificación de la integración

Se verificaron en Chromium, con respuestas de API simuladas, los flujos de creación, listado, detalle, edición y eliminación; búsqueda y filtro combinados; actualización de indicadores y reportes; rechazo de características JSON inválidas; errores de guardado y bloqueo del cierre del modal durante el envío. También se comprobó la ausencia de desbordamiento horizontal de la página en anchos de 375, 768 y 1440 px (la tabla tiene desplazamiento propio).

La API real no estaba disponible en el entorno de esta verificación. Para completar la comprobación con MongoDB en ejecución:

1. Registrar un equipo de prueba y comprobar que cambian la tabla, los indicadores y el reporte.
2. Buscarlo por nombre o marca y combinar la búsqueda con el filtro de estado.
3. Abrir **Ver**, cerrar el detalle y usar **Editar** para cambiar sus datos y estado.
4. Eliminar el equipo de prueba, aceptar la confirmación y comprobar la actualización del inventario.
5. Pulsar **Actualizar reporte** y verificar los resultados por categoría.
