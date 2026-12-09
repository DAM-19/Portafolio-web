/**
 * ============================================================================
 * APP.JS — Renderizado dinámico, videos 3D, imágenes y contacto directo
 * ============================================================================
 */
(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const esc = (str = "") =>
    String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copiado al portapapeles`);
    } catch {
      showToast(`${label}: ${text}`);
    }
  }

  // ==========================================================================
  // 1. HIDRATAR PERFIL, GOOGLE DRIVE Y FOTO PNG EN HERO
  // ==========================================================================
  function initProfile() {
    const p = data.profile;
    $("#brandText").textContent = p.brand;
    $("#footerBrand").textContent = p.brand;
    $("#footerYear").textContent = new Date().getFullYear();
    $("#availabilityBadge").textContent = p.availability;
    $("#heroName").textContent = p.name;
    $("#heroBio").textContent = p.bioShort;
    $("#aboutBioLong").textContent = p.bioLong;
    $("#cvLink").href = p.cvUrl;

    const drive = p.driveFolder || {
      label: "Carpeta Google Drive (Solo lectura)",
      sublabel: "Todo el portafolio y recursos",
      url: "https://drive.google.com/"
    };
    $("#driveOnlyWrap").innerHTML = `
      <a class="drive-card-link" href="${esc(drive.url)}" target="_blank" rel="noopener noreferrer">
        <div class="drive-left">
          <span class="drive-icon-box" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
              <path d="M12 3L4 17h5l8-14h-5z"></path>
              <path d="M14.5 7.5L20 17h-9l-2.5 4H19l3-5-5-8.5z"></path>
            </svg>
          </span>
          <div>
            <span class="drive-title">${esc(drive.label)}</span>
            <span class="drive-sub">${esc(drive.sublabel)}</span>
          </div>
        </div>
        <span class="drive-arrow">Abrir Drive ↗</span>
      </a>
    `;

    const img = $("#heroAvatarImg");
    const placeholder = $("#avatarPlaceholder");
    if (p.avatarPng) {
      img.src = p.avatarPng;
      img.alt = p.avatarAlt || p.name;
      img.onerror = () => {
        img.hidden = true;
        placeholder.hidden = false;
      };
      img.onload = () => {
        img.hidden = false;
        placeholder.hidden = true;
      };
    } else {
      img.hidden = true;
      placeholder.hidden = false;
    }

    $("#heroStatsGrid").innerHTML = p.stats
      .map(
        (s) => `
        <div class="stat-box">
          <div class="stat-value">${esc(s.value)}</div>
          <div class="stat-label">${esc(s.label)}</div>
        </div>`
      )
      .join("");

    const jsonSnippet = {
      alias: p.brand,
      dev: ["GitHub", "Kotlin", "HTML/CSS/JS"],
      games: ["Unity WebGL", "Construct", "Unreal"],
      "3d": ["Blender", "Maya", "Texturizado"],
      drive: "solo-lectura"
    };
    $("#profileJsonBlock").textContent = JSON.stringify(jsonSnippet, null, 2);
  }

  // ==========================================================================
  // 2. FONDO DINÁMICO INTERACTIVO
  // ==========================================================================
  function initBackgroundFX() {
    const canvas = $("#bgFxCanvas");
    const ctx = canvas.getContext("2d");
    const modes = [
      { id: "constellation", label: "Fondo: Constelación" },
      { id: "wave", label: "Fondo: Onda Cyber" },
      { id: "aurora", label: "Fondo: Aurora" }
    ];
    let modeIdx = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const pointer = { x: w / 2, y: h / 2, active: false };

    const count = Math.min(85, Math.max(45, Math.floor((w * h) / 18000)));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 1.8 + 1.2
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    window.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    });

    let t = 0;
    function draw() {
      ctx.clearRect(0, 0, w, h);
      const mode = modes[modeIdx].id;
      t += 0.018;

      if (mode === "constellation") {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;

          for (let j = i + 1; j < nodes.length; j++) {
            const m = nodes[j];
            const dist = Math.hypot(n.x - m.x, n.y - m.y);
            if (dist < 145) {
              const alpha = (1 - dist / 145) * 0.34;
              ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(m.x, m.y);
              ctx.stroke();
            }
          }

          if (pointer.active) {
            const pd = Math.hypot(n.x - pointer.x, n.y - pointer.y);
            if (pd < 190) {
              const alpha = (1 - pd / 190) * 0.55;
              ctx.strokeStyle = `rgba(129, 140, 248, ${alpha})`;
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
            }
          }

          ctx.fillStyle = "rgba(103, 232, 249, 0.78)";
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (mode === "wave") {
        const cols = 26;
        const rows = 14;
        const pts = [];
        const mxShift = pointer.active ? (pointer.x / w - 0.5) * 60 : 0;

        for (let r = 0; r < rows; r++) {
          const rowArr = [];
          const depth = r / (rows - 1);
          const yBase = h * 0.42 + depth * h * 0.62;
          for (let c = 0; c < cols; c++) {
            const nx = c / (cols - 1);
            const wave = Math.sin(nx * 6 + t + r * 0.45) * (14 + depth * 18);
            const px = (nx - 0.5) * w * (0.7 + depth * 0.68) + w / 2 + mxShift * depth;
            rowArr.push({ x: px, y: yBase + wave });
          }
          pts.push(rowArr);
        }

        ctx.lineWidth = 1;
        for (let r = 0; r < rows; r++) {
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.12 + (r / rows) * 0.34})`;
          ctx.beginPath();
          for (let c = 0; c < cols; c++) {
            const p = pts[r][c];
            if (c === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
        for (let c = 0; c < cols; c++) {
          ctx.strokeStyle = "rgba(129, 140, 248, 0.16)";
          ctx.beginPath();
          for (let r = 0; r < rows; r++) {
            const p = pts[r][c];
            if (r === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
      } else {
        nodes.forEach((n, idx) => {
          n.y -= 0.28;
          n.x += Math.sin(t + idx) * 0.2;
          if (n.y < -10) {
            n.y = h + 10;
            n.x = Math.random() * w;
          }
          ctx.fillStyle = idx % 2 === 0 ? "rgba(34, 211, 238, 0.42)" : "rgba(168, 85, 247, 0.38)";
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r * 1.15, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      requestAnimationFrame(draw);
    }
    draw();

    const toggleBtn = $("#bgModeToggle");
    toggleBtn.addEventListener("click", () => {
      modeIdx = (modeIdx + 1) % modes.length;
      document.body.dataset.bgMode = modes[modeIdx].id;
      toggleBtn.textContent = modes[modeIdx].label;
      showToast(`Cambiado a ${modes[modeIdx].label}`);
    });
  }

  // ==========================================================================
  // 3. EFECTO TYPEWRITER
  // ==========================================================================
  function initTypewriter() {
    const roles = data.profile.rolesTyped || [data.profile.roleHeadline];
    const target = $("#typedRole");
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        target.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          return setTimeout(tick, 1800);
        }
        return setTimeout(tick, 45);
      } else {
        charIdx--;
        target.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          return setTimeout(tick, 320);
        }
        return setTimeout(tick, 24);
      }
    }
    tick();
  }

  // ==========================================================================
  // 4. NÚCLEO 3D DEL HERO (DETRÁS DE LA FOTO PNG)
  // ==========================================================================
  function buildGeometry(type) {
    const vertices = [];
    const faces = [];

    if (type === "icosahedron") {
      const t = (1 + Math.sqrt(5)) / 2;
      const raw = [
        [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
        [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
        [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]
      ];
      raw.forEach(([x, y, z]) => {
        const len = Math.hypot(x, y, z);
        vertices.push([x / len, y / len, z / len]);
      });
      faces.push(
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
        [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
        [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
      );
    } else if (type === "crystal") {
      const sides = 8;
      vertices.push([0, -1.25, 0], [0, 1.25, 0]);
      for (let i = 0; i < sides; i++) {
        const a = (i / sides) * Math.PI * 2;
        vertices.push([Math.cos(a) * 0.72, -0.32, Math.sin(a) * 0.72]);
        vertices.push([Math.cos(a + 0.18) * 0.56, 0.42, Math.sin(a + 0.18) * 0.56]);
      }
      for (let i = 0; i < sides; i++) {
        const b1 = 2 + i * 2;
        const t1 = 3 + i * 2;
        const b2 = 2 + ((i + 1) % sides) * 2;
        const t2 = 3 + ((i + 1) % sides) * 2;
        faces.push([0, b2, b1], [b1, b2, t2, t1], [1, t1, t2]);
      }
    } else if (type === "torus") {
      const segU = 16;
      const segV = 8;
      const R = 0.78;
      const r = 0.3;
      for (let u = 0; u < segU; u++) {
        const theta = (u / segU) * Math.PI * 2;
        for (let v = 0; v < segV; v++) {
          const phi = (v / segV) * Math.PI * 2;
          vertices.push([
            (R + r * Math.cos(phi)) * Math.cos(theta),
            r * Math.sin(phi),
            (R + r * Math.cos(phi)) * Math.sin(theta)
          ]);
        }
      }
      for (let u = 0; u < segU; u++) {
        for (let v = 0; v < segV; v++) {
          const a = u * segV + v;
          const b = ((u + 1) % segU) * segV + v;
          const c = ((u + 1) % segU) * segV + ((v + 1) % segV);
          const d = u * segV + ((v + 1) % segV);
          faces.push([a, b, c, d]);
        }
      }
    } else {
      const s = 0.78;
      vertices.push(
        [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
        [-s, -s, s], [s, -s, s], [s, s, s], [-s, s, s]
      );
      faces.push(
        [0, 1, 2, 3], [4, 5, 6, 7],
        [0, 1, 5, 4], [2, 3, 7, 6],
        [0, 3, 7, 4], [1, 2, 6, 5]
      );
    }

    return { vertices, faces };
  }

  function create3DViewport(canvas, initialShape = "icosahedron", scaleFactor = 0.72) {
    const ctx = canvas.getContext("2d");
    let geometry = buildGeometry(initialShape);
    let rotX = 0.42;
    let rotY = 0.65;
    let wireframeOnly = true;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(240, rect.width) * dpr;
      canvas.height = Math.max(200, rect.height) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project([x, y, z], w, h) {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const dist = 3.4;
      const scale = Math.min(w, h) * scaleFactor;
      const factor = dist / (dist + z2);
      return { sx: w / 2 + x1 * factor * scale, sy: h / 2 - y2 * factor * scale, z: z2 };
    }

    function render() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      if (!dragging) rotY += 0.007;

      const projected = geometry.vertices.map((v) => project(v, w, h));
      const sortedFaces = geometry.faces
        .map((face) => {
          const pts = face.map((idx) => projected[idx]);
          const avgZ = pts.reduce((acc, p) => acc + p.z, 0) / pts.length;
          return { pts, avgZ };
        })
        .sort((a, b) => b.avgZ - a.avgZ);

      sortedFaces.forEach(({ pts, avgZ }) => {
        ctx.beginPath();
        pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        });
        ctx.closePath();

        if (!wireframeOnly) {
          const light = Math.max(0.18, Math.min(0.9, 0.55 - avgZ * 0.32));
          ctx.fillStyle = `rgba(14, 116, 144, ${light * 0.58})`;
          ctx.fill();
        } else {
          ctx.fillStyle = "rgba(34, 211, 238, 0.03)";
          ctx.fill();
        }

        ctx.strokeStyle = wireframeOnly
          ? "rgba(34, 211, 238, 0.68)"
          : "rgba(129, 140, 248, 0.55)";
        ctx.lineWidth = wireframeOnly ? 1.2 : 1;
        ctx.stroke();
      });

      if (wireframeOnly) {
        projected.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(165, 243, 252, 0.85)";
          ctx.fill();
        });
      }

      requestAnimationFrame(render);
    }

    canvas.addEventListener("mousedown", (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      rotY += (e.clientX - lastX) * 0.01;
      rotX += (e.clientY - lastY) * 0.01;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    window.addEventListener("mouseup", () => {
      dragging = false;
    });

    resize();
    window.addEventListener("resize", resize);
    render();

    return {
      setShape(shape) {
        geometry = buildGeometry(shape);
      },
      setWireframe(val) {
        wireframeOnly = val;
      }
    };
  }

  // ==========================================================================
  // 5. RENDERIZAR APPS, JUEGOS, 3D (CON VIDEOS) Y SKILLS
  // ==========================================================================
  function renderImagePreview(src, title, status, statusType, badgeText, placeholderLabel) {
    return `
      <div class="card-preview">
        <img
          class="card-media-img"
          src="${esc(src || "")}"
          alt="${esc(title)}"
          loading="lazy"
          onload="if (this.naturalWidth && this.naturalHeight && (this.naturalWidth / this.naturalHeight) <= 1.25) { this.classList.add('is-square-logo'); }"
          onerror="this.hidden=true; this.nextElementSibling.hidden=true; this.parentElement.querySelector('.card-media-fallback').hidden=false;"
        />
        <div class="card-media-scrim"></div>
        <div class="card-media-fallback" hidden>
          <span class="fallback-icon">🖼</span>
          <span class="fallback-text">${esc(placeholderLabel)}<br /><code>${esc(src || "")}</code></span>
        </div>
        <div class="preview-top">
          <span class="status-pill ${statusType === "live" ? "status-live" : "status-beta"}">${esc(status)}</span>
          <span class="category-badge">${esc(badgeText)}</span>
        </div>
      </div>
    `;
  }

  function renderApps() {
    $("#appsGrid").innerHTML = data.apps
      .map(
        (app) => `
      <article class="glass-card project-card reveal">
        ${renderImagePreview(
          app.image,
          app.title,
          app.status,
          app.statusType,
          app.category,
          "Agrega tu captura de app aquí:"
        )}

        <div class="card-body">
          <h3 class="card-title">${esc(app.title)}</h3>
          <p class="card-summary">${esc(app.summary)}</p>
          <div class="stack-row">
            ${app.stack.map((t) => `<span class="stack-chip">${esc(t)}</span>`).join("")}
          </div>
        </div>

        <div class="card-actions">
          <a class="btn btn-primary" href="${esc(app.demoUrl)}" target="_blank" rel="noopener noreferrer">Descargar ↗</a>
        </div>
      </article>`
      )
      .join("");
  }

  function renderGames() {
    $("#gamesGrid").innerHTML = data.games
      .map(
        (game) => `
      <article class="glass-card project-card reveal">
        ${renderImagePreview(
          game.image,
          game.title,
          game.status,
          game.statusType,
          game.engine,
          "Agrega tu imagen del juego aquí:"
        )}

        <div class="card-body">
          <h3 class="card-title">${esc(game.title)}</h3>
          <p class="card-meta-line">${esc(game.role)}</p>
          <p class="card-summary">${esc(game.summary)}</p>
          <div class="stack-row">
            ${game.stack.map((t) => `<span class="stack-chip">${esc(t)}</span>`).join("")}
          </div>
        </div>

        <div class="card-actions">
          <a class="btn btn-primary" href="${esc(game.playUrl)}" target="_blank" rel="noopener noreferrer">Jugar ↗</a>
        </div>
      </article>`
      )
      .join("");
  }

  function render3D(filter = "todos") {
    const items =
      filter === "todos"
        ? data.threeD
        : data.threeD.filter((item) => {
            const cats = item.subCategories || [item.subCategory];
            return cats.includes(filter);
          });

    $("#threeDGrid").innerHTML = items
      .map(
        (item) => `
      <article class="glass-card project-card">
        <div class="card-preview preview-video">
          <div class="preview-top">
            <span class="status-pill status-live">${esc(item.subLabel)}</span>
          </div>
          <video
            class="card-media-video"
            src="${esc(item.video || "")}"
            controls
            muted
            loop
            playsinline
            preload="metadata"
            onerror="this.hidden=true; this.nextElementSibling.hidden=false;"
          ></video>
          <div class="card-media-fallback" hidden>
            <span class="fallback-icon">▶</span>
            <span class="fallback-text">Sube tu video 3D (.mp4) en:<br /><code>${esc(item.video || "")}</code></span>
          </div>
        </div>

        <div class="card-body">
          <h3 class="card-title">${esc(item.title)}</h3>
          <p class="card-meta-line">${esc(item.software)}</p>
          <p class="card-summary">${esc(item.summary)}</p>
          <div class="stack-row">
            ${item.stack.map((t) => `<span class="stack-chip">${esc(t)}</span>`).join("")}
          </div>
        </div>

        <div class="card-actions">
          <a class="btn btn-primary" href="${esc(item.demoUrl)}" target="_blank" rel="noopener noreferrer">Ver carpeta en Drive ↗</a>
        </div>
      </article>`
      )
      .join("");

    // Manejo de error en <video> cuando el .mp4 aún no existe
    $$("#threeDGrid video").forEach((vid) => {
      vid.addEventListener("error", () => {
        vid.hidden = true;
        const fb = vid.nextElementSibling;
        if (fb) fb.hidden = false;
      });
    });
  }

  function renderSkills() {
    $("#skillsGrid").innerHTML = data.skills
      .map(
        (group) => `
      <div class="glass-card skill-group-card reveal">
        <h3 class="skill-group-title">${esc(group.group)}</h3>
        <div class="skill-items">
          ${group.items
            .map(
              (sk, idx) => `
            <div>
              <div class="skill-row-top">
                <span class="skill-name">${esc(sk.name)}</span>
                <span class="skill-level">${esc(sk.level)}</span>
              </div>
              <div class="skill-bar-track">
                <div class="skill-bar-fill" data-pct="${Number(sk.pct)}" data-order="${idx}"></div>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>`
      )
      .join("");
  }

  function renderContactChannels() {
    const p = data.profile;
    const c = p.contact || {};
    const email = c.email || p.email;
    const waLabel = c.whatsappLabel || "+57 300 000 0000";
    const waHandle = c.whatsappHandle || "";
    const waUrl = c.whatsappUrl || "https://wa.me/";
    const phoneDisplay = c.phoneDisplay || waLabel;
    const phoneHref = c.phoneHref || `tel:${phoneDisplay.replace(/\s+/g, "")}`;
    const driveUrl = p.driveFolder ? p.driveFolder.url : p.cvUrl;

    $("#contactChannelsGrid").innerHTML = `
      <div class="contact-channel-card">
        <div class="channel-top">
          <span class="channel-label">WhatsApp</span>
          <span class="status-pill status-live">RÁPIDO</span>
        </div>
        <div class="channel-value">${esc(waLabel)}</div>
        <div class="channel-sub">${waHandle ? `Usuario: ${esc(waHandle)}` : "Chat directo"}</div>
        <div class="channel-actions">
          <a class="btn btn-primary" href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer">Escribir ↗</a>
          <button class="btn btn-glass js-copy" data-copy="${esc(waHandle || waLabel)}" data-label="WhatsApp" type="button">Copiar</button>
        </div>
      </div>

      <div class="contact-channel-card">
        <div class="channel-top">
          <span class="channel-label">Teléfono</span>
          <span class="tag-pill">LLAMADA</span>
        </div>
        <div class="channel-value">${esc(phoneDisplay)}</div>
        <div class="channel-sub">Disponible para llamadas o mensajes</div>
        <div class="channel-actions">
          <a class="btn btn-primary" href="${esc(phoneHref)}">Llamar ↗</a>
          <button class="btn btn-glass js-copy" data-copy="${esc(phoneDisplay)}" data-label="Teléfono" type="button">Copiar</button>
        </div>
      </div>

      <div class="contact-channel-card">
        <div class="channel-top">
          <span class="channel-label">Correo</span>
          <span class="tag-pill">EMAIL</span>
        </div>
        <div class="channel-value">${esc(email)}</div>
        <div class="channel-sub">Propuestas, contratos y envíos</div>
        <div class="channel-actions">
          <a class="btn btn-primary" href="mailto:${esc(email)}">Escribir ↗</a>
          <button class="btn btn-glass js-copy" data-copy="${esc(email)}" data-label="Correo" type="button">Copiar</button>
        </div>
      </div>

      <div class="contact-channel-card">
        <div class="channel-top">
          <span class="channel-label">Google Drive</span>
          <span class="status-pill status-live">SOLO LECTURA</span>
        </div>
        <div class="channel-value">Carpeta completa</div>
        <div class="channel-sub">Assets, builds, renders y CV</div>
        <div class="channel-actions">
          <a class="btn btn-glass" href="${esc(driveUrl)}" target="_blank" rel="noopener noreferrer">Abrir Drive ↗</a>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 6. HOVER 3D TILT + SPOTLIGHT + ANIMACIÓN DE BARRAS
  // ==========================================================================
  function initHoverEffects() {
    const glow = $("#cursorGlow");
    const ring = $("#cursorRing");

    window.addEventListener("pointermove", (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      ring.classList.add("active");

      const interactive = e.target.closest("a, button");
      ring.classList.toggle("hovering", Boolean(interactive));
    });

    const arena = $("#portraitArena");
    if (arena) {
      arena.addEventListener("pointermove", (e) => {
        const rect = arena.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        $$(".hud-float").forEach((hud) => {
          const depth = Number(hud.dataset.depth || 14);
          hud.style.transform = `translate3d(${nx * depth}px, ${ny * depth}px, 0)`;
        });
      });
      arena.addEventListener("pointerleave", () => {
        $$(".hud-float").forEach((hud) => {
          hud.style.transform = "translate3d(0, 0, 0)";
        });
      });
    }

    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".glass-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);

      if (card.classList.contains("project-card") || card.classList.contains("skill-group-card")) {
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 5;
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      }
    });

    document.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".project-card, .skill-group-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = "";
      }
    });
  }

  function initSkillBarsAnimation() {
    const section = $("#skills");
    if (!section) return;
    let animated = false;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            animated = true;
            $$(".skill-bar-fill").forEach((bar) => {
              const order = Number(bar.dataset.order || 0);
              const pct = Number(bar.dataset.pct || 70);
              setTimeout(() => {
                bar.style.width = `${pct}%`;
              }, order * 190);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(section);
  }

  // ==========================================================================
  // 7. EVENTOS GLOBALES (SIN MODAL EN CARDS)
  // ==========================================================================
  function initEvents() {
    const heroCanvas = $("#hero3dCanvas");
    const heroShapes = ["icosahedron", "crystal", "torus", "cube"];
    let shapeIndex = 0;
    let heroWire = true;
    const hero3d = create3DViewport(heroCanvas, heroShapes[0], 0.72);

    $("#toggleHeroWire").addEventListener("click", (e) => {
      heroWire = !heroWire;
      hero3d.setWireframe(heroWire);
      e.target.textContent = heroWire ? "Wireframe" : "Sólido";
    });

    $("#portraitArena").addEventListener("dblclick", () => {
      shapeIndex = (shapeIndex + 1) % heroShapes.length;
      hero3d.setShape(heroShapes[shapeIndex]);
      showToast(`Halo 3D: ${heroShapes[shapeIndex]}`);
    });

    $$("#threeDFilters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#threeDFilters .filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        render3D(btn.dataset.filter);
      });
    });

    document.addEventListener("click", (e) => {
      const copyBtn = e.target.closest(".js-copy");
      if (copyBtn) {
        copyText(copyBtn.dataset.copy, copyBtn.dataset.label || "Dato");
      }
    });

    const menuToggle = $("#menuToggle");
    const navLinks = $("#navLinks");
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    $$(".nav-link").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    $$(".reveal").forEach((el) => observer.observe(el));

    const sections = $$("main section[id]");
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY + 130;
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        const navItem = document.querySelector(`.nav-link[href="#${id}"]`);
        if (navItem) {
          navItem.classList.toggle("active", scrollY >= top && scrollY < top + height);
        }
      });
    });
  }

  initProfile();
  initBackgroundFX();
  renderApps();
  renderGames();
  render3D("todos");
  renderSkills();
  renderContactChannels();
  initTypewriter();
  initHoverEffects();
  initSkillBarsAnimation();
  initEvents();
})();
