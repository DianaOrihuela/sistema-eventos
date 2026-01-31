const eventos = [
    {
        id: 1,
        nombre: "Conferencia de Inteligencia Artificial",
        categoria: "tecnologia",
        fecha: "2026-03-15",
        horario: "10:00 - 14:00",
        lugar: "CDMX – Centro de Convenciones",
        descripcion: "Evento enfocado en tendencias actuales de inteligencia artificial, machine learning y ciencia de datos.",
    },
    {
        id: 2,
        nombre: "Foro de Emprendimiento e Innovación",
        categoria: "negocios",
        fecha: "2026-04-22",
        horario: "09:00 - 13:00",
        lugar: "Guadalajara – Expo Empresarial",
        descripcion: "Encuentro para emprendedores enfocado en modelos de negocio, liderazgo y crecimiento empresarial.",
    },
    {
        id: 3,
        nombre: "Congreso de Innovación Educativa",
        categoria: "educacion",
        fecha: "2026-05-10",
        horario: "08:30 - 15:00",
        lugar: "Monterrey – Universidad Central",
        descripcion: "Congreso dedicado a nuevas metodologías de enseñanza, educación digital y aprendizaje colaborativo.",
    },
    {
        id: 4,
        nombre: "Simposio de Salud Digital",
        categoria: "salud",
        fecha: "2026-06-05",
        horario: "11:00 - 16:00",
        lugar: "Puebla – Auditorio Médico",
        descripcion: "Evento enfocado en tecnología aplicada a la salud, telemedicina y transformación digital en hospitales.",
    }
];

const categoriasTexto = {
    tecnologia: "Tecnología",
    negocios: "Negocios",
    educacion: "Educación",
    salud: "Salud"
};

const participantes = [
    // 🟢 ASISTENTES (6)
    {
        id: 1,
        eventoId: 1,
        tipo: "asistente",
        nombre: "María López",
        email: "maria.lopez@email.com",
        telefono: "5551234567",
        empresa: "TechNova",
        ciudad: "CDMX",
        nivel: "Intermedio",
        intereses: "IA, Ciencia de Datos",
        certificado: true
    },
    {
        id: 2,
        eventoId: 1,
        tipo: "asistente",
        nombre: "Carlos Hernández",
        email: "carlos.h@email.com",
        telefono: "5559876543",
        empresa: "InnovateMX",
        ciudad: "Toluca",
        nivel: "Básico",
        intereses: "Machine Learning",
        certificado: false
    },
    {
        id: 3,
        eventoId: 2,
        tipo: "asistente",
        nombre: "Fernanda Ruiz",
        email: "fernanda.ruiz@email.com",
        telefono: "3334567890",
        empresa: "StartUp Lab",
        ciudad: "Guadalajara",
        nivel: "Avanzado",
        intereses: "Emprendimiento, Finanzas",
        certificado: true
    },
    {
        id: 4,
        eventoId: 3,
        tipo: "asistente",
        nombre: "Luis Mendoza",
        email: "luis.m@email.com",
        telefono: "8185551234",
        empresa: "EduTech",
        ciudad: "Monterrey",
        nivel: "Intermedio",
        intereses: "Educación Digital",
        certificado: true
    },
    {
        id: 5,
        eventoId: 1,
        tipo: "asistente",
        nombre: "Ana Torres",
        email: "ana.t@email.com",
        telefono: "2229876543",
        empresa: "Salud Integral",
        ciudad: "Puebla",
        nivel: "Básico",
        intereses: "Salud Digital",
        certificado: false
    },
    {
        id: 6,
        eventoId: 2,
        tipo: "asistente",
        nombre: "Diego Ramírez",
        email: "diego.r@email.com",
        telefono: "5553219876",
        empresa: "Negocios Pro",
        ciudad: "CDMX",
        nivel: "Intermedio",
        intereses: "Liderazgo",
        certificado: true
    },

    // 🟣 PONENTES (4)
    {
        id: 7,
        eventoId: 1,
        tipo: "ponente",
        nombre: "Dra. Laura Sánchez",
        email: "laura.sanchez@email.com",
        telefono: "5550001111",
        empresa: "Universidad Nacional",
        ciudad: "CDMX",
        tituloPonencia: "El futuro de la Inteligencia Artificial",
        duracion: 45,
        requerimientos: "Proyector, micrófono",
        biografia: "Investigadora en IA con más de 10 años de experiencia.",
        redes: "https://linkedin.com/in/laurasanchez"
    },
    {
        id: 8,
        eventoId: 2,
        tipo: "ponente",
        nombre: "Jorge Castillo",
        email: "jorge.castillo@email.com",
        telefono: "3330002222",
        empresa: "Business Growth",
        ciudad: "Guadalajara",
        tituloPonencia: "Modelos de negocio escalables",
        duracion: 40,
        requerimientos: "Pantalla",
        biografia: "Consultor empresarial y mentor de startups.",
        redes: "https://twitter.com/jorgecastillo"
    },
    {
        id: 9,
        eventoId: 3,
        tipo: "ponente",
        nombre: "Mtra. Sofía Navarro",
        email: "sofia.n@email.com",
        telefono: "8180003333",
        empresa: "Innovación Educativa MX",
        ciudad: "Monterrey",
        tituloPonencia: "Aprendizaje digital colaborativo",
        duracion: 50,
        requerimientos: "Proyector",
        biografia: "Especialista en educación digital y metodologías activas.",
        redes: "https://linkedin.com/in/sofianavarro"
    },
    {
        id: 10,
        eventoId: 1,
        tipo: "ponente",
        nombre: "Dr. Ricardo Gómez",
        email: "ricardo.g@email.com",
        telefono: "2220004444",
        empresa: "Hospital Digital",
        ciudad: "Puebla",
        tituloPonencia: "Telemedicina en América Latina",
        duracion: 45,
        requerimientos: "Audio y video",
        biografia: "Médico especialista en salud digital.",
        redes: "https://linkedin.com/in/ricardogomez"
    }
];
