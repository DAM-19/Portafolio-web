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

    const stackTools = [
      {
        name: "GitHub",
        cat: "Dev",
        color: "#f8fafc",
        svg: `<svg fill="#ffffff" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`
      },
      {
        name: "Kotlin",
        cat: "Apps",
        color: "#c026d3",
        svg: `<svg viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="kotlinBrandGrad" x1="500.003" x2="-.097" y1="579.106" y2="1079.206" gradientTransform="translate(15.534 -96.774) scale(.1939)" gradientUnits="userSpaceOnUse"><stop offset=".003" stop-color="#e44857"/><stop offset=".469" stop-color="#c711e1"/><stop offset="1" stop-color="#7f52ff"/></linearGradient></defs><path fill="url(#kotlinBrandGrad)" d="M112.484 112.484H15.516V15.516h96.968L64 64Zm0 0"/></svg>`
      },
      {
        name: "HTML / CSS / JS",
        cat: "Web",
        color: "#f59e0b",
        isTrio: true,
        svg: `<span class="logo-trio" aria-hidden="true"><svg viewBox="0 0 128 128"><path fill="#E44D26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z"/><path fill="#F16529" d="M64 116.8l36.378-10.086 8.559-95.878H64z"/><path fill="#EBEBEB" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z"/><path fill="#fff" d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z"/></svg><svg viewBox="0 0 128 128"><path fill="#1572B6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543-45.119-12.526z"/><path fill="#33A9DC" d="M64.001 117.062l36.559-10.136 8.601-96.354h-45.16v106.49z"/><path fill="#fff" d="M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711-3.4 38.114h-30.95V51.429z"/><path fill="#EBEBEB" d="M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018v-14.39z"/><path fill="#fff" d="M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881H81.127z"/><path fill="#EBEBEB" d="M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711h34.646zm-.047 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711h16.447z"/></svg><svg viewBox="0 0 128 128"><rect x="4" y="4" width="120" height="120" rx="14" fill="#F0DB4F"/><path fill="#323330" d="M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.83-5.176.165-.478 1.261-3.666.38-8.581zM69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.468.001-32.237z"/></svg></span>`
      },
      {
        name: "Unity WebGL",
        cat: "Juegos",
        color: "#cbd5e1",
        svg: `<svg fill="#ffffff" viewBox="0 0 24 24" aria-hidden="true"><path d="m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"/></svg>`
      },
      {
        name: "Construct",
        cat: "2D Engine",
        color: "#29E2A8",
        svg: `<svg fill="#29E2A8" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.392 0c-6.752 0-12 5.498-12 12 0 6.574 5.313 12 12 12 4.283 0 8.087-2.254 10.217-5.704a.571.571 0 0 0-.2-.795l-5.55-3.204a.572.572 0 0 0-.76.177 4.453 4.453 0 0 1-3.707 1.983c-2.458 0-4.458-2-4.458-4.457 0-2.458 2-4.457 4.458-4.457 1.491 0 2.877.741 3.707 1.983a.571.571 0 0 0 .76.177l5.55-3.204a.571.571 0 0 0 .2-.795A11.998 11.998 0 0 0 12.392 0zm0 3.527c3.048 0 5.72 1.61 7.213 4.026l-2.99 1.726c-.037.021-.085.013-.108-.026a4.942 4.942 0 0 0-4.115-2.2A4.953 4.953 0 0 0 7.445 12c0 .9.241 1.745.663 2.473l-2.342 1.353a.327.327 0 0 0-.112.458 7.977 7.977 0 0 0 6.738 3.7 7.978 7.978 0 0 0 6.789-3.781l2.983 1.722a.08.08 0 0 1 .028.113 11.447 11.447 0 0 1-9.8 5.472C6.045 23.51.882 18.346.882 12c0-2.095.562-4.06 1.544-5.754l2.35 1.356c.15.088.345.04.439-.11a8.467 8.467 0 0 1 7.177-3.966zM22.965 8.95a.666.666 0 0 0-.336.088l-4.149 2.395a.654.654 0 0 0 0 1.131l4.149 2.396c.434.25.98-.064.98-.566v-4.79a.655.655 0 0 0-.644-.654zm-.663 1.785v2.528L20.112 12z"/></svg>`
      },
      {
        name: "Unreal",
        cat: "3D / Juegos",
        color: "#60a5fa",
        svg: `<svg fill="#f8fafc" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0a12 12 0 1012 12A12 12 0 0012 0zm0 23.52A11.52 11.52 0 1123.52 12 11.52 11.52 0 0112 23.52zm7.13-9.791c-.206.997-1.126 3.557-4.06 4.942l-1.179-1.325-1.988 2a7.338 7.338 0 01-5.804-2.978 2.859 2.859 0 00.65.123c.326.006.678-.114.678-.66v-5.394a.89.89 0 00-1.116-.89c-.92.212-1.656 2.509-1.656 2.509a7.304 7.304 0 012.528-5.597 7.408 7.408 0 013.73-1.721c-1.006.573-1.57 1.507-1.57 2.29 0 1.262.76 1.109.984.923v7.28a1.157 1.157 0 00.148.256 1.075 1.075 0 00.88.445c.76 0 1.747-.868 1.747-.868V9.172c0-.6-.452-1.324-.905-1.572 0 0 .838-.149 1.484.346a5.537 5.537 0 01.387-.425c1.508-1.48 2.929-1.902 4.112-2.112 0 0-2.151 1.69-2.151 3.96 0 1.687.043 5.801.043 5.801.799.771 1.986-.342 3.059-1.441Z"/></svg>`
      },
      {
        name: "Blender",
        cat: "3D / Motion",
        color: "#e87500",
        svg: `<svg viewBox="0 0 128 128" aria-hidden="true"><circle cx="83.6" cy="70.5" r="22" fill="#ffffff"/><path d="M66.332 70.032c.24-4.242 2.327-7.987 5.485-10.634 3.094-2.602 7.248-4.193 11.809-4.193 4.537 0 8.69 1.59 11.78 4.193 3.163 2.647 5.237 6.392 5.485 10.634.24 4.35-1.523 8.41-4.605 11.417-3.158 3.05-7.627 4.977-12.66 4.977-5.037 0-9.526-1.915-12.664-4.977-3.094-3.006-4.853-7.044-4.606-11.397zm0 0" fill="#235785"/><path d="M39.245 79.002c.028 1.66.564 4.89 1.36 7.404 1.682 5.336 4.537 10.273 8.49 14.599 4.062 4.465 9.074 8.055 14.85 10.61 6.073 2.67 12.665 4.037 19.505 4.037 6.84-.009 13.432-1.4 19.504-4.102 5.776-2.582 10.79-6.168 14.85-10.657 3.974-4.374 6.82-9.307 8.491-14.647a37 37 0 001.595-8.163c.208-2.69.12-5.405-.263-8.12a37.535 37.535 0 00-5.417-14.714c-2.574-4.15-5.916-7.76-9.89-10.813l.012-.004-39.955-30.506c-.036-.028-.068-.056-.104-.08-2.619-2.002-7.044-1.994-9.91.008-2.914 2.031-3.25 5.385-.656 7.496l-.012.008 16.682 13.484-50.789.051h-.068c-4.197.004-8.239 2.739-9.03 6.213-.82 3.521 2.035 6.46 6.412 6.46l-.008.016 25.736-.048L4.58 82.524c-.056.044-.12.088-.176.132C.069 85.95-1.33 91.446 1.4 94.9c2.778 3.522 8.666 3.546 13.047.02L39.505 74.51s-.368 2.758-.336 4.397zm64.56 9.219c-5.168 5.228-12.416 8.21-20.227 8.21-7.831.012-15.079-2.918-20.248-8.142-2.526-2.559-4.377-5.473-5.528-8.591a22.202 22.202 0 01-1.271-9.602 22.446 22.446 0 012.778-9.039c1.507-2.714 3.59-5.18 6.14-7.267 5.033-4.058 11.42-6.28 18.1-6.28 6.709-.008 13.097 2.174 18.13 6.236 2.55 2.075 4.625 4.529 6.14 7.243a22.302 22.302 0 012.774 9.043 22.313 22.313 0 01-1.271 9.598c-1.147 3.142-3.002 6.056-5.533 8.615zm0 0" fill="#e87500"/></svg>`
      },
      {
        name: "Maya",
        cat: "3D Pipeline",
        color: "#079EA0",
        svg: `<svg viewBox="0 0 128 128" aria-hidden="true"><defs><linearGradient id="maya-original-a" gradientUnits="userSpaceOnUse" x1="100.777" y1="85.094" x2="86.576" y2="91.058"><stop offset=".09" stop-color="#1A5964"/><stop offset=".3" stop-color="#137078"/><stop offset=".5" stop-color="#0E8085"/><stop offset=".66" stop-color="#0C858A"/><stop offset="1" stop-color="#0A8B8F"/></linearGradient><linearGradient id="maya-original-b" gradientUnits="userSpaceOnUse" x1="99.581" y1="56.123" x2="130.166" y2="75.523"><stop offset="0" stop-color="#079EA0"/><stop offset=".43" stop-color="#14878E"/><stop offset="1" stop-color="#256A77"/></linearGradient><linearGradient id="maya-original-c" gradientUnits="userSpaceOnUse" x1="112" y1="16.835" x2="112" y2="120.497"><stop offset="0" stop-color="#B4B4B4"/><stop offset=".8" stop-color="#03ABAB"/><stop offset="1" stop-color="#137980"/></linearGradient><linearGradient id="maya-original-d" gradientUnits="userSpaceOnUse" x1="59.349" y1="57.417" x2="135.485" y2="42.575"><stop offset="0" stop-color="#0F5D64"/><stop offset=".1" stop-color="#097A7E"/><stop offset=".23" stop-color="#049395"/><stop offset=".34" stop-color="#01A3A3"/><stop offset=".43" stop-color="#00A8A8"/><stop offset="1" stop-color="#4EBCC1"/></linearGradient><linearGradient id="maya-original-e" gradientUnits="userSpaceOnUse" x1="-10.003" y1="72.033" x2="26.772" y2="50.748"><stop offset="0" stop-color="#00A9A9"/><stop offset=".65" stop-color="#049496"/><stop offset="1" stop-color="#088286"/></linearGradient><linearGradient id="maya-original-f" gradientUnits="userSpaceOnUse" x1="2.06" y1="91.643" x2="32.014" y2="89.985"><stop offset="0" stop-color="#20626E"/><stop offset="1" stop-color="#069D9F"/></linearGradient><linearGradient id="maya-original-g" gradientUnits="userSpaceOnUse" x1="41.036" y1="5.266" x2="36.336" y2="101.578"><stop offset="0" stop-color="#99CBD2"/><stop offset=".9" stop-color="#498F93"/><stop offset="1" stop-color="#2E7B7D"/></linearGradient></defs><path fill="url(#maya-original-a)" d="M98 121h3V49l-6 9v56l3 7z"/><path fill="url(#maya-original-b)" d="M98 121V51l23-44h5v54l-22 60h-6"/><path fill="url(#maya-original-c)" d="M126 121H98c2.9-5.7 14.1-29.2 19-48 8.5-33.1 9-58 9-58v106z"/><path fill="url(#maya-original-d)" d="M126 7H89L63 69l11 30h1c.4 0 1-.3 2-2 4.1-7.6 49-90 49-90z"/><path fill="url(#maya-original-e)" d="M2 121.7l3-.7 27-49V56L5 9 2 7.4v114.3z"/><path fill="url(#maya-original-f)" d="M32 59.1c-2.3 6.9-7.9 23.6-13.6 34.3C8.2 113 2 121.7 2 121.7s23.7 2 30-5.7V60v-.9z"/><path fill="url(#maya-original-g)" d="M52 97c1 1.8 1.6 2 2 2h21c.2-.2.4-.4.4-.7-.1-.4-.2-.9-.4-1.3L38 4 2 7.4S47.7 89.2 52 97z"/></svg>`
      },
      {
        name: "Texturizado",
        cat: "PBR / Shaders",
        color: "#f472b6",
        svg: `<svg viewBox="0 0 128 128" aria-hidden="true"><defs><radialGradient id="pbrBallGrad" cx="35%" cy="30%" r="68%"><stop offset="0%" stop-color="#fdf4ff"/><stop offset="28%" stop-color="#ec4899"/><stop offset="68%" stop-color="#6366f1"/><stop offset="100%" stop-color="#0f172a"/></radialGradient><clipPath id="pbrClip"><circle cx="64" cy="64" r="54"/></clipPath></defs><circle cx="64" cy="64" r="54" fill="url(#pbrBallGrad)"/><g clip-path="url(#pbrClip)" opacity="0.32" fill="none" stroke="#ffffff" stroke-width="2.5"><ellipse cx="64" cy="64" rx="54" ry="22"/><ellipse cx="64" cy="64" rx="22" ry="54"/><line x1="10" y1="64" x2="118" y2="64"/></g><ellipse cx="44" cy="39" rx="15" ry="9" transform="rotate(-25 44 39)" fill="#ffffff" opacity="0.48"/></svg>`
      },
      {
        name: "Illustrator",
        cat: "Vectores / Brand",
        color: "#FF9A00",
        svg: `<svg viewBox="0 0 128 128" aria-hidden="true"><rect x="6" y="6" width="116" height="116" rx="20" fill="#FF9A00"/><path fill="#330000" d="M105.33 1.6H22.67A22.64 22.64 0 0 0 0 24.27v79.46a22.64 22.64 0 0 0 22.67 22.67h82.66A22.64 22.64 0 0 0 128 103.73V24.27A22.64 22.64 0 0 0 105.33 1.6Zm-27.09 88H67.09a.82.82 0 0 1-.85-.59l-4.37-12.74H42L38 88.8a.93.93 0 0 1-1 .75H27c-.58 0-.74-.32-.58-1l17.1-49.4c.16-.54.32-1.12.53-1.76a18.14 18.14 0 0 0 .32-3.47.54.54 0 0 1 .43-.59h13.81c.43 0 .64.16.7.43l19.46 54.93c.16.59 0 .86-.53.86Zm18.4-.6c0 .59-.21.85-.69.85H85.49a.75.75 0 0 1-.8-.85V47.89c0-.53.22-.74.7-.74H96c.48 0 .69.26.69.74Zm-1.12-48.2a6.3 6.3 0 0 1-4.85 1.87 6.61 6.61 0 0 1-4.75-1.87 6.87 6.87 0 0 1-1.81-4.91A6.23 6.23 0 0 1 86 31.15a6.8 6.8 0 0 1 4.74-1.87 6.4 6.4 0 0 1 4.86 1.87 6.75 6.75 0 0 1 1.76 4.74 6.76 6.76 0 0 1-1.84 4.91ZM58.67 65.44H45.12c.8-2.24 1.6-4.75 2.35-7.47s1.65-5.33 2.45-7.89a64.65 64.65 0 0 0 1.81-6.88h.11c.37 1.28.75 2.67 1.17 4.16s.91 3.09 1.44 4.75 1 3.25 1.55 4.9 1 3.15 1.44 4.59.91 2.72 1.23 3.84Z"/></svg>`
      },
      {
        name: "Photoshop",
        cat: "Imagen / Mockups",
        color: "#31A8FF",
        svg: `<svg viewBox="0 0 128 128" aria-hidden="true"><rect x="6" y="6" width="116" height="116" rx="20" fill="#31A8FF"/><path fill="#001e36" d="M22.666 1.6C10.133 1.6 0 11.734 0 24.268v79.464C0 116.266 10.133 126.4 22.666 126.4h82.668c12.533 0 22.666-10.134 22.666-22.668V24.268C128 11.734 117.867 1.6 105.334 1.6H22.666zm23.201 31.734c4.373 0 8 .532 10.986 1.652A19.05 19.05 0 0 1 64 39.361a16.976 16.976 0 0 1 3.894 6.079c.8 2.24 1.225 4.533 1.225 6.933 0 4.587-1.066 8.373-3.2 11.36-2.132 2.986-5.118 5.227-8.585 6.507-3.627 1.334-7.627 1.813-12 1.813-1.28 0-2.135 0-2.668-.053-.533-.053-1.28-.053-2.293-.053v17.12c.053.373-.213.694-.586.747H29.44c-.426 0-.638-.215-.638-.695V34.24c0-.373.16-.588.533-.588.907 0 1.76 0 2.986-.052 1.28-.054 2.613-.052 4.053-.106 1.44-.053 2.987-.054 4.64-.107 1.654-.054 3.254-.053 4.854-.053zm1.19 10.504a18.68 18.68 0 0 0-.817.002c-1.386 0-2.613.001-3.627.055-1.066-.054-1.812-.001-2.185.052v17.92c.746.054 1.438.106 2.078.106h2.828c2.08 0 4.16-.32 6.133-.96 1.707-.48 3.2-1.494 4.373-2.827 1.12-1.334 1.654-3.146 1.654-5.493a8.776 8.776 0 0 0-1.226-4.746c-.907-1.386-2.188-2.454-3.735-3.04-1.727-.7-3.576-1.033-5.476-1.07zm44.73 2.723c2.187 0 4.427.158 6.613.478 1.6.213 3.146.642 4.586 1.229.214.053.427.265.533.478.054.213.108.427.108.64v8.694a.655.655 0 0 1-.266.533c-.48.107-.747.107-.96 0-1.6-.853-3.308-1.439-5.122-1.812-1.973-.427-3.946-.695-5.972-.695-1.067-.054-2.188.108-3.201.374-.694.16-1.28.534-1.653 1.067-.266.427-.426.96-.426 1.44s.214.96.534 1.386c.48.587 1.119 1.068 1.812 1.442a48.8 48.8 0 0 0 3.787 1.757c2.88.96 5.653 2.295 8.213 3.895 1.76 1.12 3.2 2.614 4.213 4.427a11.509 11.509 0 0 1 1.228 5.493 12.412 12.412 0 0 1-2.082 7.093 13.362 13.362 0 0 1-5.972 4.746c-2.614 1.12-5.814 1.707-9.654 1.707-2.454 0-4.852-.213-7.252-.693a21.51 21.51 0 0 1-5.44-1.707c-.373-.213-.641-.587-.588-1.014V78.24c0-.16.053-.374.213-.48.16-.107.32-.052.48.054a22.83 22.83 0 0 0 6.614 2.614c2.027.533 4.161.799 6.295.799 2.026 0 3.466-.267 4.426-.747.853-.373 1.439-1.28 1.439-2.24 0-.746-.426-1.441-1.28-2.135-.853-.693-2.613-1.492-5.226-2.505a32.638 32.638 0 0 1-7.574-3.84 13.81 13.81 0 0 1-4.053-4.533 11.44 11.44 0 0 1-1.226-5.44c0-2.293.639-4.48 1.812-6.453 1.333-2.133 3.308-3.84 5.602-4.906 2.506-1.28 5.652-1.867 9.44-1.867z"/></svg>`
      },
      {
        name: "After Effects",
        cat: "Motion / VFX",
        color: "#9999FF",
        svg: `<svg viewBox="0 0 128 128" aria-hidden="true"><defs><clipPath id="aeRound"><rect x="0" y="0" width="128" height="128" rx="22"/></clipPath></defs><g clip-path="url(#aeRound)"><rect x="6" y="6" width="116" height="116" fill="#9999FF"/><path fill="#1F0740" d="M87 52.4c-7.5.9-7.5 9.2-7.5 9.2h14.9c.1 0 .8-9.2-7.4-9.2zM38.2 63.1H51l-6.4-24.4z"/><path fill="#1F0740" d="M0 0v128h128V0H0zm57.5 88.6L53 72.5H36.2l-4.4 16.1h-9.4l16-54.9v-3.8h12.2l17.3 58.7H57.5zm46-19.6h-24c1.9 19.2 21.2 10 21.2 10v8s-1.3 2.6-14.8 2.6-16.3-18.3-16.3-18.3v-4.7s1.3-22 17.3-22 16.5 14.6 16.5 14.6V69z"/></g></svg>`
      }
    ];

    $("#heroStatsGrid").innerHTML = `
      <div class="dock-overview-top">
        <div class="dock-total-badge">
          <span class="dock-total-num">${esc(p.consolidatedProjects || "25+")}</span>
          <div class="dock-total-copy">
            <strong>Proyectos consolidados</strong>
            <span>${esc(p.consolidatedLabel || "Apps, Juegos & Piezas 3D")}</span>
          </div>
        </div>

        <div class="colombia-pill" title="Hecho en Colombia">
          <svg class="colombia-flag-svg" viewBox="0 0 36 24" aria-hidden="true">
            <rect width="36" height="12" y="0" fill="#FCD116" />
            <rect width="36" height="6" y="12" fill="#003893" />
            <rect width="36" height="6" y="18" fill="#CE1126" />
          </svg>
          <div class="colombia-copy">
            <strong>Colombia</strong>
            <span>Remoto · Global</span>
          </div>
        </div>
      </div>

      <div class="tool-logos-block">
        <div class="tool-logos-head">
          <span>HERRAMIENTAS &amp; MOTORES USADOS</span>
          <span class="tag-pill">${stackTools.length} programas</span>
        </div>
        <div class="tool-logos-grid">
          ${stackTools
            .map(
              (tool) => `
            <div class="tool-logo-tile" style="--tool-color: ${tool.color}" title="${esc(tool.name)} · ${esc(tool.cat)}">
              <span class="tool-logo-icon${tool.isTrio ? " is-trio" : ""}">${tool.svg}</span>
              <span class="tool-logo-meta">
                <span class="tool-logo-name">${esc(tool.name)}</span>
                <span class="tool-logo-cat">${esc(tool.cat)}</span>
              </span>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;

    const strengthsWrap = $("#heroKeySkills");
    if (strengthsWrap) {
      const list = p.heroStrengths || [];
      strengthsWrap.innerHTML = list
        .map(
          (item, i) => `
          <div class="key-skill-item">
            <span class="key-skill-idx">0${i + 1}</span>
            <div class="key-skill-copy">
              <strong>${esc(item.title)}</strong>
              <span>${esc(item.desc)}</span>
            </div>
          </div>`
        )
        .join("");
    }
  }

  // Tema reactivo al scroll (experimento)
  const themeState = {
    enabled: true,
    accentRgb: "34, 211, 238",
    accent2Rgb: "129, 140, 248"
  };

  const SECTION_THEMES = {
    inicio: {
      accentRgb: "34, 211, 238",
      accent2Rgb: "129, 140, 248",
      bgBase: "#040812",
      bgGlass: "rgba(11, 20, 38, 0.72)"
    },
    apps: {
      accentRgb: "45, 212, 191",
      accent2Rgb: "16, 185, 129",
      bgBase: "#030b10",
      bgGlass: "rgba(8, 26, 34, 0.74)"
    },
    juegos: {
      accentRgb: "129, 140, 248",
      accent2Rgb: "168, 85, 247",
      bgBase: "#070614",
      bgGlass: "rgba(18, 16, 44, 0.74)"
    },
    "tres-d": {
      accentRgb: "245, 158, 11",
      accent2Rgb: "251, 113, 133",
      bgBase: "#0d0805",
      bgGlass: "rgba(32, 20, 14, 0.74)"
    },
    animaciones: {
      accentRgb: "244, 114, 182",
      accent2Rgb: "139, 92, 246",
      bgBase: "#0b0512",
      bgGlass: "rgba(28, 13, 38, 0.74)"
    },
    branding: {
      accentRgb: "16, 185, 129",
      accent2Rgb: "250, 204, 21",
      bgBase: "#030e0a",
      bgGlass: "rgba(8, 30, 22, 0.76)"
    },
    skills: {
      accentRgb: "56, 189, 248",
      accent2Rgb: "99, 102, 241",
      bgBase: "#040914",
      bgGlass: "rgba(11, 22, 42, 0.72)"
    },
    "sobre-mi": {
      accentRgb: "34, 211, 238",
      accent2Rgb: "59, 130, 246",
      bgBase: "#040812",
      bgGlass: "rgba(11, 20, 38, 0.72)"
    },
    contacto: {
      accentRgb: "34, 211, 238",
      accent2Rgb: "129, 140, 248",
      bgBase: "#040812",
      bgGlass: "rgba(11, 20, 38, 0.72)"
    }
  };

  function applySectionTheme(sectionId) {
    if (!themeState.enabled) return;
    const t = SECTION_THEMES[sectionId] || SECTION_THEMES.inicio;
    themeState.accentRgb = t.accentRgb;
    themeState.accent2Rgb = t.accent2Rgb;
    const root = document.documentElement.style;
    root.setProperty("--accent-rgb", t.accentRgb);
    root.setProperty("--accent2-rgb", t.accent2Rgb);
    root.setProperty("--bg-base", t.bgBase);
    root.setProperty("--bg-glass", t.bgGlass);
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
              ctx.strokeStyle = `rgba(${themeState.accentRgb}, ${alpha})`;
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
              ctx.strokeStyle = `rgba(${themeState.accent2Rgb}, ${alpha})`;
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(n.x, n.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
            }
          }

          ctx.fillStyle = `rgba(${themeState.accentRgb}, 0.82)`;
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
          ctx.strokeStyle = `rgba(${themeState.accentRgb}, ${0.12 + (r / rows) * 0.34})`;
          ctx.beginPath();
          for (let c = 0; c < cols; c++) {
            const p = pts[r][c];
            if (c === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          ctx.stroke();
        }
        for (let c = 0; c < cols; c++) {
          ctx.strokeStyle = `rgba(${themeState.accent2Rgb}, 0.18)`;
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
          ctx.fillStyle =
            idx % 2 === 0
              ? `rgba(${themeState.accentRgb}, 0.44)`
              : `rgba(${themeState.accent2Rgb}, 0.4)`;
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

  const loopVideoObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const vid = entry.target;
              if (entry.isIntersecting) {
                vid.play().catch(() => {});
              } else {
                vid.pause();
              }
            });
          },
          { rootMargin: "240px 0px" }
        )
      : null;

  function observeLoopVideo(vid) {
    if (loopVideoObserver) {
      loopVideoObserver.observe(vid);
    } else {
      vid.play().catch(() => {});
    }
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
            loop
            muted
            playsinline
            preload="metadata"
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

    // Detectar videos verticales y asegurar reproducción en bucle + fallback si falta archivo
    $$("#threeDGrid video").forEach((vid) => {
      vid.addEventListener("loadedmetadata", () => {
        if (vid.videoHeight > vid.videoWidth) {
          vid.parentElement.classList.add("is-vertical-box");
        }
      });
      vid.addEventListener("error", () => {
        vid.hidden = true;
        const fb = vid.nextElementSibling;
        if (fb) fb.hidden = false;
      });
      observeLoopVideo(vid);
    });
  }

  function renderAnimationsReel() {
    const grid = $("#animationsReelGrid");
    if (!grid) return;
    const list = data.animations || [];

    grid.innerHTML = list
      .map(
        (anim, idx) => `
      <article class="reel-item reveal" data-anim-idx="${idx}">
        <div class="reel-video-wrap">
          <div class="reel-top-badge">
            <span class="status-pill status-live">${esc(anim.tag)}</span>
            <span class="reel-loop-pill js-ratio-pill">LOOP ∞</span>
          </div>
          <video
            class="reel-video"
            src="${esc(encodeURI(anim.video))}"
            loop
            muted
            playsinline
            preload="metadata"
          ></video>
          <div class="reel-overlay-caption">
            <h3>${esc(anim.title)}</h3>
            <p>${esc(anim.caption)}</p>
          </div>
        </div>
      </article>`
      )
      .join("");

    let horizontalCount = 0;
    $$("#animationsReelGrid video").forEach((vid) => {
      const assignSlot = () => {
        const card = vid.closest(".reel-item");
        if (!card || card.dataset.slotted === "1") return;
        card.dataset.slotted = "1";

        const pill = card.querySelector(".js-ratio-pill");
        const isVertical = vid.videoHeight > vid.videoWidth;

        if (isVertical) {
          card.classList.add("collage-vertical");
          if (pill) pill.textContent = "9:16 · LOOP ∞";
        } else {
          horizontalCount += 1;
          card.classList.add(`collage-h${horizontalCount}`);
          if (pill) pill.textContent = "16:9 · LOOP ∞";
        }
      };

      if (vid.readyState >= 1 && vid.videoWidth > 0) {
        assignSlot();
      } else {
        vid.addEventListener("loadedmetadata", assignSlot);
      }

      observeLoopVideo(vid);
    });
  }

  function renderBranding() {
    const wrap = $("#brandingShowcase");
    if (!wrap || !data.branding) return;
    const b = data.branding;

    wrap.innerHTML = `
      <div class="glass-card branding-card">
        <div class="branding-artwork-col">
          <div class="branding-artwork-frame">
            <img
              src="${esc(b.image)}"
              alt="${esc(b.imageAlt || b.title)}"
              class="branding-artwork-img"
              loading="lazy"
            />
            <div class="branding-art-badges">
              <span class="status-pill status-live">Ilustración Vectorial</span>
              <span class="reel-loop-pill">Andreas Preis Study</span>
            </div>
          </div>
        </div>

        <div class="branding-info-col">
          <span class="section-eyebrow">${esc(b.eyebrow)}</span>
          <h3 class="branding-title">${esc(b.title)}</h3>
          <p class="branding-subtitle">${esc(b.subtitle)}</p>
          <p class="branding-summary">${esc(b.summary)}</p>

          <div class="branding-highlights">
            ${(b.highlights || [])
              .map(
                (hl) => `
              <div class="branding-hl-card">
                <strong>${esc(hl.label)}</strong>
                <span>${esc(hl.desc)}</span>
              </div>`
              )
              .join("")}
          </div>

          <div class="stack-row">
            ${(b.stack || []).map((t) => `<span class="stack-chip">${esc(t)}</span>`).join("")}
          </div>

          <div class="branding-actions">
            <a class="btn btn-primary" href="${esc(b.pdfUrl)}" target="_blank" rel="noopener noreferrer">
              Ver PDF completo en Drive ↗
            </a>
          </div>
        </div>
      </div>
    `;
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
    let lastActiveSection = "inicio";

    function updateScrollState() {
      const scrollY = window.scrollY + 180;
      let currentId = "inicio";
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        const active = scrollY >= top && scrollY < top + height;
        const navItem = document.querySelector(`.nav-link[href="#${id}"]`);
        if (navItem) {
          navItem.classList.toggle("active", active);
        }
        if (active) currentId = id;
      });

      if (currentId !== lastActiveSection) {
        lastActiveSection = currentId;
        applySectionTheme(currentId);
      }
    }

    window.addEventListener("scroll", updateScrollState);

    const themeBtn = $("#scrollThemeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        themeState.enabled = !themeState.enabled;
        themeBtn.textContent = themeState.enabled ? "Color: ON" : "Color: OFF";
        if (!themeState.enabled) {
          const def = SECTION_THEMES.inicio;
          themeState.accentRgb = def.accentRgb;
          themeState.accent2Rgb = def.accent2Rgb;
          const root = document.documentElement.style;
          root.setProperty("--accent-rgb", def.accentRgb);
          root.setProperty("--accent2-rgb", def.accent2Rgb);
          root.setProperty("--bg-base", def.bgBase);
          root.setProperty("--bg-glass", def.bgGlass);
          showToast("Experimento de color al scroll desactivado");
        } else {
          applySectionTheme(lastActiveSection);
          showToast("Experimento de color al scroll activado");
        }
      });
    }
  }

  initProfile();
  initBackgroundFX();
  renderApps();
  renderGames();
  render3D("todos");
  renderAnimationsReel();
  renderBranding();
  renderSkills();
  renderContactChannels();
  initTypewriter();
  initHoverEffects();
  initSkillBarsAnimation();
  initEvents();
})();
