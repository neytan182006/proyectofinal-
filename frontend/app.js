'use strict';

const API_EQUIPOS = 'http://localhost:5000/api/equipos';

const etiquetasModalidad = {
    Prestamo: 'Préstamo',
    Donacion: 'Donación'
};

const etiquetasEstado = {
    'En reparacion': 'En reparación'
};

const tabla = document.getElementById('equipos');
const mensaje = document.getElementById('mensaje');
const buscar = document.getElementById('buscar');
const estado = document.getElementById('estado');

const registro = document.getElementById('registro');
const formulario = document.getElementById('form-equipo');
const tituloRegistro = document.getElementById('titulo-registro');
const errorRegistro = document.getElementById('error-registro');
const guardar = document.getElementById('guardar-equipo');
const cancelar = document.getElementById('cancelar-registro');
const abrirRegistro = document.getElementById('abrir-registro');

const detalle = document.getElementById('detalle-equipo');
const modalRegistro = new bootstrap.Modal(registro);
const modalDetalle = new bootstrap.Modal(detalle);
let origenRegistro = null;
let origenDetalle = null;
const mensajeDetalle = document.getElementById('mensaje-detalle');
const datosDetalle = document.getElementById('datos-detalle');

const mensajeReporte = document.getElementById('mensaje-reporte');
const resultadosReporte = document.getElementById('resultados-reporte');
const botonReporte = document.getElementById('actualizar-reporte');

let equipos = [];
let inventarioDisponible = false;
let idEditando = null;
let consultaDetalle = null;
let consultaReporte = null;

async function solicitarEquipos(ruta = '', opciones) {
    const respuesta = await fetch(`${API_EQUIPOS}${ruta}`, opciones);

    if (!respuesta.ok) {
        const detalleError = await respuesta.json().catch(() => ({}));
        throw new Error(
            detalleError.error || `La API respondió con el código ${respuesta.status}.`
        );
    }

    return respuesta;
}

function mostrarMensaje(elemento, texto = '', esError = false) {
    elemento.textContent = texto;
    elemento.hidden = !texto;
    elemento.classList.toggle('error', esError);
}

function actualizarResumen() {
    document.getElementById('total-equipos').textContent = equipos.length;
    document.getElementById('total-disponibles').textContent =
        equipos.filter(equipo => equipo.estado === 'Disponible').length;
    document.getElementById('total-prestados').textContent =
        equipos.filter(equipo => equipo.estado === 'Prestado').length;
    document.getElementById('total-reparacion').textContent =
        equipos.filter(equipo => equipo.estado === 'En reparacion').length;
}

function crearBotonAccion(texto, nombreEquipo, accion) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'btn btn-outline-primary btn-sm';
    boton.textContent = texto;
    boton.setAttribute('aria-label', `${texto} ${nombreEquipo}`);
    boton.addEventListener('click', () => accion(boton));
    return boton;
}

function mostrarEquipos() {
    if (!inventarioDisponible) return;

    const texto = buscar.value.trim().toLowerCase();
    const estadoSeleccionado = estado.value;

    const resultados = equipos.filter(equipo => {
        const nombre = equipo.nombre.toLowerCase();
        const marca = (equipo.marca || '').toLowerCase();
        const coincideTexto = nombre.includes(texto) || marca.includes(texto);
        const coincideEstado =
            !estadoSeleccionado || equipo.estado === estadoSeleccionado;

        return coincideTexto && coincideEstado;
    });

    tabla.replaceChildren();

    for (const equipo of resultados) {
        const fila = tabla.insertRow();
        fila.insertCell().textContent = equipo.nombre;
        fila.insertCell().textContent = equipo.marca || 'Sin marca';
        fila.insertCell().textContent =
            etiquetasModalidad[equipo.modalidad] ?? equipo.modalidad;

        const distintivoEstado = document.createElement('span');
        distintivoEstado.className = 'badge estado-equipo';
        distintivoEstado.dataset.estado = equipo.estado;
        distintivoEstado.textContent =
            etiquetasEstado[equipo.estado] ?? equipo.estado;
        fila.insertCell().append(distintivoEstado);

        const ver = crearBotonAccion('Ver', equipo.nombre, () => {
            verEquipo(equipo._id);
        });
        const editar = crearBotonAccion('Editar', equipo.nombre, () => {
            abrirFormulario(equipo);
        });
        const eliminar = crearBotonAccion('Eliminar', equipo.nombre, boton => {
            eliminarEquipo(equipo, boton);
        });
        eliminar.classList.add('boton-eliminar');
        eliminar.classList.replace('btn-outline-primary', 'btn-outline-danger');

        const acciones = fila.insertCell();
        acciones.className = 'acciones-equipo';
        acciones.append(ver, editar, eliminar);
    }

    mostrarMensaje(
        mensaje,
        resultados.length
            ? `Equipos encontrados: ${resultados.length}`
            : 'No se encontraron equipos.'
    );
}

async function cargarEquipos() {
    mostrarMensaje(mensaje, 'Cargando equipos…');

    try {
        const respuesta = await solicitarEquipos();
        equipos = await respuesta.json();
        inventarioDisponible = true;
        actualizarResumen();
        mostrarEquipos();
    } catch (error) {
        inventarioDisponible = false;
        mostrarMensaje(
            mensaje,
            `No se pudo cargar el inventario. ${error.message}`,
            true
        );
    }
}

function abrirFormulario(equipo = null) {
    formulario.reset();
    mostrarMensaje(errorRegistro);
    idEditando = equipo?._id ?? null;
    tituloRegistro.textContent = equipo ? 'Editar equipo' : 'Registrar equipo';

    const categoria = formulario.elements.namedItem('categoriaId');
    categoria.querySelector('[data-categoria-adicional]')?.remove();

    if (equipo) {
        const categoriaId = String(equipo.categoriaId);

        if (!Array.from(categoria.options).some(opcion => opcion.value === categoriaId)) {
            const opcion = new Option(`Categoría ${categoriaId}`, categoriaId);
            opcion.dataset.categoriaAdicional = 'true';
            categoria.add(opcion);
        }

        categoria.value = categoriaId;
        formulario.elements.namedItem('nombre').value = equipo.nombre;
        formulario.elements.namedItem('marca').value = equipo.marca || '';
        formulario.elements.namedItem('modalidad').value = equipo.modalidad;
        formulario.elements.namedItem('estado').value = equipo.estado;
        formulario.elements.namedItem('caracteristicas').value =
            JSON.stringify(equipo.caracteristicas ?? {}, null, 2);
    }

    origenRegistro = document.activeElement;
    modalRegistro.show();
}

function leerCaracteristicas(texto) {
    if (!texto) return {};

    const valor = JSON.parse(texto);

    if (valor === null || typeof valor !== 'object' || Array.isArray(valor)) {
        throw new Error('Las características deben ser un objeto JSON.');
    }

    return valor;
}

async function guardarEquipo(evento) {
    evento.preventDefault();
    if (guardar.disabled) return;

    mostrarMensaje(errorRegistro);

    const datos = new FormData(formulario);
    const nombre = datos.get('nombre').trim();

    if (!nombre) {
        mostrarMensaje(errorRegistro, 'Escribí el nombre del equipo.', true);
        return;
    }

    let caracteristicas;

    try {
        caracteristicas = leerCaracteristicas(datos.get('caracteristicas').trim());
    } catch {
        mostrarMensaje(
            errorRegistro,
            'Usá un objeto JSON válido, por ejemplo {"material": "Aluminio", "plegable": true}.',
            true
        );
        return;
    }

    const equipo = {
        nombre,
        marca: datos.get('marca').trim(),
        categoriaId: Number(datos.get('categoriaId')),
        modalidad: datos.get('modalidad'),
        estado: datos.get('estado'),
        caracteristicas
    };

    const editando = idEditando !== null;
    const ruta = editando ? `/${encodeURIComponent(idEditando)}` : '';

    guardar.disabled = true;
    cancelar.disabled = true;

    try {
        await solicitarEquipos(ruta, {
            method: editando ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(equipo)
        });

        guardar.disabled = false;
        modalRegistro.hide();
        await Promise.all([cargarEquipos(), cargarReporte()]);
    } catch (error) {
        mostrarMensaje(
            errorRegistro,
            `No se pudo guardar el equipo. ${error.message}`,
            true
        );
    } finally {
        guardar.disabled = false;
        cancelar.disabled = false;
    }
}

async function eliminarEquipo(equipo, boton) {
    const confirmado = window.confirm(
        `¿Querés eliminar "${equipo.nombre}" del inventario?`
    );

    if (!confirmado) return;

    boton.disabled = true;

    try {
        await solicitarEquipos(`/${encodeURIComponent(equipo._id)}`, {
            method: 'DELETE'
        });
        await Promise.all([cargarEquipos(), cargarReporte()]);
    } catch (error) {
        mostrarMensaje(
            mensaje,
            `No se pudo eliminar el equipo. ${error.message}`,
            true
        );
    } finally {
        boton.disabled = false;
    }
}

function mostrarValor(valor) {
    if (valor === null || valor === undefined) return '—';
    if (typeof valor === 'boolean') return valor ? 'Sí' : 'No';
    if (typeof valor === 'object') return JSON.stringify(valor);
    return String(valor);
}

async function verEquipo(id) {
    consultaDetalle?.abort();
    consultaDetalle = new AbortController();
    const { signal } = consultaDetalle;

    datosDetalle.replaceChildren();
    mostrarMensaje(mensajeDetalle, 'Cargando detalle…');
    origenDetalle = document.activeElement;
    modalDetalle.show();

    try {
        const respuesta = await solicitarEquipos(`/${encodeURIComponent(id)}`, {
            signal
        });
        const equipo = await respuesta.json();
        if (signal.aborted) return;

        const datos = [
            ['Nombre', equipo.nombre],
            ['Marca', equipo.marca || 'Sin marca'],
            ['Modalidad', etiquetasModalidad[equipo.modalidad] ?? equipo.modalidad],
            ['Estado', etiquetasEstado[equipo.estado] ?? equipo.estado],
            ...Object.entries(equipo.caracteristicas ?? {})
        ];

        for (const [etiqueta, valor] of datos) {
            const termino = document.createElement('dt');
            const descripcion = document.createElement('dd');
            termino.textContent = etiqueta;
            descripcion.textContent = mostrarValor(valor);
            datosDetalle.append(termino, descripcion);
        }

        mostrarMensaje(mensajeDetalle);
    } catch (error) {
        if (signal.aborted) return;

        mostrarMensaje(
            mensajeDetalle,
            `No se pudo cargar el detalle. ${error.message}`,
            true
        );
    }
}

async function cargarReporte() {
    consultaReporte?.abort();
    consultaReporte = new AbortController();
    const { signal } = consultaReporte;

    botonReporte.disabled = true;
    mostrarMensaje(mensajeReporte, 'Cargando reporte…');
    resultadosReporte.replaceChildren();

    try {
        const respuesta = await solicitarEquipos('/reporte/disponibles', { signal });
        const categorias = await respuesta.json();
        if (signal.aborted) return;

        for (const categoria of categorias) {
            const fila = document.createElement('li');
            const nombre = document.createElement('span');
            const cantidad = document.createElement('strong');

            nombre.textContent = categoria.categoria;
            cantidad.textContent = categoria.disponibles;
            fila.append(nombre, cantidad);
            resultadosReporte.append(fila);
        }

        mostrarMensaje(
            mensajeReporte,
            categorias.length ? '' : 'No hay equipos disponibles en las categorías registradas.'
        );
    } catch (error) {
        if (signal.aborted) return;

        mostrarMensaje(
            mensajeReporte,
            `No se pudo cargar el reporte. ${error.message}`,
            true
        );
    } finally {
        if (!signal.aborted) botonReporte.disabled = false;
    }
}

buscar.addEventListener('input', mostrarEquipos);
estado.addEventListener('change', mostrarEquipos);
abrirRegistro.addEventListener('click', () => abrirFormulario());
cancelar.addEventListener('click', () => modalRegistro.hide());
formulario.addEventListener('submit', guardarEquipo);
botonReporte.addEventListener('click', cargarReporte);

registro.addEventListener('hide.bs.modal', evento => {
    if (guardar.disabled) evento.preventDefault();
});

registro.addEventListener('shown.bs.modal', () => {
    formulario.elements.namedItem('nombre').focus();
});

registro.addEventListener('hidden.bs.modal', () => {
    (origenRegistro?.isConnected ? origenRegistro : abrirRegistro).focus();
});

detalle.addEventListener('hide.bs.modal', () => {
    consultaDetalle?.abort();
});

detalle.addEventListener('hidden.bs.modal', () => {
    (origenDetalle?.isConnected ? origenDetalle : abrirRegistro).focus();
});

cargarEquipos();
cargarReporte();
