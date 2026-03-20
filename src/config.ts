export interface GalleryItem {
    title: string;
    category: string;
    image: string;
}

export interface ProductItem {
    id: string;
    name: string;
    price: string;
    desc: string;
    image: string;
}

export interface ServiceItem {
    id: string;
    icon: string;
    title: string;
    problem: string;
    agitation: string;
    solve: string;
    price: string;
}

export interface TestimonialItem {
    name: string;
    role: string;
    text: string;
    tags: string[];
}

export interface Config {
    branding: {
        name: string;
        slogan: string;
        logo: string;
        trade: string;
    };
    dynamicContent: {
        city: string;
        localAnchor: string;
        stats: {
            projectsDone: number;
            experienceYears: number;
            happyClients: number;
        };
        specialization: {
            title: string;
            pain: string;
            ego: string;
            hook: string;
        };
        roadmap: Array<{
            step: string;
            title: string;
            desc: string;
        }>;
        pricing: {
            basic: string;
            comprehensive: string;
            retainer: string;
        };
    };
    services: ServiceItem[];
    testimonials: TestimonialItem[];
    demoUser: {
        name: string;
        email: string;
        whatsapp: string;
    };
    features: {
        showGallery: boolean;
        showProducts: boolean;
        showTestimonials: boolean;
        showFAQ: boolean;
        showStats: boolean;
    };
    gallery: GalleryItem[];
    products: ProductItem[];
    contact: {
        phone: string;
        address: string;
        city: string;
    };
}

export const config: Config = {
    branding: {
        name: "Electro-Service Mexicali",
        slogan: "Ingeniería en Reparación de Línea Blanca",
        logo: "ESM",
        trade: "Servicio Técnico Industrial",
    },
    contact: {
        phone: "+52 686 143 5826",
        address: "Calz Lombardo Toledano & Calzada Manuel Gómez Morín, Hacienda del Bosque, 21380",
        city: "Mexicali, B.C."
    },
    dynamicContent: {
        city: "Mexicali",
        localAnchor: "Hacienda del Bosque",
        stats: {
            projectsDone: 2800,
            experienceYears: 12,
            happyClients: 2500
        },
        specialization: {
            title: "Línea Blanca",
            pain: "Fallas Críticas",
            ego: "Expertos Técnicos",
            hook: "Diagnóstico Preciso"
        },
        roadmap: [
            {
                step: "01",
                title: "Diagnóstico",
                desc: "Evaluación técnica en sitio para identificar la raíz de la falla."
            },
            {
                step: "02",
                title: "Estrategia",
                desc: "Propuesta de reparación con refacciones originales y costos claros."
            },
            {
                step: "03",
                title: "Resolución",
                desc: "Ejecución técnica, pruebas de estrés y entrega de garantía."
            }
        ],
        pricing: {
            basic: "Diagnóstico desde $300 MXN",
            comprehensive: "Cotización según refacciones",
            retainer: "Pólizas de mantenimiento anual"
        }
    },
    services: [
        {
            id: "01",
            icon: "🧺",
            title: "Reparación de Lavadoras",
            problem: "¿Tu equipo no drena o hace ruidos excesivos?",
            agitation: "El acumulamiento de ropa y la humedad generan bacterias. No arriesgues tu ropa.",
            solve: "Ajuste de transmisión, cambio de bombas y sellos.",
            price: "pricing.basic"
        },
        {
            id: "02",
            icon: "🔥",
            title: "Mantenimiento de Secadoras",
            problem: "¿La ropa sale húmeda o el equipo no calienta?",
            agitation: "El consumo de gas o electricidad se dispara con equipos ineficientes.",
            solve: "Limpieza de ductos, cambio de ignitores y termostatos.",
            price: "pricing.comprehensive"
        },
        {
            id: "03",
            icon: "♻️",
            title: "Venta de Equipos",
            problem: "¿Buscas renovar sin gastar una fortuna?",
            agitation: "Los equipos nuevos son costosos y a veces menos duraderos.",
            solve: "Venta de equipos reacondicionados con garantía de taller.",
            price: "pricing.retainer"
        }
    ],
    testimonials: [
        {
            name: "Roberto Méndez",
            role: "Gerente de Restaurante",
            text: "Recuperaron dos lavadoras industriales que dábamos por perdidas. El ahorro fue significativo.",
            tags: ["Eficiencia", "Ahorro"]
        },
        {
            name: "Carla Fuentes",
            role: "Residente Mexicali",
            text: "Llegaron puntuales a la colonia Hacienda del Bosque. Diagnóstico honesto y rápido.",
            tags: ["Puntualidad", "Honestidad"]
        }
    ],
    demoUser: {
        name: "Usuario",
        email: "contacto@electroservice.mx",
        whatsapp: "+526861435826"
    },
    features: {
        showGallery: false,
        showProducts: true,
        showTestimonials: true,
        showFAQ: true,
        showStats: true
    },
    gallery: [],
    products: [
        {
            id: "p1",
            name: "Lavadora Whirlpool (Reacondicionada)",
            price: "$4,500",
            desc: "Capacidad 20kg, transmisión nueva, garantía 6 meses.",
            image: "https://images.unsplash.com/photo-1626806775351-538af440a48b?q=80&w=800&auto=format&fit=crop"
        },
        {
            id: "p2",
            name: "Secadora Maytag (Industrial)",
            price: "$5,200",
            desc: "Gas natural, alto rendimiento, servicio recién hecho.",
            image: "https://images.unsplash.com/photo-1545173168-9f1947eebb8f?q=80&w=800&auto=format&fit=crop"
        }
    ]
};
