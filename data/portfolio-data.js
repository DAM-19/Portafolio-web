/**
 * ============================================================================
 * PORTAFOLIO DATA — Archivo central de configuración y proyectos
 * ============================================================================
 * Edita este archivo para personalizar tu nombre, tu foto PNG sin fondo,
 * tu carpeta de Google Drive (solo lectura) y tus proyectos.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brand: "ALEJO.DEV", // Cambia por tu alias o marca
    name: "Alejandro",
    // Coloca tu foto recortada en PNG (fondo transparente) dentro de assets/mi-foto.png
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
    status: "Construyendo v1.1",
    email: "alejomartin9508.com",
    cvUrl: "https://drive.google.com/drive/folders/1plWdp8OBj9wxQaaOiN7G29P3MsEDaiwu?usp=drive_link",
    // Solo Google Drive en el comienzo (carpeta pública de solo lectura con todo)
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
    ]
  },

  // --------------------------------------------------------------------------
  // 1. APLICACIONES (Primera sección del portafolio)
  // --------------------------------------------------------------------------
  apps: [
    {
      id: "app-taskflow",
      title: "Depsal 360 - Desarrollo personal",
      status: "PUBLICADA",
      statusType: "live",
      category: "Android App",
      summary:
        "Caja de herramientas para tu desarrollo personal con IA en un solo lugar.",
      problem:
        "Los tableros tradicionales suelen ser lentos y sobrecargados para equipos pequeños o freelancers.",
      solution:
        "Interfaz limpia de una sola vista con atajos de teclado, temporizador integrado y exportación a JSON/CSV.",
      role: "Diseño UI/UX + Frontend completo",
      stack: ["Kotlin", "Android", "LocalStorage", "Minimalismo"],
      previewStyle: "dashboard",
      demoUrl: "https://play.google.com/store/apps/details?id=com.version.depsal360",
      downloadUrl: "https://drive.google.com/",
      repoUrl: "https://github.com/",
      specs: {
        Plataforma: "Web / PWA",
        Rendimiento: "99 Lighthouse",
        Descarga: "Código + Build ZIP (4.2 MB)"
      }
    },
    {
      id: "app-kotlin-companion",
      title: "Valcore - Inventario y ventas",
      status: "PUBLICADA",
      statusType: "live",
      category: "Android / Kotlin",
      summary:
        "Gestiona inventario, ventas, cotizaciones y empleados en un solo lugar.",
      problem:
        "Necesitaba consultar referencias, checklists y apuntes técnicos rápido desde el celular sin depender de internet.",
      solution:
        "Arquitectura ligera en Kotlin con almacenamiento local persistente y sincronización exportable.",
      role: "Desarrollo Android en Kotlin + UI",
      stack: ["Kotlin", "Android", "IA", "Material UI"],
      previewStyle: "tool",
      demoUrl: "https://play.google.com/store/apps/details?id=com.novabyte.business",
      downloadUrl: "https://drive.google.com/",
      repoUrl: "https://github.com/",
      specs: {
        Lenguaje: "Kotlin Nativo",
        Peso: "APK ligero (11 MB)",
        Descarga: "APK + Repo en Drive"
      }
    },
    {
      id: "app-configurator",
      title: "Compostot - Estaciones para perros",
      status: "LIVE",
      statusType: "beta",
      category: "Android App",
      summary:
        "Prototipo de una app que conectaria estaciones con productos para perros en parques con usuarios.",
      problem:
        "Las fotos estáticas no muestran detalles mecánicos ni acabados en páginas de producto.",
      solution:
        "Visor ligero WebGL optimizado para móvil con selector de colores e iluminación dinámica.",
      role: "Modelado 3D + Integración Web",
      stack: ["Prototipo", "App", "Github", "Responsive"],
      previewStyle: "visor3d",
      demoUrl: "https://example.com",
      downloadUrl: "https://drive.google.com/",
      repoUrl: "https://github.com/",
      specs: {
        Carga: "< 1.8s en 4G",
        Modelo: "12k Tris comprimido",
        Descarga: "Plantilla Web + .GLB (9.5 MB)"
      }
    }
  ],

  appLabTools: [
    {
      name: "Conversor RGB a Hex & PBR",
      desc: "Convierte valores lineales y sRGB para shaders.",
      badge: "LIVE",
      url: "https://drive.google.com/"
    },
    {
      name: "Calculadora de Texel Density",
      desc: "Calcula resolución ideal para entornos 3D.",
      badge: "LIVE",
      url: "https://drive.google.com/"
    },
    {
      name: "Generador de Paletas Cyber",
      desc: "Exporta variables CSS oscuras listas para copiar.",
      badge: "BETA",
      url: "https://drive.google.com/"
    },
    {
      name: "Checklist de Optimización WebGL",
      desc: "Guía interactiva previa a publicar builds.",
      badge: "OPEN",
      url: "https://drive.google.com/"
    }
  ],

  // --------------------------------------------------------------------------
  // 2. JUEGOS Y PROTOTIPOS (Segunda sección del portafolio)
  // --------------------------------------------------------------------------
  games: [
    {
      id: "game-neon-drift",
      title: "Business Hub",
      status: "WEBGL PLAYABLE",
      statusType: "live",
      genre: "Acción / Arcade 3D",
      engine: "Unity WebGL",
      summary:
        "Prototipo de manejo empresarial tipo civilization exportado a WebGL para jugar directo en navegador.",
      problem:
        "Lograr sensación de impacto fluida a 60 FPS corriendo dentro de WebGL sin tiempos de carga largos.",
      solution:
        "Object pooling para proyectiles, compresión de texturas y post-procesado optimizado.",
      role: "Game Design · Programación · Entorno 3D",
      stack: ["Unity WebGL", "C#", "Blender", "Material slots"],
      previewStyle: "arcade",
      playUrl: "https://drive.google.com/",
      downloadUrl: "https://drive.google.com/",
      specs: {
        Motor: "Unity (WebGL)",
        Controles: "WASD + Mouse / Gamepad",
        Build: "WebGL + Windows ZIP"
      }
    },
    {
      id: "game-construct-rush",
      title: "Sector Zero: Breach",
      status: "JUGABLE",
      statusType: "live",
      genre: "Plataformas / Acción 2D",
      engine: "Construct",
      summary:
        "Juego ágil en 2D con mecánicas de dash, enemigos por patrones y niveles rápidos.",
      problem:
        "Ajustar la respuesta de salto y colisiones para que se sienta preciso tanto en teclado como en táctil.",
      solution:
        "Coyote time, buffer de salto y sistema modular de eventos limpios en Construct.",
      role: "Diseño de niveles · Lógica · UI",
      stack: ["Construct", "HTML5 Export", "Game Feel"],
      previewStyle: "orbital",
      playUrl: "https://drive.google.com/",
      downloadUrl: "https://drive.google.com/",
      specs: {
        Motor: "Construct",
        Formato: "HTML5 / WebGL",
        Peso: "Build ligero (< 15 MB)"
      }
    },
    {
      id: "game-echo-ruins",
      title: "Echoes of the Monolith",
      status: "DEMO v0.4",
      statusType: "beta",
      genre: "Exploración / Atmosférico",
      engine: "Unreal Engine",
      summary:
        "Vertical slice enfocado en iluminación cinematográfica, entornos modulares y acertijos espaciales.",
      problem:
        "Guiar al jugador por un escenario oscuro sin saturar la pantalla con marcadores.",
      solution:
        "Diseño de nivel guiado por luz, materiales emisivos y audio espacial.",
      role: "Level Design · Lighting · Entorno 3D",
      stack: ["Unreal Engine", "Blueprints", "Blender", "PBR"],
      previewStyle: "adventure",
      playUrl: "https://drive.google.com/",
      downloadUrl: "https://drive.google.com/",
      specs: {
        Motor: "Unreal Engine",
        Duración: "~12 min demo jugable",
        Build: "Carpeta Drive (Solo lectura)"
      }
    }
  ],

  // --------------------------------------------------------------------------
  // 3. ARTE & MODELOS 3D (Tercera sección: Entornos, Personajes, Piezas)
  // --------------------------------------------------------------------------
  threeD: [
    {
      id: "3d-cyber-alley",
      title: "Estación Subterránea Sector-09",
      subCategory: "entornos",
      subLabel: "Entorno",
      software: "Blender · Maya · Texturizado PBR",
      polyCount: "48,500 Tris (Modular)",
      textures: "2x Trim Sheets 2K PBR",
      shape3d: "terrain",
      summary:
        "Entorno modular sci-fi optimizado para tiempo real usando trim sheets y decalques reutilizables.",
      problem:
        "Construir un escenario grande y detallado sin usar decenas de texturas únicas pesadas.",
      solution:
        "Kit de 18 módulos encajables en grid y 2 trim sheets maestros para todo el escenario.",
      role: "Environment Art · Iluminación · Optimización",
      stack: ["Blender", "Maya", "Texturizado PBR", "Unity WebGL"],
      demoUrl: "https://drive.google.com/",
      downloadUrl: "https://drive.google.com/",
      specs: {
        Categoría: "Entorno Modular Game-Ready",
        Polígonos: "48.5k Tris escena completa",
        Incluye: ".BLEND + .FBX + Texturas PBR"
      }
    },
    {
      id: "3d-character-unit",
      title: "Unidad K-04 (Explorador Estilizado)",
      subCategory: "personajes",
      subLabel: "Personaje",
      software: "Blender · Maya · Texturizado",
      polyCount: "24,200 Tris (Rigged)",
      textures: "2 Sets 2K (PBR Metal/Rough)",
      shape3d: "icosahedron",
      summary:
        "Personaje estilizado listo para animación con topología limpia en articulaciones y rig básico.",
      problem:
        "Evitar deformaciones en hombros y rodillas manteniendo un presupuesto bajo para motor.",
      solution:
        "Retopología manual con loops anatómicos y bakeo de detalles en mapa de normales.",
      role: "Modelado · Retopología · UVs · Texturizado · Rig",
      stack: ["Blender", "Maya", "Texturizado", "Rigging"],
      demoUrl: "https://drive.google.com/",
      downloadUrl: "https://drive.google.com/",
      specs: {
        Categoría: "Personaje Rigged",
        Polígonos: "24.2k Tris",
        Incluye: ".BLEND / .MA + .GLB + Texturas"
      }
    },
    {
      id: "3d-prop-reactor",
      title: "Núcleo Energético Portátil Mk.II",
      subCategory: "piezas",
      subLabel: "Pieza / Prop",
      software: "Blender · Maya · Texturizado",
      polyCount: "7,400 Tris",
      textures: "1 Atlas 2K PBR + Emissive",
      shape3d: "torus",
      summary:
        "Hero prop mecánico con piezas móviles preparadas para animación e interacción en juegos.",
      problem:
        "Lograr lectura clara de silueta y desgaste realista a distancia cercana en primera persona.",
      solution:
        "Sub-partes separadas por pivote lógico, biselados controlados y mapa emisivo en núcleo.",
      role: "Hard-Surface Modeling · Bake · Texturizado",
      stack: ["Blender", "Hard Surface", "Texturizado", "GLTF"],
      demoUrl: "https://drive.google.com/",
      downloadUrl: "https://drive.google.com/",
      specs: {
        Categoría: "Hero Prop Hard-Surface",
        Polígonos: "7.4k Tris (LOD0)",
        Incluye: ".FBX + .GLB + Texturas 2K"
      }
    },
    {
      id: "3d-prop-kit",
      title: "Pack de Reliquias & Cristales",
      subCategory: "piezas",
      subLabel: "Pieza / Prop",
      software: "Blender · Texturizado Atlas",
      polyCount: "1,200 – 3,800 Tris c/u",
      textures: "1 Atlas compartido 2K",
      shape3d: "crystal",
      summary:
        "Colección de 10 piezas estilizadas listas para arrastrar a escenas de fantasía o sci-fi.",
      problem:
        "Mantener coherencia artística y bajo costo de draw calls al poblar niveles grandes.",
      solution:
        "Un solo material compartido (Texture Atlas) para los 10 props con variación de shader.",
      role: "Modelado · UVs en Atlas · Prefabs",
      stack: ["Blender", "Texture Atlas", "FBX", "Texturizado"],
      demoUrl: "https://drive.google.com/",
      downloadUrl: "https://drive.google.com/",
      specs: {
        Categoría: "Pack de 10 Assets",
        Polígonos: "Low-Mid Poly optimizado",
        Incluye: "UnityPackage + .FBX + .BLEND"
      }
    }
  ],

  // --------------------------------------------------------------------------
  // 4. BÓVEDA DE RECURSOS Y DESCARGABLES (Todo apuntando a tu Drive)
  // --------------------------------------------------------------------------
  resources: [
    {
      name: "Kit Modular Estación Sci-Fi (18 Piezas)",
      type: "3D",
      format: ".BLEND / .FBX / PBR",
      size: "145 MB",
      host: "Google Drive",
      license: "Solo lectura / Descarga",
      url: "https://drive.google.com/"
    },
    {
      name: "Personaje K-04 Rigged + Animaciones base",
      type: "3D",
      format: ".BLEND / .GLB",
      size: "68 MB",
      host: "Google Drive",
      license: "Demo / Portafolio",
      url: "https://drive.google.com/"
    },
    {
      name: "Pack de 10 Props Reliquias (Texture Atlas)",
      type: "3D",
      format: ".UNITYPACKAGE / .FBX",
      size: "42 MB",
      host: "Google Drive",
      license: "Solo lectura / Descarga",
      url: "https://drive.google.com/"
    },
    {
      name: "Neon Core: Protocol — Build WebGL + Win",
      type: "Juegos",
      format: "WebGL + .ZIP",
      size: "85 MB",
      host: "Google Drive",
      license: "Demo jugable",
      url: "https://drive.google.com/"
    },
    {
      name: "TrackVault — App Android en Kotlin",
      type: "Apps",
      format: ".APK + Código",
      size: "11 MB",
      host: "Google Drive / GitHub",
      license: "Portafolio",
      url: "https://drive.google.com/"
    },
    {
      name: "Plantilla Visor Web 3D (HTML / CSS / JS)",
      type: "Apps",
      format: "HTML / CSS / JS (.ZIP)",
      size: "9.5 MB",
      host: "Google Drive",
      license: "Open Source",
      url: "https://drive.google.com/"
    }
  ],

  // --------------------------------------------------------------------------
  // 5. HABILIDADES Y PIPELINE — EN EL ORDEN EXACTO SOLICITADO
  //    (Y así mismo se llenan las barras de mayor a menor en ese orden)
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
