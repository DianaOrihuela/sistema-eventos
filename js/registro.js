// 🔹 DOM
const selectEvento = document.getElementById("selectEvento");
const radiosTipo = document.querySelectorAll('input[name="tipo"]');
const formAsistente = document.getElementById("formAsistente");
const formPonente = document.getElementById("formPonente");
const formulario = document.querySelector(".formulario");

formAsistente.style.display = "none";
formPonente.style.display = "none";

// 🔹 Cargar eventos en el select
eventos.forEach(evento => {
    const option = document.createElement("option");
    option.value = evento.id;
    option.textContent = evento.nombre;
    selectEvento.appendChild(option);
});

// 🔹 Mostrar formulario según tipo
radiosTipo.forEach(radio => {
    radio.addEventListener("change", () => {

        // Ocultar ambos primero
        formAsistente.style.display = "none";
        formPonente.style.display = "none";

        // Quitar clases de color
        formAsistente.classList.remove("asistente");
        formPonente.classList.remove("ponente");

        if (radio.value === "asistente") {
            formAsistente.style.display = "block";
            formAsistente.classList.add("asistente");
        }

        if (radio.value === "ponente") {
            formPonente.style.display = "block";
            formPonente.classList.add("ponente");
        }
    });
});



// 🔹 Envío del formulario
formulario.addEventListener("submit", e => {
    e.preventDefault();

    if (!selectEvento.value) {
        alert("Selecciona un evento");
        return;
    }

    const tipoSeleccionado = document.querySelector('input[name="tipo"]:checked');
    if (!tipoSeleccionado) {
        alert("Selecciona tipo de participante");
        return;
    }

    if (tipoSeleccionado.value === "asistente") {
        const nombre = formAsistente.querySelector("input[name='nombre']").value.trim();
        const email = formAsistente.querySelector("input[name='email']").value.trim();

        if (!nombre || !email) {
            alert("Completa los datos del asistente");
            return;
        }
    }

    if (tipoSeleccionado.value === "ponente") {
        const nombre = formPonente.querySelector("input[name='nombre']").value.trim();
        const tema = formPonente.querySelector("input[name='tema']").value.trim();

        if (!nombre || !tema) {
            alert("Completa los datos del ponente");
            return;
        }
    }

    alert("✅ Registro exitoso");
    formulario.reset();
    formAsistente.style.display = "none";
    formPonente.style.display = "none";
});

