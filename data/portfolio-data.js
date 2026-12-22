/**
 * ============================================================================
 * PORTAFOLIO DATA — Archivo central de configuración y proyectos
 * ============================================================================
 * Edita este archivo para personalizar tu perfil, enlaces de contacto,
 * imágenes de apps/juegos y videos de tus proyectos 3D.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brand: "ALEJO.DEV",
    name: "Alejandro",
    avatarPng: "assets/mi-foto.png",
    avatarAlt: "Foto de perfil",
    roleHeadline: "Apps Interactivas · Juegos · Diseño 3D",
    rolesTyped: [
      "Apps con Kotlin, GitHub & HTML/CSS/JS",
      "Videojuegos en Unity WebGL, Construct & Unity",
      "Diseño 3D en Blender, Maya & Texturizado"
    ],
    availability: "DISPONIBLE PARA PROYECTOS & CONTRATOS",
    bioShort:
      "Combino desarrollo de apps, motores de videojuegos y modelado 3D para construir experiencias digitales completas con todos los recursos listos para explorar y usar.",
    bioLong:
      "Me enfoco en crear experiencias digitales completas: desde aplicaciones funcionales en Kotlin y Web hasta prototipos jugables y assets 3D optimizados. Todo mi material está centralizado en mi carpeta de Google Drive en modo lectura.",
    location: "Bogotá, Colombia (Remoto)",
    experience: "2+ años",
    status: "Construyendo v1.2",
    email: "alejomartin9508@gmail.com",
    // Actualiza aquí tu número real y @ de WhatsApp
    contact: {
      email: "alejomartin9508@gmail.com",
      phoneDisplay: "+57 3053012172",
      phoneHref: "tel:+573053012172",
      whatsappLabel: "+57 3053012172",
      whatsappHandle: "@alejo_mg_31",
      whatsappUrl: "https://wa.me/573053012172"
    },
    cvUrl: "https://canva.link/0pc8pk1luulmfwa",
    driveFolder: {
      label: "Carpeta Google Drive (Solo lectura)",
      sublabel: "Todo el portafolio, builds, assets y demás",
      url: "https://drive.google.com/drive/folders/1plWdp8OBj9wxQaaOiN7G29P3MsEDaiwu?usp=drive_link"
    },
    stats: [
      { value: "06+", label: "Apps & Tools" },
      { value: "04+", label: "Juegos & WebGL" },
      { value: "15+", label: "Escenas & Piezas 3D" },
      { value: "1 Click", label: "Acceso en Drive" }
    ],
    consolidatedProjects: "25+",
    consolidatedLabel: "Proyectos, Apps, Juegos & Piezas 3D",
    heroStrengths: [
      {
        title: "Productos reales publicados",
        desc: "2 apps Android activas en Google Play (Depsal 360 y Valcore)."
      },
      {
        title: "Puente entre arte y código",
        desc: "Del diseño visual (Adobe / 3D) a la implementación en Unity, Kotlin o Web."
      },
      {
        title: "Motion, 3D y videojuegos",
        desc: "Modelado, rigging, animación 2D/3D y prototipos jugables en navegador."
      },
      {
        title: "Autonomía y entrega completa",
        desc: "Capacidad para investigar, iterar rápido y llevar piezas de cero a producción."
      },
      {
        title: "Enfoque visual y UX",
        desc: "Cuidado por composición, color, tipografía y experiencia del usuario."
      },
      {
        title: "Trabajo remoto y bilingüe",
        desc: "Español nativo · Inglés B1 · Francés A2 · Remoto o presencial en Bogotá."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 1. APLICACIONES (Primera sección — Solo 1 botón "Descargar" -> Play Store)
  // --------------------------------------------------------------------------
  apps: [
    {
      id: "app-taskflow",
      title: "Depsal 360 - Desarrollo personal",
      status: "PUBLICADA",
      statusType: "live",
      category: "Android App",
      image: "assets/apps/depsal360.jpg",
      summary:
        "Caja de herramientas para tu desarrollo personal con IA en un solo lugar.",
      stack: ["Kotlin", "Android", "LocalStorage", "Minimalismo"],
      demoUrl: "https://play.google.com/store/apps/details?id=com.version.depsal360"
    },
    {
      id: "app-kotlin-companion",
      title: "Valcore - Inventario y ventas",
      status: "PUBLICADA",
      statusType: "live",
      category: "Android / IOS",
      image: "assets/apps/valcore.jpg",
      summary:
        "Gestiona inventario, ventas, cotizaciones y empleados en un solo lugar.",
      stack: ["Kotlin", "Android", "IA", "Material UI"],
      demoUrl: "https://play.google.com/store/apps/details?id=com.novabyte.business"
    },
    {
      id: "app-configurator",
      title: "Compostot - Estaciones para perros",
      status: "PROTOTIPO",
      statusType: "beta",
      category: "Prototipo Android",
      image: "assets/apps/compostot.jpg",
      summary:
        "Prototipo de una app que conectaría estaciones con productos para perros en parques con usuarios.",
      stack: ["Prototipo", "App", "Github", "Responsive"],
      demoUrl: "https://drive.google.com/file/d/1mBBKu_4PMurBMWs_EItvU53eXEV1scJr/view?usp=sharing"
    }
  ],

  // --------------------------------------------------------------------------
  // 2. JUEGOS Y PROTOTIPOS (Segunda sección — Imagen + 1 botón jugable)
  // --------------------------------------------------------------------------
  games: [
    {
      id: "game-neon-drift",
      title: "Business Hub",
      status: "WEBGL JUGABLE",
      statusType: "live",
      genre: "Civilization",
      engine: "Unity WebGL",
      image: "assets/games/business-hub.jpg",
      summary:
        "Prototipo de manejo empresarial tipo civilization exportado a WebGL para jugar directo en navegador.",
      role: "Game Design · Programación · Entorno 3D",
      stack: ["Unity WebGL", "C#", "Blender", "Material slots"],
      playUrl: "https://dam-19.github.io/Business-game-web/"
    },
    {
      id: "game-construct-rush",
      title: "Sector Zero: Breach",
      status: "WEBGL JUGABLE",
      statusType: "live",
      genre: "Plataformas / Acción 2D",
      engine: "Construct",
      image: "assets/games/sector-zero.jpg",
      summary:
        " Videojuego de carreras 2D con varios poderes y mapas hecho a mano listo para cualquier plataforma.",
      role: "Diseño de niveles · Lógica · UI",
      stack: ["Construct", "HTML5 Export", "Game Feel"],
      playUrl: "https://dam-19.github.io/Karts-game-web/"
    },
    {
      id: "game-echo-ruins",
      title: "Mirrorware",
      status: "G-Develop JUGABLE",
      statusType: "beta",
      genre: "Exploración / Atmosférico",
      engine: "Unreal Engine",
      image: "assets/games/en-construccion.jpg",
      summary:
        " Videojuegos tematizados centrados en la ciberseguridad Con una historia hay varios niveles para jugar.",
      role: "Diseño de niveles · 2D · Historia",
      stack: ["Unreal Engine", "Blueprints", "Blender"],
      playUrl: "https://gd.games/games/e5e2e696-5102-4ddf-982b-de6d01054746"
    }
  ],

  // --------------------------------------------------------------------------
  // 3. ARTE & MODELOS 3D (Video en tarjeta + enlace directo a Drive debajo)
  // --------------------------------------------------------------------------
  threeD: [
    {
      id: "3d-cyber-alley",
      title: "Soldado futurista animado",
      subCategories: ["personajes"],
      subLabel: "Personajes",
      software: "Blender · Texturizado PBR",
      video: "assets/videos/soldado-futurista.mp4",
      summary:
        "Un soldado creado por mí y modelado a mano que sirve directamente para texturizar y animar.",
      stack: ["Blender", "Maya", "Texturizado PBR", "Unity WebGL"],
      demoUrl: "https://drive.google.com/drive/folders/1MZ2cnWfnyPxRzF9Lou7suim7_IHyoabX?usp=drive_link"
    },
    {
      id: "3d-character-unit",
      title: "Ninja en discoteca animado",
      subCategories: ["personajes", "montaje"],
      subLabel: "Personaje + Montaje",
      software: "Blender · Maya · Texturizado",
      video: "assets/videos/ninja-discoteca.mp4",
      summary:
        "Personaje hecho totalmente en Maya incluyendo animación, modelado y texturizado.",
      stack: ["Blender", "Maya", "Texturizado", "Rigging"],
      demoUrl: "https://drive.google.com/drive/folders/1wStIfZ1wWIPpXU3o098CSx29erYShbAL?usp=drive_link"
    },
    {
      id: "3d-prop-reactor",
      title: "Proyecto de patente",
      subCategories: ["montaje"],
      subLabel: "Montaje",
      software: "Blender · Maya · Texturizado",
      video: "assets/videos/proyecto-patente.mp4",
      summary:
        "Un trabajo solicitado para una patente en trámite para agregar una luz trasera a los automotores para mejorar la visibilidad en la noche.",
      stack: ["Blender", "Hard Surface", "Texturizado", "GLTF"],
      demoUrl: "https://drive.google.com/drive/folders/1R6IoA9ytL4tL_t2Me2sZ0YrxBnUN6I20?usp=sharing"
    },
    {
      id: "3d-prop-kit",
      title: "Mesa-Impresión 3D",
      subCategories: ["piezas"],
      subLabel: "Pieza / Prop",
      software: "Blender · Texturizado Atlas",
      video: "assets/videos/mesa-impresion-3d.mp4",
      summary:
        " Entorno completo que podría ser parte del nivel de un vídeojuego en 3D con texturas simples y avanzadas.",
      stack: ["Blender", "Texture Atlas", "FBX", "Texturizado"],
      demoUrl: "https://drive.google.com/drive/folders/13X927G1G7xKozLQNS2xIhHCOrqyaqHrb?usp=drive_link"
    }
  ],

  // --------------------------------------------------------------------------
  // 4. ANIMACIÓN 2D Y MONTAJE / COLLAGE (Publicidad Audífonos al final)
  // --------------------------------------------------------------------------
  animations: [
    {
      id: "anim-comp-general",
      title: "Composición General",
      tag: "Motion Graphics",
      video: "assets/videos/animacion/Comp GENERAL.mp4",
      caption: "Composición general con transiciones y ritmo visual."
    },
    {
      id: "anim-controles",
      title: "Controles & Efectos",
      tag: "VFX / UI Motion",
      video: "assets/videos/animacion/Controles effects.mp4",
      caption: "Animación de interfaz, controles y efectos visuales."
    },
    {
      id: "anim-doxing",
      title: "Pieza Doxing",
      tag: "Edición & Motion",
      video: "assets/videos/animacion/DOXING.mp4",
      caption: "Animación tipográfica y montaje dinámico."
    },
    {
      id: "anim-huida",
      title: "Donde Termina la Huida",
      tag: "Narrativa / Escena",
      video: "assets/videos/animacion/VIDEASO DONDE TERMINA LA HUIDA.mp4",
      caption: "Secuencia animada y montaje audiovisual."
    },
    {
      id: "anim-minecraft",
      title: "Trailer Minecraft Dungeons",
      tag: "Trailer / Edición",
      video: "assets/videos/animacion/MINECRAFT DUNGEONS TRAILER.mp4",
      caption: "Edición de ritmo, cortes e impacto estilo tráiler."
    },
    // Próximamente: agrega aquí los 2 nuevos videos antes del cierre
    {
      id: "anim-audifonos",
      title: "Publicidad Audífonos",
      tag: "Cierre · Comercial 3D/2D",
      video: "assets/videos/animacion/AUDIFONOS PUBLICIDAD.mp4",
      caption: "Pieza publicitaria destacada enfocada en producto y montaje."
    }
  ],

  // --------------------------------------------------------------------------
  // 5. ILUSTRACIÓN Y BRANDING — EL SALTAMONTES ARCOÍRIS
  // --------------------------------------------------------------------------
  branding: {
    id: "branding-saltamontes",
    eyebrow: "PROYECTO INTEGRAL · VECTORES & IDENTIDAD",
    title: "El Saltamontes Arcoíris — Fundamentos de la Forma",
    subtitle: "Ilustración vectorial · Inspiración Andreas Preis · Tipografía & Mockups",
    image: "assets/branding/saltamontes-arcoiris.jpg",
    imageAlt: "Ilustración vectorial Fundamentos de la Forma - El Saltamontes Arcoíris",
    summary:
      "Ejercicio completo de ilustración con vectores donde se exploran principios de forma, color, proporción y ritmo visual. Tomando como referente la estética geométrica y orgánica de Andreas Preis combinada con estilo propio, el personaje —El Saltamontes Arcoíris— se llevó desde la ilustración principal hasta ejercicios tipográficos y múltiples mockups sobre productos reales.",
    highlights: [
      {
        label: "Forma & Proporción",
        desc: "Simetría constructiva, jerarquía de líneas y lectura clara de silueta."
      },
      {
        label: "Color & Textura",
        desc: "Paleta arcoíris de alto contraste acompañada de tramas orgánicas vectoriales."
      },
      {
        label: "Tipografía",
        desc: "Composición editorial aplicada al sistema visual «Fundamentos de la Forma»."
      },
      {
        label: "Mockups Reales",
        desc: "Adaptación de la ilustración principal sobre productos físicos reales."
      }
    ],
    stack: ["Adobe Illustrator", "Ilustración Vectorial", "Branding", "Tipografía", "Mockups de Producto"],
    // Enlace directo al PDF / libro en Google Drive
    pdfUrl: "https://drive.google.com/drive/folders/1f2lz-iy-pi7lgGKGIw3AF4s7_BDfcu9q?usp=sharing"
  },

  // --------------------------------------------------------------------------
  // 5. HABILIDADES Y PIPELINE — EN EL ORDEN EXACTO SOLICITADO
  // --------------------------------------------------------------------------
  skills: [
    {
      group: "Desarrollo & Apps",
      items: [
        { name: "GitHub", level: "1° · Principal", pct: 92, tag: "Control de versiones & Repos" },
        { name: "Kotlin", level: "2° · Móvil / Apps", pct: 80, tag: "Android & Lógica" },
        { name: "HTML, CSS & JS", level: "3° · Web", pct: 70, tag: "Interfaces & Web Apps" }
      ]
    },
    {
      group: "Videojuegos & Motores",
      items: [
        { name: "WebGL (Unity)", level: "1° · Principal", pct: 90, tag: "Builds Web & 3D en tiempo real" },
        { name: "Construct", level: "2° · Prototipos 2D", pct: 78, tag: "Eventos rápidos & HTML5" },
        { name: "Unreal Engine", level: "3° · Escenas / Lookdev", pct: 66, tag: "Iluminación & Vertical Slices" }
      ]
    },
    {
      group: "Arte & Pipeline 3D",
      items: [
        { name: "Blender", level: "1° · Principal", pct: 94, tag: "Modelado, Entornos & Props" },
        { name: "Maya", level: "2° · Pipeline", pct: 76, tag: "Topología, UVs & Escena" },
        { name: "Texturizado", level: "3° · Acabado PBR", pct: 68, tag: "Mapas PBR, Trim Sheets & Atlas" }
      ]
    }
  ]
};
