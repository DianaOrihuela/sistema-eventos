const selectorEvento = document.getElementById("selectorEvento");
const eventoNombre = document.getElementById("eventoNombre");
const eventoMeta = document.getElementById("eventoMeta");
const totalAsistentes = document.getElementById("totalAsistentes");
const totalPonentes = document.getElementById("totalPonentes");
const listaAsistentes = document.getElementById("listaAsistentes");
const listaPonentes = document.getElementById("listaPonentes");
const estadoInicial = document.getElementById("estadoInicial");
const loaderParticipantes = document.getElementById("loaderParticipantes");
const mensajeCargaParticipantes = document.getElementById("mensajeCargaParticipantes");
const mensajeAsistentesVacio = document.getElementById("mensajeAsistentesVacio");
const mensajePonentesVacio = document.getElementById("mensajePonentesVacio");

function cargarEventos() {
    eventos.forEach(evento => {
        const option = document.createElement("option");
        option.value = evento.id;
        option.textContent = evento.nombre;
        selectorEvento.appendChild(option);
    });
}

function renderAsistentes(asistentes) {
    listaAsistentes.innerHTML = "";

    if (!asistentes || asistentes.length === 0) {
        mensajeAsistentesVacio.classList.remove("oculto");
        return;
    }

    mensajeAsistentesVacio.classList.add("oculto");

    asistentes.forEach(a => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${a.nombre}</td>
            <td>${a.email}</td>
            <td>${a.empresa}</td>
            <td>${a.nivel}</td>
            <td>${a.fechaRegistro || "Sin fecha"}</td>
        `;
        listaAsistentes.appendChild(tr);
    });
}


function renderPonentes(ponentes) {
    listaPonentes
        .querySelectorAll(".ponente-card")
        .forEach(card => card.remove());


    if (!ponentes || ponentes.length === 0) {
        mensajePonentesVacio.classList.remove("oculto");
        return;
    }

    mensajePonentesVacio.classList.add("oculto");

    ponentes.forEach(p => {
        const card = document.createElement("article");
        card.classList.add("ponente-card");

        card.innerHTML = `
            <h4>${p.nombre}</h4>
            <p><strong>Ponencia:</strong> ${p.tituloPonencia}</p>
            <p><strong>Duración:</strong> ${p.duracion} min</p>
            <p><strong>Empresa:</strong> ${p.empresa}</p>
            <p class="bio">${p.biografia}</p>
        `;

        listaPonentes.appendChild(card);
    });
}

// ================== FUNCIONES ESTADÍSTICAS ==================

function contarPorCampo(lista, campo) {
    const conteo = {};
    lista.forEach(item => {
        const valor = item[campo] || "No definido";
        conteo[valor] = (conteo[valor] || 0) + 1;
    });
    return conteo;
}

function renderGraficoBarras(contenedorId, datos) {
    const contenedor = document.getElementById(contenedorId);
    contenedor.innerHTML = "";

    const valores = Object.values(datos);
    if (valores.length === 0) {
        contenedor.innerHTML = "<p>No hay datos para mostrar</p>";
        return;
    }

    const max = Math.max(...valores);

    for (let clave in datos) {
        const barra = document.createElement("div");
        barra.classList.add("barra");

        const etiqueta = document.createElement("span");
        etiqueta.textContent = `${clave} (${datos[clave]})`;

        const valor = document.createElement("div");
        valor.style.width = `${(datos[clave] / max) * 100}%`;

        barra.appendChild(etiqueta);
        barra.appendChild(valor);
        contenedor.appendChild(barra);
    }
}

function contarPorDia(lista) {
    const dias = {};
    lista.forEach(p => {
        const fecha = p.fechaRegistro || "Sin fecha";
        dias[fecha] = (dias[fecha] || 0) + 1;
    });
    return dias;
}


function cargarEvento(eventoId) {
    if (!eventoId) return;

    estadoInicial.classList.add("oculto");

    // Mostrar loader
    loaderParticipantes.style.display = "block";
    mensajeCargaParticipantes.style.display = "none";
    mensajeCargaParticipantes.classList.remove("mostrar");

    setTimeout(() => {
        const evento = eventos.find(e => e.id === eventoId);
        if (!evento) return;

        eventoNombre.textContent = evento.nombre;
        eventoMeta.textContent = `📅 ${evento.fecha} | 📍 ${evento.lugar}`;

        const participantesEvento = participantes.filter(
            p => p.eventoId === eventoId
        );

        const asistentes = participantesEvento.filter(p => p.tipo === "asistente");
        const ponentes = participantesEvento.filter(p => p.tipo === "ponente");

        totalAsistentes.textContent = asistentes.length;
        totalPonentes.textContent = ponentes.length;

        renderAsistentes(asistentes);
        renderPonentes(ponentes);

        // ================== ESTADÍSTICAS ==================

        const niveles = contarPorCampo(asistentes, "nivel");
        renderGraficoBarras("graficoNivel", niveles);

        const ciudades = contarPorCampo(asistentes, "ciudad");
        renderGraficoBarras("graficoCiudad", ciudades);

        // Ratio asistentes / ponentes
        document.getElementById("ratio").textContent =
            `${asistentes.length} asistentes / ${ponentes.length} ponentes`;

        // Registros por día
        const registrosPorDia = contarPorDia(asistentes);
        renderGraficoBarras("graficoDias", registrosPorDia);


        // Ocultar loader y mostrar mensaje
        loaderParticipantes.style.display = "none";
        mensajeCargaParticipantes.style.display = "block";
        mensajeCargaParticipantes.classList.add("mostrar");

        
        setTimeout(() => {
            mensajeCargaParticipantes.classList.remove("mostrar");

            setTimeout(() => {
                mensajeCargaParticipantes.style.display = "none";
            }, 400); // mismo tiempo que el transition del CSS

        }, 2000);

    }, 800); // simula carga
}

selectorEvento.addEventListener("change", e => {
    const id = Number(e.target.value);

    if (!id) {
        // Si se deselecciona el evento, mostrar mensaje y limpiar todo
        estadoInicial.classList.remove("oculto");
        eventoNombre.textContent = "";
        eventoMeta.textContent = "";
        totalAsistentes.textContent = 0;
        totalPonentes.textContent = 0;
        listaAsistentes.innerHTML = "";
        listaPonentes.innerHTML = "";
        mensajeAsistentesVacio.classList.add("oculto");
        mensajePonentesVacio.classList.add("oculto");
        loaderParticipantes.style.display = "none";
        mensajeCargaParticipantes.style.display = "none";

    } else {
        // Cargar evento seleccionado
        cargarEvento(id);
    }

});

// Inicialización

cargarEventos();

// Leer evento desde URL (?id=)
const params = new URLSearchParams(window.location.search);
const eventoId = Number(params.get("id"));

if (eventoId) {
    selectorEvento.value = eventoId;
    cargarEvento(eventoId);
}

// Tabs (Asistentes / Ponentes / Estadísticas)

const tabs = document.querySelectorAll(".tab");
const tablaAsistentes = document.querySelector(".tabla");
const seccionPonentes = document.getElementById("listaPonentes");
const seccionEstadisticas = document.getElementById("seccionEstadisticas");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {

        // Quitar activo
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        // Ocultar todo
        tablaAsistentes.classList.add("oculto");
        seccionPonentes.classList.add("oculto");
        seccionEstadisticas.classList.add("oculto");

        // Mostrar según pestaña
        const tipo = tab.dataset.tab;

        if (tipo === "asistentes") {
            tablaAsistentes.classList.remove("oculto");
        }

        if (tipo === "ponentes") {
            seccionPonentes.classList.remove("oculto");
        }

        if (tipo === "estadisticas") {
            seccionEstadisticas.classList.remove("oculto");
        }
    });
});
