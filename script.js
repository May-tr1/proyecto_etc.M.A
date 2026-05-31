const baseDeDatos = {
    contabilidad: {
        titulo: "📊 Mención: Contabilidad",
        intro: "Forma profesionales con la capacidad de analizar, clasificar y registrar las operaciones contables y financieras de cualquier organización, garantizando el cumplimiento de las normativas legales, fiscales y administrativas del país.",
        materias: ["Contabilidad General", "Legislación Fiscal", "Matemática Financiera", "Informática Aplicada", "Presupuesto y Costos"]
    },
    telematica: {
        titulo: "💻 Mención: Telemática",
        intro: "Prepara técnicos medios expertos en el diseño, instalación y mantenimiento de redes de computadoras, así como en la lógica de programación y el desarrollo de páginas web y software para dar soluciones tecnológicas.",
        materias: ["Redes de Computadoras", "Programación y Desarrollo Web", "Sistemas Operativos", "Arquitectura del Computador", "Telecomunicaciones"]
    },
    salud: {
        titulo: "🏥 Mención: Registro y Estadística para la Salud",
        intro: "Capacita en el manejo, organización, codificación y análisis de los registros médicos y estadísticas vitales. Estos profesionales son fundamentales para la administración y toma de decisiones en centros hospitalarios y ambulatorios.",
        materias: ["Bioestadística", "Terminología Médica", "Anatomía y Fisiología", "Administración Hospitalaria", "Epidemiología"]
    }
};

const coloresBorde = {
    contabilidad: "#10b981", 
    telematica: "#2563eb", 
    salud: "#7c3aed" 
};

function mostrarInformacion(mencion) {
    const panel = document.getElementById('panel-resultados');
    const titulo = document.getElementById('titulo-mencion');
    const intro = document.getElementById('intro-mencion');
    const lista = document.getElementById('lista-materias');

    lista.innerHTML = '';

    const datos = baseDeDatos[mencion];

    titulo.textContent = datos.titulo;
    intro.textContent = datos.intro;
    panel.style.borderColor = coloresBorde[mencion];

    datos.materias.forEach(materia => {
        const li = document.createElement('li');
        li.textContent = materia;
        li.style.borderLeftColor = coloresBorde[mencion]; 
        lista.appendChild(li);
    });

    panel.classList.remove('oculto');
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function cerrarPanel() {
    const panel = document.getElementById('panel-resultados');
    const seccionEspecialidades = document.getElementById('especialidades');
    panel.classList.add('oculto');
    seccionEspecialidades.scrollIntoView({ behavior: 'smooth', block: 'start' });
}