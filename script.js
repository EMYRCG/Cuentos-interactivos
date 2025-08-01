document.addEventListener("DOMContentLoaded", function () {
    const crearHistoriaBtn = document.getElementById("crearHistoriaBtn");
    const historiaContainer = document.getElementById("historia-container");
    const crearHistoriaForm = document.getElementById("crearHistoriaForm");
    const guardarHistoriaBtn = document.getElementById("guardarHistoriaBtn");
    const cancelarHistoriaBtn = document.getElementById("cancelarHistoriaBtn");

    const aumentarBtn = document.getElementById("aumentarTamanoBtn");
    const disminuirBtn = document.getElementById("disminuirTamanoBtn");
    const cambiarFondoBtn = document.getElementById("cambiarFondoBtn");
    const narradorBtn = document.getElementById("narradorBtn");

    let fontSize = 16;
    let fondoOscuro = false;
    let narradorActivo = false;
    const synth = window.speechSynthesis;

    

    // Mostrar el formulario para crear historia
    crearHistoriaBtn.addEventListener("click", () => {
        crearHistoriaForm.style.display = "block";
        historiaContainer.innerHTML = "";
    });

    // Guardar la historia
    guardarHistoriaBtn.addEventListener("click", () => {
        const textoHistoria = document.getElementById("textoHistoria").value;
        const textoOpcion1 = document.getElementById("opcion1").value;
        const textoOpcion2 = document.getElementById("opcion2").value;
        const textoFinal1 = document.getElementById("final1").value;
        const textoFinal2 = document.getElementById("final2").value;

        if (textoHistoria && textoOpcion1 && textoOpcion2 && textoFinal1 && textoFinal2) {
            const historia = {
                textoHistoria,
                opciones: [
                    { opcion: textoOpcion1, final: textoFinal1 },
                    { opcion: textoOpcion2, final: textoFinal2 }
                ]
            };

            const historiasGuardadas = JSON.parse(localStorage.getItem('historias')) || [];
            historiasGuardadas.push(historia);
            localStorage.setItem('historias', JSON.stringify(historiasGuardadas));

            mostrarHistorias();
            crearHistoriaForm.style.display = "none";
        } else {
            alert("Por favor, completa todos los campos.");
        }
    });

    // Cancelar la creación de la historia
    cancelarHistoriaBtn.addEventListener("click", () => {
        crearHistoriaForm.style.display = "none";
    });

    // Mostrar las historias guardadas
    function mostrarHistorias() {
        historiaContainer.innerHTML = '';
        const historiasGuardadas = JSON.parse(localStorage.getItem('historias')) || [];

        historiasGuardadas.forEach((historia, index) => {
            historiaContainer.innerHTML += `
                <h3>Historia ${index + 1}</h3>
                <p class="texto-historia">${historia.textoHistoria}</p>
                <button class="opcion" data-final="1">${historia.opciones[0].opcion}</button>
                <button class="opcion" data-final="2">${historia.opciones[1].opcion}</button>
            `;

            document.querySelectorAll(".opcion").forEach(button => {
                button.addEventListener("click", function () {
                    const finalElegido = this.getAttribute("data-final");
                    const finalTexto = finalElegido === "1" ? historia.opciones[0].final : historia.opciones[1].final;
                    historiaContainer.innerHTML = `<h2>Final de la Historia</h2><p>${finalTexto}</p>`;
                    if (narradorActivo) {
                        narrarTexto(finalTexto); // Leer el final de la opción elegida
                    }
                });
            });

            // Agregar funcionalidad para leer el texto de la historia guardada
            const textoHistoria = document.querySelectorAll(".texto-historia");
            textoHistoria.forEach(elemento => {
                elemento.addEventListener("click", () => {
                    if (narradorActivo) {
                        narrarTexto(elemento.innerText); // Leer la historia guardada
                    }
                });
            });
        });
    }

    // Cargar las historias cuando la página se carga
    mostrarHistorias();

    // ----- Accesibilidad -----
    aumentarBtn.addEventListener("click", () => {
        fontSize += 2;
        document.body.style.fontSize = fontSize + "px";
    });

    disminuirBtn.addEventListener("click", () => {
        fontSize = Math.max(12, fontSize - 2);
        document.body.style.fontSize = fontSize + "px";
    });

    cambiarFondoBtn.addEventListener("click", () => {
        fondoOscuro = !fondoOscuro;
        document.body.style.backgroundColor = fondoOscuro ? "#222" : "#fff";
        document.body.style.color = fondoOscuro ? "#fff" : "#000";
    });

    narradorBtn.addEventListener("click", () => {
        narradorActivo = !narradorActivo;
        narradorBtn.textContent = narradorActivo ? "Desactivar narrador" : "Activar narrador";
        if (!narradorActivo) {
            synth.cancel(); // Detener cualquier narración en curso
        }
    });

    function narrarTexto(texto) {
        if (synth.speaking) {
            synth.cancel();
        }
        const utterance = new SpeechSynthesisUtterance(texto);
        synth.speak(utterance);
    }
});
