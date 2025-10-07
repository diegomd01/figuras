// ELEMENTOS DEL DOM
const contactBtn = document.getElementById('contact-btn');
const figurasMenu = document.getElementById('figuras-menu');
const trianguloMenu = document.getElementById('triangulo-menu');
const infoBox = document.getElementById('info-figura');
const figuraTitle = document.getElementById('figura-title');
const figuraDesc = document.getElementById('figura-desc');
const inputsContainer = document.getElementById('inputs-container');
const calcularBtn = document.getElementById('calcular-btn');
const resultado = document.getElementById('resultado');
const homeSection = document.getElementById('home-section');

// CAMBIO CLAVE: Se elimina la variable 'aboutSection' porque ya no existe como elemento separado.

// DATOS DE LAS FIGURAS CON VALIDACIÓN PARA EVITAR ERRORES
const datosFiguras = {
    circulo: {
        title: "Círculo",
        desc: "Un círculo es un conjunto de puntos equidistantes de un punto central.",
        inputs: [{ label: "Radio", id: "radio", type: "number" }],
        calcular: (vals) => {
            const r = parseFloat(vals.radio);
            if (isNaN(r) || r <= 0) return { error: "El radio debe ser un número positivo." };
            return { area: Math.PI * r * r, perimetro: 2 * Math.PI * r };
        }
    },
    cuadrado: {
        title: "Cuadrado",
        desc: "Un cuadrado tiene 4 lados iguales y 4 ángulos rectos.",
        inputs: [{ label: "Lado", id: "lado", type: "number" }],
        calcular: (vals) => {
            const l = parseFloat(vals.lado);
            if (isNaN(l) || l <= 0) return { error: "El lado debe ser un número positivo." };
            return { area: l * l, perimetro: 4 * l };
        }
    },
    equilatero: {
        title: "Triángulo Equilátero",
        desc: "Todos sus lados son iguales.",
        inputs: [{ label: "Lado", id: "lado", type: "number" }],
        calcular: (vals) => {
            const l = parseFloat(vals.lado);
            if (isNaN(l) || l <= 0) return { error: "El lado debe ser un número positivo." };
            return { area: (Math.sqrt(3) / 4) * l * l, perimetro: 3 * l };
        }
    },
    isosceles: {
        title: "Triángulo Isósceles",
        desc: "Tiene dos lados iguales y uno distinto.",
        inputs: [{ label: "Base", id: "base", type: "number" }, { label: "Lado igual", id: "lado", type: "number" }],
        calcular: (vals) => {
            const b = parseFloat(vals.base);
            const l = parseFloat(vals.lado);
            if (isNaN(b) || isNaN(l) || b <= 0 || l <= 0) return { error: "Los valores deben ser positivos." };
            if (2 * l <= b) return { error: "Los lados no forman un triángulo."};
            const h = Math.sqrt(l * l - (b * b) / 4);
            return { area: (b * h) / 2, perimetro: 2 * l + b };
        }
    },
    escaleno: {
        title: "Triángulo Escaleno",
        desc: "Todos sus lados son distintos.",
        inputs: [{ label: "Lado A", id: "a", type: "number" }, { label: "Lado B", id: "b", type: "number" }, { label: "Lado C", id: "c", type: "number" }],
        calcular: (vals) => {
            const a = parseFloat(vals.a), b = parseFloat(vals.b), c = parseFloat(vals.c);
            if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) return { error: "Los lados deben ser positivos." };
            if (a + b <= c || a + c <= b || b + c <= a) return { error: "Los lados no forman un triángulo." };
            const s = (a + b + c) / 2;
            return { area: Math.sqrt(s * (s - a) * (s - b) * (s - c)), perimetro: a + b + c };
        }
    },
    poligono: {
        title: "Polígono Regular",
        desc: "Todos sus lados y ángulos son iguales.",
        inputs: [{ label: "Número de lados", id: "n", type: "number" }, { label: "Longitud de lado", id: "l", type: "number" }],
        calcular: (vals) => {
            const n = parseInt(vals.n), l = parseFloat(vals.l);
            if (isNaN(n) || isNaN(l) || l <= 0 || n < 3) return { error: "Debe tener al menos 3 lados." };
            const area = (n * l * l) / (4 * Math.tan(Math.PI / n));
            return { area, perimetro: n * l };
        }
    }
};

function limpiarUI() {
    figurasMenu.classList.add('hidden');
    trianguloMenu.classList.add('hidden');
    infoBox.classList.add('hidden');
}

function ocultarSecciones() {
    homeSection.classList.add('hidden');
}

// --- MANEJO DE NAVEGACIÓN PRINCIPAL (LÓGICA CORREGIDA) ---
document.querySelectorAll('.nav .btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const sectionKey = btn.dataset.section;

        if (sectionKey === 'contact') return;

        // ---- LÓGICA ESPECIAL PARA EL BOTÓN "MAS" ----
        if (sectionKey === 'about') {
            homeSection.classList.remove('hidden'); // Asegura que la sección principal esté visible
            const moreInfoSection = document.getElementById('more-info-section');
            if (moreInfoSection) {
                moreInfoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            return; // Detiene la ejecución aquí para que no oculte nada
        }
        
        limpiarUI();
        ocultarSecciones();

        switch (sectionKey) {
            case 'home':
                homeSection.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' }); // Vuelve al inicio
                break;
            case 'faq':
                homeSection.classList.remove('hidden'); // El botón contacto por ahora muestra el home
                break;
        }
    });
});

// --- MANEJO DEL CLIC EN "FIGURAS" (MENÚ DE CÁLCULO) ---
contactBtn.addEventListener('click', () => {
    figurasMenu.classList.toggle('hidden');
    trianguloMenu.classList.add('hidden');
    infoBox.classList.add('hidden');
    // CORRECCIÓN: Eliminado "ocultarSecciones()" para que el menú aparezca sobre el contenido
});

// --- MANEJO DEL CLIC EN LOS SUBMENÚS DE FIGURAS ---
document.querySelectorAll('.submenu-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const figuraKey = btn.dataset.figura;

        if (figuraKey === "triangulo") {
            trianguloMenu.classList.toggle('hidden');
            infoBox.classList.add('hidden');
            return;
        }

        figurasMenu.classList.add('hidden');
        trianguloMenu.classList.add('hidden');

        const figura = datosFiguras[figuraKey];
        figuraTitle.textContent = figura.title;
        figuraDesc.textContent = figura.desc;
        inputsContainer.innerHTML = '';

        figura.inputs.forEach(input => {
            const inp = document.createElement('input');
            inp.type = input.type;
            inp.id = input.id;
            inp.placeholder = input.label;
            inputsContainer.appendChild(inp);
        });

        resultado.textContent = '';
        calcularBtn.classList.remove('hidden');
        infoBox.classList.remove('hidden');

        calcularBtn.onclick = () => {
            const valores = {};
            figura.inputs.forEach(input => {
                valores[input.id] = document.getElementById(input.id).value;
            });
            
            const res = figura.calcular(valores);

            if (res.error) {
                resultado.textContent = `Error: ${res.error}`;
                resultado.style.color = '#ff6b6b';
            } else {
                resultado.textContent = `Área: ${res.area.toFixed(2)}, Perímetro: ${res.perimetro.toFixed(2)}`;
                resultado.style.color = '#fff';
            }
        };
    });
});

// --- INICIALIZACIÓN AL CARGAR LA PÁGINA ---
document.addEventListener('DOMContentLoaded', () => {
    limpiarUI();
    ocultarSecciones();
    homeSection.classList.remove('hidden'); // Muestra solo la sección principal al inicio
});

// ... (Todo tu código JS anterior sin cambios hasta la función ocultarSecciones) ...

// ELEMENTOS DEL DOM
// const contactBtn = document.getElementById('contact-btn'); // Eliminado porque ya está declarado arriba
// ... (otros elementos)
// const homeSection = document.getElementById('home-section'); // Eliminado porque ya está declarado arriba

// ===== NUEVOS ELEMENTOS PARA EL FORMULARIO =====
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('nombre');
const nameError = document.getElementById('name-error');
const formStatus = document.getElementById('form-status');

// ... (El objeto datosFiguras completo y sin cambios)

function limpiarUI() { /* ... */ }
function ocultarSecciones() { /* ... */ }

// --- MANEJO DE NAVEGACIÓN PRINCIPAL (LÓGICA CORREGIDA) ---
document.querySelectorAll('.nav .btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const sectionKey = btn.dataset.section;

        if (sectionKey === 'contact') return;

        // Lógica para el botón "Mas"
        if (sectionKey === 'about') {
            homeSection.classList.remove('hidden');
            const moreInfoSection = document.getElementById('more-info-section');
            if (moreInfoSection) {
                moreInfoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            return;
        }
        
        // ===== NUEVA LÓGICA PARA EL BOTÓN "CONTACTO" =====
        if (sectionKey === 'faq') { // 'faq' es el data-section del botón Contacto
            homeSection.classList.remove('hidden');
            const contactSection = document.getElementById('contact-form-section');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            return; // Detenemos la ejecución aquí
        }

        limpiarUI();
        ocultarSecciones();

        // El switch ahora solo necesita el caso 'home'
        switch (sectionKey) {
            case 'home':
                homeSection.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                break;
        }
    });
});


// ... (Toda la lógica de los menús de figuras sin cambios) ...


// ===== NUEVA LÓGICA PARA EL FORMULARIO DE CONTACTO =====

// 1. Validación en tiempo real para el campo de nombre
nameInput.addEventListener('input', () => {
    // Expresión regular que busca cualquier dígito numérico (0-9)
    const hasNumbers = /[0-9]/.test(nameInput.value);

    if (hasNumbers) {
        nameError.classList.remove('hidden'); // Muestra el mensaje de error
    } else {
        nameError.classList.add('hidden'); // Oculta el mensaje de error
    }
});

// 2. Manejo del envío del formulario
contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Evita que la página se recargue

    // Recolectamos los valores y validamos
    const nombre = nameInput.value.trim();
    const correo = document.getElementById('correo').value.trim();
    const asunto = document.getElementById('asunto').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    const hasNumbersInName = /[0-9]/.test(nombre);

    // Limpiamos el estado anterior
    formStatus.textContent = '';
    formStatus.style.color = '';

    // Lógica de validación final
    if (nombre === '' || correo === '' || asunto === '' || mensaje === '') {
        formStatus.textContent = 'Error: Todos los campos son obligatorios.';
        formStatus.style.color = '#ff6b6b';
        return;
    }
    if (hasNumbersInName) {
        formStatus.textContent = 'Error: El nombre no puede contener números.';
        formStatus.style.color = '#ff6b6b';
        return;
    }

    // Si todo está correcto, simulamos el envío
    formStatus.textContent = '¡Mensaje enviado con éxito! Gracias por contactarnos.';
    formStatus.style.color = '#2ecc71'; // Un color verde para el éxito

    // Limpiamos el formulario después de 2 segundos
    setTimeout(() => {
        contactForm.reset();
        formStatus.textContent = '';
    }, 3000);
});


// --- INICIALIZACIÓN AL CARGAR LA PÁGINA ---
document.addEventListener('DOMContentLoaded', () => {
    // ... (sin cambios)
});