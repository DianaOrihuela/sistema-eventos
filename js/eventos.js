// 🔹 DOM
const contenedorEventos = document.getElementById("lista-eventos");
const buscador = document.getElementById("buscador");
const filtroCategoria = document.getElementById("filtroCategoria");
const filtroFecha = document.getElementById("filtro-fecha");
const ordenarSelect = document.getElementById("ordenar");
const btnBuscar = document.getElementById("btnBuscar");
const btnLimpiar = document.getElementById("btnLimpiar");
const mensajeBusqueda = document.getElementById("mensajeBusqueda");
const loaderEventos = document.getElementById("loaderEventos");


function obtenerStatsEvento(eventoId) {
    const asistentes = participantes.filter(
        p => p.eventoId === eventoId && p.tipo === "asistente"
    ).length;

    const ponentes = participantes.filter(
        p => p.eventoId === eventoId && p.tipo === "ponente"
    ).length;

    return { asistentes, ponentes };
}

// 🔹 Render
function renderEventos(lista) {
    contenedorEventos.innerHTML = "";

    if (lista.length === 0) {
        contenedorEventos.innerHTML = "<p>No se encontraron eventos</p>";
        return;
    }

    lista.forEach(evento => {
        const card = document.createElement("article");
        card.classList.add("evento-card");

        const { asistentes, ponentes } = obtenerStatsEvento(evento.id);

        card.innerHTML = `
            <span class="categoria ${evento.categoria}">
                ${categoriasTexto[evento.categoria]}
            </span>

            <h3>${evento.nombre}</h3>

            <p class="evento-fecha">
                📅 ${evento.fecha} | ⏰ ${evento.horario}
            </p>

            <p class="evento-lugar">
                📍 ${evento.lugar}
            </p>

            <p class="evento-descripcion">
                ${evento.descripcion}
            </p>

            <div class="evento-stats">
                <span>👥 ${asistentes} Participantes</span>
                <span>🎤 ${ponentes} Ponentes</span>
            </div>

            <div class="evento-acciones">
                <a href="#" class="btn secundario">Ver Detalles</a>
                <a href="registro.html?id=${evento.id}" class="btn primario">
                    Registrar participante
                </a>
                <a href="participantes.html?id=${evento.id}" class="btn outline">
                    Ver Participantes
                </a>
            </div>
        `;

        contenedorEventos.appendChild(card);
    });
}

// 🔹 Filtro
function filtrarEventos() {
    const texto = buscador.value.toLowerCase();
    const categoria = filtroCategoria.value;
    const fecha = filtroFecha.value;
    const orden = ordenarSelect.value;

    let eventosFiltrados = eventos.filter(evento => {
        const coincideTexto = evento.nombre.toLowerCase().includes(texto);
        const coincideCategoria =
            categoria === "todos" || evento.categoria === categoria;
        const coincideFecha =
            !fecha || evento.fecha === fecha;

        return coincideTexto && coincideCategoria && coincideFecha;
    });

    // 🔹 ORDENAR
    if (orden === "fecha") {
        eventosFiltrados.sort(
            (a, b) => new Date(b.fecha) - new Date(a.fecha)
        );
    }

    if (orden === "participantes") {
        eventosFiltrados.sort((a, b) => {
            const totalA =
                obtenerStatsEvento(a.id).asistentes +
                obtenerStatsEvento(a.id).ponentes;

            const totalB =
                obtenerStatsEvento(b.id).asistentes +
                obtenerStatsEvento(b.id).ponentes;

            return totalB - totalA;
        });
    }

    if (orden === "nombre") {
        eventosFiltrados.sort((a, b) =>
            a.nombre.localeCompare(b.nombre)
        );
    }

    renderEventos(eventosFiltrados);
}

function mostrarMensaje() {
    if (!mensajeBusqueda) return;

    mensajeBusqueda.style.display = "block";

    // Forzar repaint para que la transición funcione
    mensajeBusqueda.offsetHeight;

    mensajeBusqueda.style.opacity = "1";
    mensajeBusqueda.style.transform = "translateY(0)";

    setTimeout(() => {
        mensajeBusqueda.style.opacity = "0";
        mensajeBusqueda.style.transform = "translateY(-5px)";
    }, 1800);

    setTimeout(() => {
        mensajeBusqueda.style.display = "none";
    }, 2200);
}

function mostrarLoader() {
    if (!loaderEventos) return;
    loaderEventos.style.display = "block";
}

function ocultarLoader() {
    if (!loaderEventos) return;
    loaderEventos.style.display = "none";
}

// 🔹 Eventos

// 🔹 Eventos con debounce
let debounceTimer;

buscador.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        filtrarEventos();
    }, 300);
});

// 🔹 Filtros inmediatos
filtroCategoria.addEventListener("change", filtrarEventos);

filtroFecha.addEventListener("change", filtrarEventos);
ordenarSelect.addEventListener("change", filtrarEventos);

// 🔹 Botón buscar
btnBuscar.addEventListener("click", () => {
    mostrarLoader();

    setTimeout(() => {
        filtrarEventos();
        ocultarLoader();
        mostrarMensaje();
    }, 600);
});

// 🔹 Botón limpiar
btnLimpiar.addEventListener("click", () => {
    buscador.value = "";
    filtroCategoria.value = "todos";
    filtroFecha.value = "";
    ordenarSelect.selectedIndex = 0;

    filtrarEventos();
});

// 🔹 Inicial
renderEventos(eventos);

