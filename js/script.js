
// ================= FORMULARIO =================

const formulario = document.getElementById("formulario-proyecto");
const mensaje = document.getElementById("mensaje-formulario");

if (formulario && mensaje) {
    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            mensaje.textContent =
                "Por favor, completa los campos obligatorios.";
            mensaje.style.color = "#B54747";
            mensaje.style.display = "block";
            return;
        }

        mensaje.textContent =
            "¡Gracias por confiar en Drinka! Tu solicitud está lista. Pronto podrás enviarla directamente desde nuestra página.";

        mensaje.style.color = "#536B50";
        mensaje.style.display = "block";

        formulario.reset();
    });
}


// ================= PLANES =================

// Al presionar "Solicitar información",
// el formulario seleccionará automáticamente el plan.

const botonesPlanes = document.querySelectorAll("[data-plan]");
const selectorPlan = document.getElementById("plan");

botonesPlanes.forEach(function (boton) {
    boton.addEventListener("click", function () {
        if (selectorPlan) {
            selectorPlan.value = boton.dataset.plan;
        }
    });
});


// ================= VENTANA DEL PROYECTO =================

const modalProyecto = document.getElementById("modal-proyecto");
const botonAbrirProyecto = document.getElementById("abrir-proyecto");
const botonCerrarProyecto = document.getElementById("cerrar-proyecto");

function abrirProyecto() {
    if (!modalProyecto) return;

    modalProyecto.classList.add("activo");
    modalProyecto.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (botonCerrarProyecto) {
        botonCerrarProyecto.focus();
    }
}

function cerrarProyecto() {
    if (!modalProyecto) return;

    modalProyecto.classList.remove("activo");
    modalProyecto.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (botonAbrirProyecto) {
        botonAbrirProyecto.focus();
    }
}

if (botonAbrirProyecto) {
    botonAbrirProyecto.addEventListener("click", abrirProyecto);
}

if (botonCerrarProyecto) {
    botonCerrarProyecto.addEventListener("click", cerrarProyecto);
}

// Cerrar al presionar fuera de la ventana.

if (modalProyecto) {
    modalProyecto.addEventListener("click", function (evento) {
        if (evento.target === modalProyecto) {
            cerrarProyecto();
        }
    });
}

// Cerrar al presionar Escape.

document.addEventListener("keydown", function (evento) {
    if (
        evento.key === "Escape" &&
        modalProyecto &&
        modalProyecto.classList.contains("activo")
    ) {
        cerrarProyecto();
    }
});


// ================= DESPLEGABLES DE PLANES =================

const detallesPlanes = document.querySelectorAll(".plan-detalles");

detallesPlanes.forEach(function (detalle) {

    const boton = detalle.querySelector("summary");

    boton.addEventListener("click", function () {

        // Si el plan está cerrado, cerrar los demás.
        if (!detalle.open) {

            detallesPlanes.forEach(function (otroDetalle) {

                if (otroDetalle !== detalle) {
                    otroDetalle.removeAttribute("open");
                }

            });

        }

    });

});
