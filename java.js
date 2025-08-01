// Elementos del DOM
const crearHistoriaBtn = document.getElementById('crearHistoriaBtn');
const historiaContainer = document.getElementById('historia-container');

// Botones de accesibilidad
const aumentarTamanoBtn = document.getElementById('aumentarTamanoBtn');
const disminuirTamanoBtn = document.getElementById('disminuirTamanoBtn');
const cambiarFondoBtn = document.getElementById('cambiarFondoBtn');
const narradorBtn = document.getElementById('narradorBtn');

// Variables para gestionar la historia y las decisiones
let historiasGuardadas = [];
let tamanoFuente = 16;
let fondoOscuro = false;
let narradorActivo = false; // Variable para activar/desactivar el narrador

// Función para mostrar la historia y las opciones
function mostrarHistoria(historia) {
    historiaContainer.innerHTML = '';  // Limpiar contenido anterior
    const textoHistoria = document.createElement('p');
    textoHistoria.innerText = historia.texto;
    historiaContainer.appendChild(textoHistoria);

    // Si la historia tiene opciones, mostrarlas como botones
    if (historia.opciones && historia.opciones.length > 0) {
        historia.opciones.forEach((opcion) => {
            const btnOpcion = document.createElement('button');
            btnOpcion.innerText = opcion.texto;
            btnOpcion.onclick = () => tomarDecision(opcion.siguienteHistoria);
            historiaContainer.appendChild(btnOpcion);
        });
    }

    // Si el narrador está activo, iniciar la narración del texto
    if (narradorActivo) {
        activarNarrador(historia.texto);
    }
}

// Función para cambiar el tamaño de la fuente
function cambiarTamanoFuente(nuevoTamano) {
    tamanoFuente = nuevoTamano;
    historiaContainer.style.fontSize = tamanoFuente + "px";
}

// Función para cambiar el fondo
function cambiarFondo() {
    if (fondoOscuro) {
        document.body.style.backgroundColor = "#f4f4f9";
        document.body.style.color = "#333";
        fondoOscuro = false;
    } else {
        document.body.style.backgroundColor = "#333";
        document.body.style.color = "#f4f4f9";
        fondoOscuro = true;
    }
}

// Función para activar el narrador
function activarNarrador(texto) {
    const utterance = new SpeechSynthesisUtterance(texto);
    speechSynthesis.speak(utterance);
}

// Función para cambiar la historia según la decisión
function tomarDecision(idHistoria) {
    if (idHistoria === 1) {
        mostrarHistoria({
            texto: "Te encuentras en una bifurcación en el bosque. ¿Qué camino eliges?",
            opciones: [
                { texto: "El Camino de la Niebla", siguienteHistoria: 3 },
                { texto: "El Sendero de la Luz", siguienteHistoria: 4 }
            ]
        });
    } else if (idHistoria === 3) {
        mostrarHistoria({
            texto: "Avanzas por el sendero cubierto de bruma. La niebla se vuelve más densa y las sombras empiezan a moverse a tu alrededor...",
            opciones: [] // Final
        });
    } else if (idHistoria === 4) {
        mostrarHistoria({
            texto: "Caminas por el sendero iluminado. El sonido del arroyo te acompaña mientras te adentras más en el bosque...",
            opciones: [] // Final
        });
    } else if (idHistoria === 5) {
        mostrarHistoria({
            texto: "Decides no entrar al bosque. Das media vuelta y sigues tu camino, encontrando un pueblo misterioso más adelante.",
            opciones: [] // Final
        });
    }
}

// Mostrar la historia inicial
function iniciarHistoria() {
    if (historiasGuardadas.length > 0) {
        mostrarHistoria(historiasGuardadas[0]); // Mostrar la primera historia guardada
    } else {
        mostrarHistoria({
            texto: "Te encuentras en un antiguo bosque, siguiendo un camino cubierto de hojas doradas. El sol apenas se filtra entre los árboles altos y retorcidos. Mientras avanzas, llegas a una bifurcación.",
            opciones: [
                { texto: "Entrar", siguienteHistoria: 1 }, // Al hacer clic en "Entrar", se pasa a la bifurcación
                { texto: "No Entrar", siguienteHistoria: 5 } // Al hacer clic en "No Entrar", se pasa a un final alternativo
            ]
        });
    }
}

// Evento para crear nueva historia
crearHistoriaBtn.addEventListener('click', () => {
    alert("Estas a punto de ¡Crear una nueva historia!.");
});

// Eventos para accesibilidad
aumentarTamanoBtn.addEventListener('click', () => {
    cambiarTamanoFuente(tamanoFuente + 2);
});

disminuirTamanoBtn.addEventListener('click', () => {
    if (tamanoFuente > 12) { // Evitar que el texto sea demasiado pequeño
        cambiarTamanoFuente(tamanoFuente - 2);
    }
});

cambiarFondoBtn.addEventListener('click', cambiarFondo);

// Evento para narrador: activarlo y desactivarlo
narradorBtn.addEventListener('click', () => {
    narradorActivo = !narradorActivo; // Cambiar el estado del narrador (activar/desactivar)

    // Cambiar el texto del botón según el estado del narrador
    if (narradorActivo) {
        narradorBtn.innerText = "Desactivar Narrador"; // Cambiar texto a "Desactivar Narrador"
    } else {
        narradorBtn.innerText = "Activar Narrador"; // Cambiar texto a "Activar Narrador"
        speechSynthesis.cancel(); // Cancelar cualquier narración en curso
    }

    // Si hay texto en la historia, leerlo
    const textoHistoria = document.querySelector('#historia-container p');
    if (narradorActivo && textoHistoria) {
        activarNarrador(textoHistoria.innerText);
    }
});

// Iniciar con la historia inicial
iniciarHistoria();
