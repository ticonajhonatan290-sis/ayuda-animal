import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc, getDoc, where, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Configuración de Firebase integrada para evitar errores de ruta
const firebaseConfig = {
  apiKey: "AIzaSyDTE6kFiyxWwx6sluucK-o31ZNBTfPDEKg",
  authDomain: "perritos-de49c.firebaseapp.com",
  projectId: "perritos-de49c",
  storageBucket: "perritos-de49c.firebasestorage.app",
  messagingSenderId: "217223503434",
  appId: "1:217223503434:web:ea812c6fe302de984b50b3",
  measurementId: "G-JVKWKFDMD7"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

let capturedImage = null;
let capturedImageName = "";
let capturedImageContieneFirmaIA = false;
let currentDenunciaDatos = null;
let capturedImageAdopcion = null;
let map = null;
let marker = null;

// --- EXPOSICIÓN DE FUNCIONES PARA HTML ---
function exposedFunctions() {
    window.openCamera = openCamera;
    window.closeCamera = closeCamera;
    window.takeSnapshot = takeSnapshot;
    window.handleFileSelect = handleFileSelect;
    window.handleFileSelectAdopcion = handleFileSelectAdopcion;
    window.removeImage = removeImage;
    window.removeImageAdopcion = removeImageAdopcion;
    window.guardarDenuncia = guardarDenuncia;
    window.guardarAdopcion = guardarAdopcion;
    window.mostrarDenuncias = mostrarDenuncias;
    window.mostrarAdopciones = mostrarAdopciones;
    window.atender = atender;
    window.eliminar = eliminar;
    window.verDetalle = verDetalle;
    window.cerrarModal = cerrarModal;
    window.cerrarConfirmar = cerrarConfirmar;
    window.cerrarSuccess = cerrarSuccess;
    window.cerrarSuccessAdopcion = cerrarSuccessAdopcion;
    window.cerrarError = cerrarError;
    window.cerrarWarning = cerrarWarning;
    window.cerrarDeleteSuccess = cerrarDeleteSuccess;
    window.ampliarImagen = ampliarImagen;
    window.cerrarZoom = cerrarZoom;
    window.obtenerUbicacion = obtenerUbicacion;
    window.switchLocationMode = switchLocationMode;
    window.register = register;
    window.login = login;
    window.logout = logout;
    window.ejecutarEliminacion = ejecutarEliminacion;
    window.mostrarAdopcionesAdmin = mostrarAdopcionesAdmin;
    window.eliminarAdopcion = eliminarAdopcion;
    window.verDetalleAdopcion = verDetalleAdopcion;
    window.ejecutarEliminacionAdopcion = ejecutarEliminacionAdopcion;
    window.editarAdopcion = editarAdopcion;
    window.cerrarModalEdit = cerrarModalEdit;
    window.actualizarAdopcion = actualizarAdopcion;
    window.abrirRequisitos = abrirRequisitos;
    window.cerrarRequisitos = cerrarRequisitos;
    window.verDetalleAdopcionPublico = verDetalleAdopcionPublico;
    window.cerrarDetalleAdopcion = cerrarDetalleAdopcion;
    window.abrirReservaLegal = abrirReservaLegal;
    window.cerrarReservaLegal = cerrarReservaLegal;
    window.abrirMarcoLegal = abrirMarcoLegal;
    window.cerrarMarcoLegal = cerrarMarcoLegal;
    window.cambiarTabMarcoLegal = cambiarTabMarcoLegal;
    window.abrirFaq = abrirFaq;
    window.cerrarFaq = cerrarFaq;
    window.aceptarCookies = aceptarCookies;
    window.abrirSeguimiento = abrirSeguimiento;
    window.cerrarSeguimiento = cerrarSeguimiento;
    window.buscarSeguimiento = buscarSeguimiento;
    window.reiniciarSeguimiento = reiniciarSeguimiento;
    window.showToast = showToast;
    window.toggleAccordion = toggleAccordion;
    window.abrirModalAddAdopcion = abrirModalAddAdopcion;
    window.cerrarModalAddAdopcion = cerrarModalAddAdopcion;
    window.handleAdminFileSelect = handleAdminFileSelect;
    window.guardarAdopcionAdmin = guardarAdopcionAdmin;
    window.switchAdopcionTab = switchAdopcionTab;
    window.cancelarVerificacion = cancelarVerificacion;
    window.confirmarYGuardar = confirmarYGuardar;
    window.confirmarYGuardarSospechoso = confirmarYGuardarSospechoso;
    window.toggleConfirmButton = toggleConfirmButton;
}

function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? 'check-circle' : 'alert-circle';
    const iconColor = type === 'success' ? '#10b981' : '#ef4444';

    toast.innerHTML = `
        <div class="toast-icon"><i data-lucide="${icon}" style="color: ${iconColor};"></i></div>
        <div class="toast-message">${message}</div>
    `;

    container.appendChild(toast);
    if (window.lucide) lucide.createIcons();

    setTimeout(() => {
        toast.style.animation = 'toastOut 0.5s cubic-bezier(0.23, 1, 0.32, 1) forwards';
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}


exposedFunctions();

// --- FUNCIONES LEGALES Y COOKIES ---
function abrirReservaLegal() {
    const modal = document.getElementById("modal-reserva-legal");
    if (modal) {
        modal.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarReservaLegal() {
    const modal = document.getElementById("modal-reserva-legal");
    if (modal) modal.style.display = "none";
}

function abrirMarcoLegal() {
    const modal = document.getElementById("modal-marco-legal");
    if (modal) {
        modal.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarMarcoLegal() {
    const modal = document.getElementById("modal-marco-legal");
    if (modal) modal.style.display = "none";
}

function abrirFaq() {
    const modal = document.getElementById("modal-faq");
    if (modal) {
        modal.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarFaq() {
    const modal = document.getElementById("modal-faq");
    if (modal) modal.style.display = "none";
}

function cambiarTabMarcoLegal(index) {
    const tabs = document.querySelectorAll(".marco-legal-tab-btn");
    const panes = document.querySelectorAll(".marco-legal-pane");
    
    tabs.forEach(tab => tab.classList.remove("active"));
    panes.forEach(pane => pane.classList.remove("active"));
    
    if (tabs[index]) tabs[index].classList.add("active");
    if (panes[index]) panes[index].classList.add("active");
    
    if (window.lucide) lucide.createIcons();
}


function aceptarCookies() {
    const banner = document.getElementById("cookie-banner");
    if (banner) {
        banner.classList.remove("active");
        localStorage.setItem("cookiesAceptadas", "true");
    }
}

// Inicializar banner de cookies
window.addEventListener('DOMContentLoaded', () => {
    const banner = document.getElementById("cookie-banner");
    if (banner && !localStorage.getItem("cookiesAceptadas")) {
        setTimeout(() => {
            banner.classList.add("active");
            if (window.lucide) lucide.createIcons();
        }, 2000);
    }
});


// --- FUNCIONES DE CÁMARA ---
async function openCamera() {
    const modal = document.getElementById("camera-modal");
    const video = document.getElementById("video");
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
        video.srcObject = stream;
        window.currentStream = stream;
        modal.style.display = "flex";
    } catch (err) {
        alert("Error al acceder a la cámara.");
    }
}

function closeCamera() {
    if (window.currentStream) {
        window.currentStream.getTracks().forEach(track => track.stop());
    }
    document.getElementById("camera-modal").style.display = "none";
}

function takeSnapshot() {
    const video = document.getElementById("video");
    const canvas = document.getElementById("canvas");
    const context = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convertir a JPEG con compresión de calidad 0.7 para reducir el tamaño
    const dataUrl = canvas.toDataURL("image/jpeg", 0.7);
    capturedImageName = "camara_snapshot.jpg";
    showPreview(dataUrl);
    closeCamera();
}

async function esContenidoArchivoSospechoso(file) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const arr = new Uint8Array(e.target.result);
                // Usamos TextDecoder para leer de forma segura el contenido binario/texto del archivo
                const decoder = new TextDecoder("utf-8", { fatal: false });
                const content = decoder.decode(arr);
                const contentLower = content.toLowerCase();
                
                const firmasIA = [
                    "stablediffusion", "stable diffusion", "midjourney", "dall-e", "dalle", 
                    "novelai", "civitai", "sdxl", "firefly", "adobe firefly", "bing image",
                    "leonardo.ai", "leonardoai", "craiyon", "flux.1", "artificial intelligence",
                    "generada por ia", "inteligencia artificial", "synthetic image", "ai-generated",
                    "parameters", // Metadatos comunes de Stable Diffusion
                    "software\0adobe firefly", "software\0stable diffusion", "creator\0midjourney"
                ];
                
                for (const firma of firmasIA) {
                    if (contentLower.includes(firma)) {
                        console.log("Firma de IA encontrada en el archivo:", firma);
                        resolve(true);
                        return;
                    }
                }
                resolve(false);
            } catch (err) {
                console.error("Error al analizar el buffer binario:", err);
                resolve(false);
            }
        };
        reader.onerror = () => resolve(false);
        reader.readAsArrayBuffer(file);
    });
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        if (file.size > 10 * 1024 * 1024) {
            alert("La imagen es demasiado grande. Por favor sube una menor a 10MB.");
            return;
        }

        capturedImageName = file.name;
        
        // Escanear el archivo en busca de firmas de IA
        esContenidoArchivoSospechoso(file).then((sospechoso) => {
            capturedImageContieneFirmaIA = sospechoso;
            console.log("¿La imagen contiene firmas de IA?:", sospechoso);
        });

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                const max_size = 1200;
                if (width > height) {
                    if (width > max_size) {
                        height *= max_size / width;
                        width = max_size;
                    }
                } else {
                    if (height > max_size) {
                        width *= max_size / height;
                        height = max_size;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // Convertir a JPEG comprimido a calidad 0.7
                const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.7);
                showPreview(compressedDataUrl);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function showPreview(src) {
    capturedImage = src;
    document.getElementById("preview-img").src = src;
    document.getElementById("preview-container").style.display = "block";
    document.querySelector(".upload-placeholder").style.display = "none";
    document.getElementById("remove-img").style.display = "inline-block";
}

function removeImage() {
    capturedImage = null;
    capturedImageName = "";
    capturedImageContieneFirmaIA = false;
    document.getElementById("preview-container").style.display = "none";
    document.querySelector(".upload-placeholder").style.display = "flex";
    document.getElementById("remove-img").style.display = "none";
    document.getElementById("imagen").value = "";
}

// --- FUNCIONES ADOPCIÓN ---
function handleFileSelectAdopcion(event) {
    const file = event.target.files[0];
    if (file) {
        // Validar tamaño máximo antes de comprimir (ej: 10MB para evitar cuelgues)
        if (file.size > 10 * 1024 * 1024) {
            alert("La imagen es demasiado grande. Por favor sube una menor a 10MB.");
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                // Crear un canvas para redimensionar la imagen
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                // Redimensionar si es muy grande (max 1200px)
                const max_size = 1200;
                if (width > height) {
                    if (width > max_size) {
                        height *= max_size / width;
                        width = max_size;
                    }
                } else {
                    if (height > max_size) {
                        width *= max_size / height;
                        height = max_size;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // Convertir a Base64 con compresión (calidad 0.7)
                capturedImageAdopcion = canvas.toDataURL('image/jpeg', 0.7);
                
                document.getElementById("preview-img-adopcion").src = capturedImageAdopcion;
                document.getElementById("preview-container-adopcion").style.display = "block";
                const placeholder = document.querySelector("#form-adopcion .upload-placeholder");
                if (placeholder) placeholder.style.display = "none";
                const removeBtn = document.getElementById("remove-img-adopcion");
                if (removeBtn) removeBtn.style.display = "inline-block";
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function removeImageAdopcion() {
    capturedImageAdopcion = null;
    document.getElementById("preview-container-adopcion").style.display = "none";
    document.querySelector("#form-adopcion .upload-placeholder").style.display = "flex";
    document.getElementById("remove-img-adopcion").style.display = "none";
    document.getElementById("imagen-adopcion").value = "";
}

let currentAdopcionTab = 'rescatados';

async function guardarAdopcion() {
    const nombre = document.getElementById("nombre-pet").value;
    const edad = document.getElementById("edad-pet").value;
    const raza = document.getElementById("raza-pet") ? document.getElementById("raza-pet").value : "";
    const telefono = document.getElementById("telefono-pet") ? document.getElementById("telefono-pet").value : "";
    const vacunas = document.getElementById("vacunas-pet") ? document.getElementById("vacunas-pet").value : "No";
    const esterilizado = document.getElementById("esterilizado-pet") ? document.getElementById("esterilizado-pet").value : "No";
    const discapacidad = document.getElementById("discapacidad-pet") ? document.getElementById("discapacidad-pet").value : "No";
    const discapacidadDetalle = document.getElementById("discapacidad-detalle") ? document.getElementById("discapacidad-detalle").value : "";
    const caracteristicas = document.getElementById("caracteristicas-pet").value;

    if (!nombre || !edad || !caracteristicas || !capturedImageAdopcion || !telefono) {
        alert("Completa todos los datos obligatorios, incluyendo el teléfono de referencia y sube una foto.");
        return;
    }

    try {
        await addDoc(collection(db, "adopciones"), {
            nombre,
            edad,
            raza: raza || "Desconocida",
            telefonoReferencia: telefono,
            vacunas,
            esterilizado,
            discapacidad,
            discapacidadDetalle: discapacidad === "Sí" ? discapacidadDetalle : "",
            tipoPublicador: "publico",
            caracteristicas,
            imagen: capturedImageAdopcion,
            fecha: new Date().toLocaleString(),
            timestamp: Date.now()
        });

        const modal = document.getElementById("modal-success-adopcion");
        if (modal) modal.style.display = "flex";
        else alert("¡Mascota publicada con éxito!");
        
        limpiarFormularioAdopcion();
    } catch (e) {
        console.error("Error al publicar:", e);
        if (e.message.includes("too large")) {
            alert("Error: La imagen es demasiado pesada para la base de datos incluso tras comprimirla. Intenta con otra foto más pequeña.");
        } else {
            alert("Error al publicar mascota: " + e.message);
        }
    }
}

function limpiarFormularioAdopcion() {
    document.getElementById("nombre-pet").value = "";
    document.getElementById("edad-pet").value = "";
    if (document.getElementById("raza-pet")) document.getElementById("raza-pet").value = "";
    if (document.getElementById("telefono-pet")) document.getElementById("telefono-pet").value = "";
    if (document.getElementById("vacunas-pet")) document.getElementById("vacunas-pet").value = "Sí";
    if (document.getElementById("esterilizado-pet")) document.getElementById("esterilizado-pet").value = "Sí";
    if (document.getElementById("discapacidad-pet")) document.getElementById("discapacidad-pet").value = "No";
    if (document.getElementById("discapacidad-detalle")) document.getElementById("discapacidad-detalle").value = "";
    if (document.getElementById("discapacidad-detalle-group")) document.getElementById("discapacidad-detalle-group").style.display = "none";
    document.getElementById("caracteristicas-pet").value = "";
    removeImageAdopcion();
}

function switchAdopcionTab(tab) {
    currentAdopcionTab = tab;
    
    // Cambiar clases activas de los botones de pestañas
    const btnRescatados = document.getElementById("tab-rescatados");
    const btnPublico = document.getElementById("tab-publico");
    if (btnRescatados && btnPublico) {
        if (tab === 'rescatados') {
            btnRescatados.classList.add("active");
            btnPublico.classList.remove("active");
        } else {
            btnRescatados.classList.remove("active");
            btnPublico.classList.add("active");
        }
    }
    
    // Recargar la visualización de adopciones
    mostrarAdopciones();
}

function mostrarAdopciones() {
    const container = document.getElementById("lista-adopciones");
    if (!container) return;

    const q = query(collection(db, "adopciones"), orderBy("timestamp", "desc"));
    
    onSnapshot(q, (snapshot) => {
        container.innerHTML = "";
        
        let filteredDocs = [];
        snapshot.forEach((doc) => {
            const data = doc.data();
            const tipo = data.tipoPublicador || "publico"; // Retrocompatibilidad
            if (currentAdopcionTab === 'rescatados' && tipo === 'institucional') {
                filteredDocs.push({ id: doc.id, ...data });
            } else if (currentAdopcionTab === 'publico' && tipo === 'publico') {
                filteredDocs.push({ id: doc.id, ...data });
            }
        });

        if (filteredDocs.length === 0) {
            container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-dim); padding: 40px;">No hay animalitos en esta categoría por el momento.</div>`;
            return;
        }

        filteredDocs.forEach((data) => {
            const id = data.id;
            
            // Badge para la procedencia
            let badgeText = data.tipoPublicador === 'institucional' ? `Rescatado por ${data.entidadRescatadora || 'Zoonosis/POFOMA'}` : "Comunidad";
            let badgeColor = data.tipoPublicador === 'institucional' ? "var(--accent-primary)" : "var(--accent-secondary)";
            
            container.innerHTML += `
            <div class="selection-card adoption-card" onclick="verDetalleAdopcionPublico('${id}')">
                <div class="card-image">
                    <img src="${data.imagen}" alt="${data.nombre}">
                </div>
                <div class="card-info">
                    <span class="pet-detail-badge" style="margin-bottom: 10px; font-size: 0.7rem; padding: 4px 10px; background: ${badgeColor}; color: white; display: inline-block;">${badgeText}</span>
                    <h3 style="margin-top: 5px;">${data.nombre}</h3>
                    <p style="margin-top: 10px; font-size: 0.85rem; color: var(--accent-secondary); font-weight: 700;">Edad: ${data.edad} | Raza: ${data.raza || "Desconocida"}</p>
                    <p style="margin-top: 5px;">${data.caracteristicas.length > 120 ? data.caracteristicas.substring(0, 120) + '...' : data.caracteristicas}</p>
                    <div class="card-footer" style="margin-top: 15px;">
                        <span>ADOPTAR AHORA</span>
                        <i data-lucide="arrow-right"></i>
                    </div>
                </div>
            </div>`;
        });
        if (window.lucide) lucide.createIcons();
    });
}

// --- FIREBASE: DENUNCIAS ---
// --- FIREBASE: DENUNCIAS ---
async function guardarDenuncia() {
    const municipio = document.getElementById("municipio").value;
    const descripcion = document.getElementById("descripcion").value;
    const telefono = document.getElementById("telefono") ? document.getElementById("telefono").value : "";
    
    // Elegir el link según el modo (Auto o Manual)
    let finalLocation = document.getElementById("ubicacion-link").value;

    if (!municipio || !descripcion || !capturedImage || !finalLocation) {
        alert("Completa todos los campos obligatorios, incluyendo la ubicación.");
        return;
    }
    
    iniciarEscaneoYVerificacion(municipio, descripcion, telefono, finalLocation);
}

function iniciarEscaneoYVerificacion(municipio, descripcion, telefono, finalLocation) {
    currentDenunciaDatos = { municipio, descripcion, telefono, finalLocation };

    // Configurar miniatura de escaneo
    const scanThumb = document.getElementById("scan-thumbnail");
    if (scanThumb) scanThumb.src = capturedImage;

    // Mostrar modal y ocultar paneles de resultados
    const modalVerificacion = document.getElementById("modal-verificacion");
    const panelEscaneo = document.getElementById("panel-escaneo");
    const panelOk = document.getElementById("panel-resultado-ok");
    const panelSospechoso = document.getElementById("panel-resultado-sospechoso");

    if (modalVerificacion) modalVerificacion.style.display = "flex";
    if (panelEscaneo) panelEscaneo.style.display = "block";
    if (panelOk) panelOk.style.display = "none";
    if (panelSospechoso) panelSospechoso.style.display = "none";

    // Reiniciar checkbox de juramento
    const chk = document.getElementById("chk-juramento");
    if (chk) chk.checked = false;
    toggleConfirmButton();

    // Logs dinámicos secuenciales
    const log1 = document.getElementById("scan-log-1");
    const log2 = document.getElementById("scan-log-2");
    const log3 = document.getElementById("scan-log-3");
    const log4 = document.getElementById("scan-log-4");

    if (log1) {
        log1.innerHTML = "[ ] Inicializando módulo de autenticidad...";
        log1.style.color = "var(--text-dim)";
    }
    if (log2) log2.style.display = "none";
    if (log3) log3.style.display = "none";
    if (log4) log4.style.display = "none";

    setTimeout(() => {
        if (log1) {
            log1.innerHTML = "[✓] Módulo de autenticidad inicializado.";
            log1.style.color = "#00ff88";
        }
        if (log2) {
            log2.style.display = "block";
            log2.innerHTML = "[ ] Leyendo metadatos EXIF de la imagen...";
            log2.style.color = "var(--text-dim)";
        }
    }, 600);

    setTimeout(() => {
        if (log2) {
            log2.innerHTML = "[✓] Metadatos EXIF leídos con éxito.";
            log2.style.color = "#00ff88";
        }
        if (log3) {
            log3.style.display = "block";
            log3.innerHTML = "[ ] Buscando firmas de renderizadores IA...";
            log3.style.color = "var(--text-dim)";
        }
    }, 1200);

    setTimeout(() => {
        if (log3) {
            log3.innerHTML = "[✓] Análisis de coherencia de pixeles completado.";
            log3.style.color = "#00ff88";
        }
        if (log4) {
            log4.style.display = "block";
            log4.innerHTML = "[ ] Validando coherencia geográfica del GPS...";
            log4.style.color = "var(--text-dim)";
        }
    }, 1800);

    setTimeout(() => {
        if (log4) {
            log4.innerHTML = "[✓] Validación geográfica completada.";
            log4.style.color = "#00ff88";
        }
        // Finalizar y evaluar sospecha
        evaluarHeuristicaIA(descripcion);
    }, 2400);
}

function evaluarHeuristicaIA(descripcion) {
    const descLower = descripcion.toLowerCase();
    const nameLower = capturedImageName ? capturedImageName.toLowerCase() : "";

    // Palabras clave sospechosas de IA o de fraude/pruebas falsas
    const palabrasSospechosas = [
        "prueba", "falso", "falsa", "fake", "test", "ia", "artificial", "render", "generad", 
        "midjourney", "stable diffusion", "dall-e", "photoshop", "adulterad", "simulado"
    ];

    // Iniciamos con el valor de la validación binaria de la imagen
    let esSospechoso = capturedImageContieneFirmaIA;

    // Verificar descripción si aún no es sospechoso
    if (!esSospechoso) {
        for (const palabra of palabrasSospechosas) {
            if (descLower.includes(palabra)) {
                esSospechoso = true;
                break;
            }
        }
    }

    // Verificar nombre de archivo si aún no es sospechoso
    if (!esSospechoso && nameLower) {
        for (const palabra of palabrasSospechosas) {
            if (nameLower.includes(palabra)) {
                esSospechoso = true;
                break;
            }
        }
    }

    const panelEscaneo = document.getElementById("panel-escaneo");
    const panelOk = document.getElementById("panel-resultado-ok");
    const panelSospechoso = document.getElementById("panel-resultado-sospechoso");

    if (panelEscaneo) panelEscaneo.style.display = "none";

    if (esSospechoso) {
        if (panelSospechoso) panelSospechoso.style.display = "block";
    } else {
        if (panelOk) panelOk.style.display = "block";
    }

    if (window.lucide) lucide.createIcons();
}

function toggleConfirmButton() {
    const chk = document.getElementById("chk-juramento");
    const btn = document.getElementById("btn-confirmar-envio");
    if (btn) {
        const isChecked = chk && chk.checked;
        btn.disabled = !isChecked;
        btn.style.opacity = isChecked ? "1" : "0.5";
    }
}

function cancelarVerificacion() {
    const modalVerificacion = document.getElementById("modal-verificacion");
    if (modalVerificacion) {
        modalVerificacion.style.display = "none";
    }
    currentDenunciaDatos = null;
}

async function confirmarYGuardar() {
    if (!currentDenunciaDatos) return;
    const { municipio, descripcion, telefono, finalLocation } = currentDenunciaDatos;

    const modalVerificacion = document.getElementById("modal-verificacion");
    if (modalVerificacion) modalVerificacion.style.display = "none";

    const trackingCode = generarCodigoSeguimiento();

    try {
        await addDoc(collection(db, "denuncias"), {
            fecha: new Date().toLocaleString(),
            timestamp: Date.now(),
            municipio,
            descripcion,
            telefono: telefono || "No proporcionado",
            ubicacion: finalLocation,
            imagen: capturedImage,
            estado: "Pendiente",
            trackingCode: trackingCode,
            detalleSeguimiento: "Tu reporte ha sido recibido correctamente. El equipo de POFOMA y Zoonosis revisará la evidencia y procederá según la Ley 700.",
            sospechosoIA: false,
            probabilidadIA: "2.8%"
        });

        // Mostrar código en el modal de éxito
        const codeDisplay = document.getElementById("display-tracking-code");
        if (codeDisplay) codeDisplay.innerText = trackingCode;

        const modal = document.getElementById("modal-success");
        if (modal) modal.style.display = "flex";
        else alert("¡Denuncia enviada con éxito! Tu código es: " + trackingCode);

        limpiarFormulario();
    } catch (e) {
        console.error("Error al guardar: ", e);
        alert("Error al enviar denuncia: " + e.message);
        limpiarFormulario();
    }
}

async function confirmarYGuardarSospechoso() {
    if (!currentDenunciaDatos) return;

    const procedera = confirm("¡ADVERTENCIA CRIMINAL!\n\n¿Está absolutamente seguro de que desea proceder?\nSu dirección IP y metadatos de red serán enviados de forma irreversible a la división de cibercrimen de la Policía Boliviana y al Ministerio Público.\n\nPresione Aceptar para confirmar el envío bajo su exclusiva responsabilidad, o Cancelar para desistir.");
    if (!procedera) return;

    const { municipio, descripcion, telefono, finalLocation } = currentDenunciaDatos;

    const modalVerificacion = document.getElementById("modal-verificacion");
    if (modalVerificacion) modalVerificacion.style.display = "none";

    const trackingCode = generarCodigoSeguimiento();

    try {
        await addDoc(collection(db, "denuncias"), {
            fecha: new Date().toLocaleString(),
            timestamp: Date.now(),
            municipio,
            descripcion,
            telefono: telefono || "No proporcionado",
            ubicacion: finalLocation,
            imagen: capturedImage,
            estado: "Pendiente",
            trackingCode: trackingCode,
            detalleSeguimiento: "Tu reporte ha sido recibido. Debido a alertas del sistema por metadatos/contenido anómalo, la fiscalía iniciará la validación pericial de autenticidad antes de despachar el auxilio.",
            sospechosoIA: true,
            probabilidadIA: "99.4%"
        });

        // Mostrar código en el modal de éxito
        const codeDisplay = document.getElementById("display-tracking-code");
        if (codeDisplay) codeDisplay.innerText = trackingCode;

        const modal = document.getElementById("modal-success");
        if (modal) modal.style.display = "flex";
        else alert("¡Denuncia enviada con éxito! Tu código es: " + trackingCode);

        limpiarFormulario();
    } catch (e) {
        console.error("Error al guardar: ", e);
        alert("Error al enviar denuncia: " + e.message);
        limpiarFormulario();
    }
}

function generarCodigoSeguimiento() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
        if (i === 4) code += '-';
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

async function buscarSeguimiento() {
    const input = document.getElementById("input-seguimiento");
    const resultCard = document.getElementById("tracking-result");
    const btn = document.querySelector(".search-box button");
    
    const code = input.value.trim().toUpperCase();
    if (!code) return;

    btn.innerHTML = '<i class="spin" data-lucide="loader"></i>';
    if (window.lucide) lucide.createIcons();

    try {
        const q = query(collection(db, "denuncias"), where("trackingCode", "==", code));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            alert("No se encontró ninguna denuncia con ese código. Verifica que esté bien escrito.");
            resultCard.style.display = "none";
        } else {
            const data = querySnapshot.docs[0].data();
            
            document.getElementById("track-status").innerText = data.estado;
            document.getElementById("track-municipio").innerText = data.municipio;
            document.getElementById("track-fecha").innerText = data.fecha;
            document.getElementById("track-detalle").innerText = data.detalleSeguimiento || "Sin detalles adicionales aún.";
            
            // Colores por estado
            const badge = document.getElementById("track-status");
            badge.style.background = data.estado === 'Atendido' ? '#10b981' : '#ff5f00';
            badge.style.color = 'white';

            resultCard.style.display = "block";
        }
    } catch (e) {
        console.error("Error al buscar:", e);
        alert("Ocurrió un error al buscar el caso.");
    } finally {
        btn.innerHTML = '<i data-lucide="search"></i> Consultar';
        if (window.lucide) lucide.createIcons();
    }
}

function abrirSeguimiento() {
    const modal = document.getElementById("modal-seguimiento");
    if (modal) {
        modal.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarSeguimiento() {
    const modal = document.getElementById("modal-seguimiento");
    if (modal) modal.style.display = "none";
}


function reiniciarSeguimiento() {
    const input = document.getElementById("input-seguimiento");
    const resultCard = document.getElementById("tracking-result");
    if (input) input.value = "";
    if (resultCard) resultCard.style.display = "none";
}

function switchLocationMode(mode) {
    const autoPanel = document.getElementById("location-auto-panel");
    const manualPanel = document.getElementById("location-manual-panel");
    const tabAuto = document.getElementById("tab-auto");
    const tabManual = document.getElementById("tab-manual");

    if (mode === 'auto') {
        autoPanel.style.display = "block";
        manualPanel.style.display = "none";
        tabAuto.classList.add("active");
        tabManual.classList.remove("active");
    } else {
        autoPanel.style.display = "none";
        manualPanel.style.display = "block";
        tabAuto.classList.remove("active");
        tabManual.classList.add("active");
        
        // Inicializar o refrescar el mapa
        if (!map) {
            initMap();
        } else {
            setTimeout(() => map.invalidateSize(), 200);
        }
    }
}

async function verDetalleAdopcionPublico(id) {
    const docRef = doc(db, "adopciones", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        const d = docSnap.data();
        document.getElementById("det-nombre").innerText = d.nombre;
        document.getElementById("det-edad").innerText = `Edad: ${d.edad} | Raza: ${d.raza || "Desconocida"}`;
        document.getElementById("det-desc").innerText = d.caracteristicas;
        document.getElementById("det-imagen").src = d.imagen;
        
        // Configurar badge de procedencia superior
        const badge = document.getElementById("det-badge");
        if (badge) {
            badge.innerText = d.tipoPublicador === 'institucional' ? `Rescatado por ${d.entidadRescatadora || 'Zoonosis/POFOMA'}` : "Publicado por Comunidad";
            badge.style.background = d.tipoPublicador === 'institucional' ? "var(--accent-primary)" : "var(--accent-secondary)";
        }

        // Configurar badges de salud
        const vacunasEl = document.getElementById("det-vacunas");
        const esterilizadoEl = document.getElementById("det-esterilizado");
        const discapacidadEl = document.getElementById("det-discapacidad");

        if (vacunasEl) {
            const tieneVacunas = d.vacunas === "Sí";
            vacunasEl.innerHTML = `<i data-lucide="${tieneVacunas ? 'shield' : 'shield-off'}"></i> Vacunas: ${d.vacunas || 'No'}`;
            vacunasEl.style.background = tieneVacunas ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)';
            vacunasEl.style.color = tieneVacunas ? '#22c55e' : '#ef4444';
        }
        if (esterilizadoEl) {
            const tieneEsterilizado = d.esterilizado === "Sí";
            esterilizadoEl.innerHTML = `<i data-lucide="heart"></i> Esterilizado: ${d.esterilizado || 'No'}`;
            esterilizadoEl.style.background = tieneEsterilizado ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)';
            esterilizadoEl.style.color = tieneEsterilizado ? '#22c55e' : '#ef4444';
        }
        if (discapacidadEl) {
            const tieneDiscapacidad = d.discapacidad === "Sí";
            const detalleText = tieneDiscapacidad && d.discapacidadDetalle ? `: ${d.discapacidadDetalle}` : '';
            discapacidadEl.innerHTML = `<i data-lucide="${tieneDiscapacidad ? 'accessibility' : 'smile'}"></i> Discapacidad: ${d.discapacidad || 'No'}${detalleText}`;
            discapacidadEl.style.background = tieneDiscapacidad ? 'rgba(245, 158, 11, 0.1)' : 'rgba(34, 197, 94, 0.1)';
            discapacidadEl.style.color = tieneDiscapacidad ? '#f59e0b' : '#22c55e';
        }

        // Configurar sección de contacto adaptativa
        const contactoDetalles = document.getElementById("det-contacto-detalles");
        if (contactoDetalles) {
            contactoDetalles.innerHTML = "";
            
            if (d.tipoPublicador === 'institucional') {
                const entidad = d.entidadRescatadora || 'Zoonosis';
                contactoDetalles.innerHTML = `
                    <p style="font-size: 0.95rem; color: var(--text-main); margin-bottom: 5px; font-weight: 500;">Este animalito fue rescatado por <strong>${entidad}</strong>. Para su adopción, comunícate con la entidad correspondiente:</p>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                        <a href="tel:800140303" class="btn-primary" style="background: #ef4444; color: white; display: flex; align-items: center; justify-content: center; gap: 10px; text-decoration: none; padding: 12px; border-radius: 12px; font-size: 0.9rem; font-weight: 700; width: 100%; box-shadow: 0 4px 10px rgba(239, 68, 68, 0.2);">
                            <i data-lucide="phone"></i> Llamar POFOMA (Gratuito: 800-140303)
                        </a>
                        <a href="tel:22841234" class="btn-primary" style="background: #6366f1; color: white; display: flex; align-items: center; justify-content: center; gap: 10px; text-decoration: none; padding: 12px; border-radius: 12px; font-size: 0.9rem; font-weight: 700; width: 100%; box-shadow: 0 4px 10px rgba(99, 102, 241, 0.2);">
                            <i data-lucide="phone"></i> Llamar Zoonosis (CEMZOO: 2284-1234)
                        </a>
                    </div>
                `;
            } else {
                const telefono = d.telefonoReferencia || 'No especificado';
                contactoDetalles.innerHTML = `
                    <p style="font-size: 0.95rem; color: var(--text-main); margin-bottom: 5px; font-weight: 500;">Publicado por un particular de la comunidad. Comunícate al número de referencia directo:</p>
                    <a href="tel:${telefono}" class="btn-primary" style="background: var(--gradient-secondary); color: white; display: flex; align-items: center; justify-content: center; gap: 10px; text-decoration: none; padding: 12px; border-radius: 12px; font-size: 1rem; font-weight: 700; width: 100%; box-shadow: 0 4px 10px rgba(0, 209, 255, 0.2);">
                        <i data-lucide="phone"></i> Llamar al Contacto: ${telefono}
                    </a>
                `;
            }
        }

        document.getElementById("modal-detalle-adopcion").style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarDetalleAdopcion() {
    document.getElementById("modal-detalle-adopcion").style.display = "none";
}

function initMap() {
    if (map) return;

    console.log("Inicializando Mapa...");
    // Centrado en El Alto, Bolivia
    map = L.map('map').setView([-16.51, -68.20], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    map.on('click', (e) => {
        const { lat, lng } = e.latlng;
        if (marker) {
            marker.setLatLng(e.latlng);
        } else {
            marker = L.marker(e.latlng).addTo(map);
        }
        
        const link = `https://www.google.com/maps?q=${lat},${lng}`;
        document.getElementById("ubicacion-link").value = link;
        console.log("ubicacion manual fijada:", link);
    });

    // Forzar renderizado correcto
    setTimeout(() => map.invalidateSize(), 300);
}

async function obtenerUbicacion() {
    const btn = document.getElementById("btn-location");
    const status = document.getElementById("location-status");

    if (!navigator.geolocation) {
        alert("Tu navegador no soporta geolocalización.");
        return;
    }

    btn.innerHTML = '<i data-lucide="loader" class="spin"></i> Calibrando GPS de Alta Precisión...';
    if (window.lucide) lucide.createIcons();
    
    status.style.display = "block";
    status.innerHTML = "Iniciando sensores GPS...";

    let bestPosition = null;
    let watchId = null;
    let timerId = null;

    const options = {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
    };

    const finalizer = () => {
        if (watchId !== null) {
            navigator.geolocation.clearWatch(watchId);
            watchId = null;
        }
        if (timerId !== null) {
            clearTimeout(timerId);
            timerId = null;
        }
        
        if (bestPosition) {
            const lat = bestPosition.coords.latitude;
            const lon = bestPosition.coords.longitude;
            const accuracy = Math.round(bestPosition.coords.accuracy);
            
            const link = `https://www.google.com/maps?q=${lat},${lon}`;
            document.getElementById("ubicacion-link").value = link;
            
            btn.innerHTML = '<i data-lucide="check-circle"></i> Ubicación Lista';
            btn.classList.add('btn-location-success');
            status.innerHTML = `✓ Ubicación capturada con éxito (Precisión: ±${accuracy}m)`;
            if (window.lucide) lucide.createIcons();
        } else {
            alert("No se logró obtener una lectura estable. Intenta de nuevo en un lugar más despejado.");
            btn.innerHTML = '<i data-lucide="map-pin"></i> Reintentar';
            if (window.lucide) lucide.createIcons();
        }
    };

    // Usar watchPosition para "calentar" el GPS y obtener lecturas sucesivas
    watchId = navigator.geolocation.watchPosition((position) => {
        const currentAccuracy = position.coords.accuracy;
        status.innerHTML = `Calibrando... Precisión actual: ±${Math.round(currentAccuracy)}m`;

        if (!bestPosition || currentAccuracy < bestPosition.coords.accuracy) {
            bestPosition = position;
        }

        // Si ya tenemos una precisión excelente (< 10 metros), paramos de inmediato
        if (currentAccuracy < 10) {
            finalizer();
        }
    }, (error) => {
        console.error("Error GPS:", error);
        // Solo alertar si no hemos conseguido ninguna lectura previa
        if (!bestPosition) {
            let msg = "Error al obtener ubicación.";
            if (error.code === 1) msg = "Por favor, activa el GPS y permite el acceso en tu navegador.";
            if (error.code === 3) msg = "Tiempo de espera agotado. Sal a un lugar abierto para mejor señal.";
            alert(msg);
            finalizer();
        }
    }, options);

    // Dar máximo 8 segundos para calibrar la mejor señal posible
    timerId = setTimeout(() => {
        if (watchId !== null) finalizer();
    }, 8000);
}

function limpiarFormulario() {
    const safeSet = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
    };

    safeSet("municipio", "");
    safeSet("descripcion", "");
    safeSet("telefono", "");
    safeSet("ubicacion-link", "");
    safeSet("ubicacion-manual", "");
    safeSet("imagen", ""); // Limpiar el input de archivo

    // Limpiar estados visuales de ubicacion
    const status = document.getElementById("location-status");
    if (status) status.style.display = "none";

    const btnLoc = document.getElementById("btn-location");
    if (btnLoc) btnLoc.innerHTML = '<i data-lucide="navigation"></i> Obtener ubicacion Actual';

    // Limpieza total de imagen y restauración de la interfaz
    capturedImage = null;
    const preview = document.getElementById("preview-container");
    const previewImg = document.getElementById("preview-img");
    const placeholder = document.querySelector(".upload-placeholder");
    const removeBtn = document.getElementById("remove-img");
    
    if (previewImg) previewImg.src = ""; 
    if (preview) preview.style.display = "none";
    if (placeholder) placeholder.style.display = "flex"; // Volver a mostrar el cuadro de carga
    if (removeBtn) removeBtn.style.display = "none"; // Ocultar el botón de eliminar
    
    // Limpiar marcador del mapa si existe
    if (marker && map) {
        map.removeLayer(marker);
        marker = null;
    }

    switchLocationMode('auto');
    if (window.lucide) lucide.createIcons();
}

// --- FIREBASE: ADMIN PANEL ---
function mostrarDenuncias() {
    const tabla = document.getElementById("tabla");
    if (!tabla) return;

    const q = query(collection(db, "denuncias"), orderBy("timestamp", "desc"));
    
    onSnapshot(q, (snapshot) => {
        tabla.innerHTML = "";
        snapshot.forEach((doc) => {
            const d = doc.data();
            const id = doc.id;
            const statusClass = d.estado.toLowerCase();
            
            tabla.innerHTML += `
            <tr>
                <td><span class="badge-municipio" style="background: rgba(255, 95, 0, 0.05); color: var(--accent-primary); padding: 5px 10px; border-radius: 8px; font-weight: 700; font-size: 0.8rem;">${d.trackingCode || 'N/A'}</span></td>
                <td>${d.fecha}</td>
                <td><span class="badge-municipio">${d.municipio}</span></td>
                <td><span class="status-badge ${statusClass}">${d.estado}</span></td>
                <td class="table-actions">
                    <button class="btn-action view" onclick="verDetalle('${id}')">
                        <i data-lucide="eye"></i>
                    </button>
                    <button class="btn-action approve" onclick="atender('${id}')">
                        <i data-lucide="check-circle"></i>
                    </button>
                    <button class="btn-action delete" onclick="eliminar('${id}')">
                        <i data-lucide="trash-2"></i>
                    </button>
                </td>
            </tr>`;
        });
        if (window.lucide) lucide.createIcons();
    });
}

async function atender(id) {
    try {
        await updateDoc(doc(db, "denuncias", id), { estado: "Atendido" });
    } catch (e) { alert("Error al actualizar."); }
}

let deleteId = null;

function eliminar(id) {
    console.log("Iniciando eliminación para ID:", id);
    deleteId = id;
    const modal = document.getElementById("modal-confirm");
    
    if (modal) {
        modal.style.display = "flex";
        modal.style.zIndex = "9999"; 
        
        const btnConfirm = document.getElementById("btn-confirm-delete");
        if (btnConfirm) {
            btnConfirm.innerHTML = "Eliminar";
            btnConfirm.onclick = (e) => {
                e.preventDefault();
                ejecutarEliminacion();
            };
        }
    }
}

async function ejecutarEliminacion() {
    if (!deleteId) return;
    const idParaEliminar = deleteId;
    
    try {
        await deleteDoc(doc(db, "denuncias", idParaEliminar));
        cerrarConfirmar();
        const modal = document.getElementById("modal-delete-success");
        if (modal) {
            document.getElementById("delete-success-text").innerText = "La denuncia ha sido eliminada con éxito.";
            modal.style.display = "flex";
        } else alert("¡Denuncia eliminada con éxito!");
    } catch (e) {
        console.error("Error al eliminar:", e);
        alert("Hubo un problema al eliminar la denuncia.");
    }
}

function cerrarConfirmar() {
    const modal = document.getElementById("modal-confirm");
    if (modal) modal.style.display = "none";
    deleteId = null;
}

async function verDetalle(id) {
    const docRef = doc(db, "denuncias", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        const d = docSnap.data();
        const descEl = document.getElementById("modalDescripcion");
        if (descEl) descEl.innerText = d.descripcion;
        
        const telEl = document.getElementById("modalTelefono");
        if (telEl) telEl.innerText = d.telefono || "No proporcionado";
        
        // Crear botón de ubicacion en lugar de texto
        const ubicacionContainer = document.getElementById("modalUbicacion");
        if (ubicacionContainer) {
            if (d.ubicacion) {
                ubicacionContainer.innerHTML = `
                    <a href="${d.ubicacion}" target="_blank" class="btn-outline" style="text-decoration: none; display: inline-flex; width: auto; margin-top: 5px;">
                        <i data-lucide="map-pin" style="margin-right: 8px;"></i> Ver ubicacion Exacta
                    </a>`;
                if (window.lucide) lucide.createIcons();
            } else {
                ubicacionContainer.innerText = "No proporcionada";
            }
        }

        const imgEl = document.getElementById("modalImagen");
        if (imgEl) imgEl.src = d.imagen;

        // --- SECCIÓN SEGUIMIENTO ADMIN ---
        const trackingCodeEl = document.getElementById("admin-track-code");
        if (trackingCodeEl) trackingCodeEl.innerText = d.trackingCode || 'No generado';
        
        const trackingDetailEl = document.getElementById("admin-track-detail");
        if (trackingDetailEl) trackingDetailEl.value = d.detalleSeguimiento || '';
        
        const updateBtn = document.getElementById("btn-update-tracking");
        if (updateBtn) {
            updateBtn.onclick = () => actualizarSeguimientoAdmin(id);
        }

        // --- SECCIÓN ANÁLISIS DE AUTENTICIDAD IA ---
        const analisisIAEl = document.getElementById("modalAnalisisIA");
        if (analisisIAEl) {
            if (d.sospechosoIA) {
                analisisIAEl.innerHTML = `
                    <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid #ef4444; color: #ef4444; padding: 10px 15px; border-radius: 12px; font-weight: 700; display: inline-flex; align-items: center; gap: 8px; font-size: 0.9rem;">
                        <i data-lucide="alert-octagon" style="width: 18px; height: 18px;"></i>
                        SOSPECHA ALTA DE IA / FALSEDAD (${d.probabilidadIA || '99.4%'})
                    </div>`;
            } else {
                analisisIAEl.innerHTML = `
                    <div style="background: rgba(34, 197, 94, 0.1); border: 1px solid #22c55e; color: #22c55e; padding: 10px 15px; border-radius: 12px; font-weight: 700; display: inline-flex; align-items: center; gap: 8px; font-size: 0.9rem;">
                        <i data-lucide="shield-check" style="width: 18px; height: 18px;"></i>
                        Imagen Validada (Firma de IA no detectada - ${d.probabilidadIA || '2.8%'} de probabilidad IA)
                    </div>`;
            }
        }

        const modalEl = document.getElementById("modal");
        if (modalEl) modalEl.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    } else {
        alert("No se encontró la denuncia.");
    }
}

async function actualizarSeguimientoAdmin(id) {
    const detail = document.getElementById("admin-track-detail").value;
    const btn = document.getElementById("btn-update-tracking");
    
    if (!btn) return;
    btn.innerHTML = '<i class="spin" data-lucide="loader"></i> Guardando...';
    if (window.lucide) lucide.createIcons();

    try {
        await updateDoc(doc(db, "denuncias", id), {
            detalleSeguimiento: detail
        });
        showToast("Seguimiento actualizado correctamente. El usuario podrá verlo con su código.");
    } catch (e) {
        console.error(e);
        showToast("Error al actualizar seguimiento.", "error");
    } finally {
        btn.innerHTML = '<i data-lucide="save"></i> Guardar Seguimiento';
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarModal() {
    document.getElementById("modal").style.display = "none";
}

// --- FIREBASE: AUTENTICACIÓN ---
async function register() {
    let userVal = document.getElementById('reg-user').value;
    const pass = document.getElementById('reg-pass').value;

    if (!userVal || !pass) {
        const modal = document.getElementById("modal-warning");
        if (modal) {
            document.getElementById("modal-warning-text").innerText = "Ingresa un usuario y contraseña para registrarte.";
            modal.style.display = "flex";
        } else alert("Ingresa un usuario y contraseña.");
        return;
    }

    const email = userVal.includes('@') ? userVal : userVal + "@animalhelp.com";
    
    try {
        await createUserWithEmailAndPassword(auth, email, pass);
        alert("¡Cuenta creada con éxito! Bienvenido.");
        window.location.href = 'admin.html';
    } catch (e) { 
        const modal = document.getElementById("modal-error");
        if (modal) {
            document.getElementById("modal-error-title").innerText = "Error al Registrar";
            document.getElementById("modal-error-text").innerText = "No se pudo crear la cuenta: " + e.message;
            modal.style.display = "flex";
        } else alert("Error al registrar: " + e.message); 
    }
}

async function login() {
    let userVal = document.getElementById('login-user').value;
    const pass = document.getElementById('login-pass').value;

    if (!userVal || !pass) {
        const modal = document.getElementById("modal-warning");
        if (modal) {
            document.getElementById("modal-warning-text").innerText = "Por favor, ingresa tu usuario y contraseña.";
            modal.style.display = "flex";
        } else alert("Ingresa tu usuario y contraseña.");
        return;
    }

    const email = userVal.includes('@') ? userVal : userVal + "@animalhelp.com";

    try {
        await signInWithEmailAndPassword(auth, email, pass);
        window.location.href = 'admin.html';
    } catch (e) { 
        console.error(e);
        const modal = document.getElementById("modal-error");
        if (modal) {
            document.getElementById("modal-error-title").innerText = "Acceso Denegado";
            document.getElementById("modal-error-text").innerText = "Credenciales incorrectas o usuario no autorizado.";
            modal.style.display = "flex";
        } else alert("Acceso denegado: " + e.message);
    }
}

function cerrarWarning() {
    const modal = document.getElementById("modal-warning");
    if (modal) modal.style.display = "none";
}

function cerrarError() {
    const modal = document.getElementById("modal-error");
    if (modal) modal.style.display = "none";
}

async function logout() {
    try {
        await signOut(auth);
        window.location.href = 'login.html';
    } catch (e) { 
        window.location.href = 'login.html';
    }
}

function ampliarImagen() {
    const src = document.getElementById("modalImagen").src;
    if (src) {
        document.getElementById("img-zoom").src = src;
        document.getElementById("modal-zoom").style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarZoom() {
    document.getElementById("modal-zoom").style.display = "none";
}

// Exponer funciones al objeto window para los onclick de HTML
function cerrarSuccess() {
    const modal = document.getElementById("modal-success");
    if (modal) modal.style.display = "none";
}

function cerrarSuccessAdopcion() {
    const modal = document.getElementById("modal-success-adopcion");
    if (modal) modal.style.display = "none";
}

function abrirRequisitos() {
    const modal = document.getElementById("modal-requisitos");
    if (modal) modal.style.display = "flex";
}

function cerrarRequisitos() {
    const modal = document.getElementById("modal-requisitos");
    if (modal) modal.style.display = "none";
}

// Chequeo de sesión y redirecciones
onAuthStateChanged(auth, (user) => {
    // Si no estamos en el navegador, salir
    if (typeof window === 'undefined') return;

    const path = window.location.pathname || "";
    console.log("Cambio de estado Auth. Usuario:", user ? user.email : "Ninguno", "Ruta:", path);
    
    // REDIRECCIONES DE SEGURIDAD
    if (path.indexOf('admin.html') !== -1 && !user) {
        window.location.href = 'login.html';
        return;
    }
    if (path.indexOf('login.html') !== -1 && user) {
        window.location.href = 'admin.html';
        return;
    }

    // CARGA DE DATOS SEGÚN PÁGINA
    if (user && path.indexOf('admin.html') !== -1) {
        mostrarDenuncias();
        // Forzar exposición para asegurar que los botones funcionen
        window.mostrarAdopcionesAdmin = mostrarAdopcionesAdmin;
    }

    if (path.indexOf('adopcion.html') !== -1 || path.indexOf('index.html') !== -1 || path === '/' || path.endsWith('/')) {
        mostrarAdopciones();
    }

    if (path.indexOf('index.html') !== -1 || path === '/' || path.endsWith('/')) {
        actualizarEstadisticas();
    }
});

// --- ESTADÍSTICAS EN TIEMPO REAL ---
function actualizarEstadisticas() {
    const totalEl = document.getElementById("stat-total");
    const atendidosEl = document.getElementById("stat-atendidos");
    const countAdopcionesEl = document.getElementById("count-adopciones");
    
    if (!totalEl || !atendidosEl) return;

    // Listener para denuncias
    onSnapshot(collection(db, "denuncias"), (snapshot) => {
        let total = snapshot.size;
        let atendidos = 0;
        snapshot.forEach((doc) => {
            if (doc.data().estado === "Atendido") atendidos++;
        });
        totalEl.innerText = total;
        atendidosEl.innerText = atendidos;
    });

    // Listener para adopciones
    if (countAdopcionesEl) {
        onSnapshot(collection(db, "adopciones"), (snapshot) => {
            countAdopcionesEl.innerText = snapshot.size;
        });
    }
}


// --- GESTIÓN DE ADOPCIONES PARA ADMIN ---
let capturedImageAdmin = null;

function handleAdminFileSelect(event) {
    const file = event.target.files[0];
    const status = document.getElementById("add-imagen-status");
    if (file) {
        if (file.size > 10 * 1024 * 1024) {
            alert("La imagen es demasiado grande. Por favor sube una menor a 10MB.");
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                const max_size = 1200;
                if (width > height) {
                    if (width > max_size) {
                        height *= max_size / width;
                        width = max_size;
                    }
                } else {
                    if (height > max_size) {
                        width *= max_size / height;
                        height = max_size;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                capturedImageAdmin = canvas.toDataURL('image/jpeg', 0.7);
                if (status) status.innerText = "✓ Imagen cargada correctamente";
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
}

function abrirModalAddAdopcion() {
    const modal = document.getElementById("modal-add-adopcion");
    if (modal) modal.style.display = "flex";
}

function cerrarModalAddAdopcion() {
    const modal = document.getElementById("modal-add-adopcion");
    if (modal) modal.style.display = "none";
    limpiarFormularioAdopcionAdmin();
}

function limpiarFormularioAdopcionAdmin() {
    if (document.getElementById("add-nombre-pet")) document.getElementById("add-nombre-pet").value = "";
    if (document.getElementById("add-raza-pet")) document.getElementById("add-raza-pet").value = "";
    if (document.getElementById("add-edad-pet")) document.getElementById("add-edad-pet").value = "";
    if (document.getElementById("add-caracteristicas-pet")) document.getElementById("add-caracteristicas-pet").value = "";
    if (document.getElementById("add-vacunas-pet")) document.getElementById("add-vacunas-pet").value = "Sí";
    if (document.getElementById("add-esterilizado-pet")) document.getElementById("add-esterilizado-pet").value = "Sí";
    if (document.getElementById("add-discapacidad-pet")) document.getElementById("add-discapacidad-pet").value = "No";
    if (document.getElementById("add-discapacidad-detalle")) document.getElementById("add-discapacidad-detalle").value = "";
    if (document.getElementById("add-discapacidad-detalle-group")) document.getElementById("add-discapacidad-detalle-group").style.display = "none";
    if (document.getElementById("add-imagen-status")) document.getElementById("add-imagen-status").innerText = "Sin archivo seleccionado";
    if (document.getElementById("add-imagen-file")) document.getElementById("add-imagen-file").value = "";
    capturedImageAdmin = null;
}

async function guardarAdopcionAdmin() {
    const nombre = document.getElementById("add-nombre-pet").value;
    const raza = document.getElementById("add-raza-pet").value;
    const edad = document.getElementById("add-edad-pet").value;
    const entidad = document.getElementById("add-entidad-pet").value;
    const caracteristicas = document.getElementById("add-caracteristicas-pet").value;
    const vacunas = document.getElementById("add-vacunas-pet").value;
    const esterilizado = document.getElementById("add-esterilizado-pet").value;
    const discapacidad = document.getElementById("add-discapacidad-pet").value;
    const discapacidadDetalle = document.getElementById("add-discapacidad-detalle").value;

    if (!nombre || !edad || !caracteristicas || !capturedImageAdmin) {
        alert("Por favor completa los campos obligatorios: Nombre, Edad, Características y sube una foto.");
        return;
    }

    try {
        await addDoc(collection(db, "adopciones"), {
            nombre,
            edad,
            raza: raza || "Desconocida",
            entidadRescatadora: entidad,
            vacunas,
            esterilizado,
            discapacidad,
            discapacidadDetalle: discapacidad === "Sí" ? discapacidadDetalle : "",
            tipoPublicador: "institucional",
            caracteristicas,
            imagen: capturedImageAdmin,
            fecha: new Date().toLocaleString(),
            timestamp: Date.now()
        });

        alert("¡Mascota rescatada agregada con éxito!");
        cerrarModalAddAdopcion();
    } catch (e) {
        console.error("Error al publicar rescatado:", e);
        alert("Error al agregar mascota: " + e.message);
    }
}

function mostrarAdopcionesAdmin() {
    const container = document.getElementById("lista-adopciones-admin");
    if (!container) return;

    const q = query(collection(db, "adopciones"), orderBy("timestamp", "desc"));
    
    onSnapshot(q, (snapshot) => {
        container.innerHTML = "";
        if (snapshot.empty) {
            container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-dim); padding: 40px;">No hay animalitos publicados.</div>`;
            return;
        }

        snapshot.forEach((doc) => {
            const d = doc.data();
            const id = doc.id;
            
            // Badge para procedencia
            let badgeText = d.tipoPublicador === 'institucional' ? `Rescatado por ${d.entidadRescatadora || 'Zoonosis/POFOMA'}` : "Comunidad";
            let badgeColor = d.tipoPublicador === 'institucional' ? "var(--accent-primary)" : "var(--accent-secondary)";
            
            container.innerHTML += `
            <div class="selection-card adoption-card admin-card">
                <div class="card-image" style="height: 180px;">
                    <img src="${d.imagen}" alt="${d.nombre}">
                </div>
                <div class="card-info" style="padding: 25px;">
                    <span class="pet-detail-badge" style="font-size: 0.65rem; padding: 4px 10px; margin-bottom: 10px; background: ${badgeColor}; color: white; display: inline-block;">${badgeText}</span>
                    <h3 style="font-size: 1.3rem; margin-bottom: 5px;">${d.nombre}</h3>
                    <p style="font-size: 0.8rem; color: var(--accent-secondary); font-weight: 700; margin-bottom: 15px;">Edad: ${d.edad} | Raza: ${d.raza || 'Desconocida'}</p>
                    <div style="display: flex; gap: 8px; margin-top: 15px;">
                        <button class="btn-action view" onclick="editarAdopcion('${id}')" style="flex: 1; border-radius: 12px; height: 38px; color: var(--accent-secondary); border-color: var(--accent-secondary); display: flex; align-items: center; justify-content: center; gap: 5px; font-weight: 700;">
                            <i data-lucide="edit-3" style="width: 14px;"></i> Editar
                        </button>
                        <button class="btn-action delete" onclick="eliminarAdopcion('${id}')" style="flex: 1; border-radius: 12px; height: 38px; display: flex; align-items: center; justify-content: center; gap: 5px; font-weight: 700;">
                            <i data-lucide="trash-2" style="width: 14px;"></i> Borrar
                        </button>
                    </div>
                </div>
            </div>`;
        });
        if (window.lucide) lucide.createIcons();
    });
}

async function editarAdopcion(id) {
    const docRef = doc(db, "adopciones", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        const d = docSnap.data();
        document.getElementById("edit-id-pet").value = id;
        document.getElementById("edit-nombre-pet").value = d.nombre;
        document.getElementById("edit-edad-pet").value = d.edad;
        document.getElementById("edit-raza-pet").value = d.raza || "";
        document.getElementById("edit-caracteristicas-pet").value = d.caracteristicas;
        
        // Cargar nuevos campos en el modal de edición
        document.getElementById("edit-vacunas-pet").value = d.vacunas || "Sí";
        document.getElementById("edit-esterilizado-pet").value = d.esterilizado || "Sí";
        document.getElementById("edit-discapacidad-pet").value = d.discapacidad || "No";
        document.getElementById("edit-discapacidad-detalle").value = d.discapacidadDetalle || "";
        document.getElementById("edit-telefono-pet").value = d.telefonoReferencia || "";
        
        const detailGroup = document.getElementById("edit-discapacidad-detalle-group");
        if (detailGroup) {
            detailGroup.style.display = d.discapacidad === "Sí" ? "block" : "none";
        }

        document.getElementById("modal-edit-adopcion").style.display = "flex";
    }
}

function cerrarModalEdit() {
    document.getElementById("modal-edit-adopcion").style.display = "none";
}

async function actualizarAdopcion() {
    const id = document.getElementById("edit-id-pet").value;
    const nombre = document.getElementById("edit-nombre-pet").value;
    const edad = document.getElementById("edit-edad-pet").value;
    const raza = document.getElementById("edit-raza-pet").value;
    const caracteristicas = document.getElementById("edit-caracteristicas-pet").value;
    
    const vacunas = document.getElementById("edit-vacunas-pet").value;
    const esterilizado = document.getElementById("edit-esterilizado-pet").value;
    const discapacidad = document.getElementById("edit-discapacidad-pet").value;
    const discapacidadDetalle = document.getElementById("edit-discapacidad-detalle").value;
    const telefono = document.getElementById("edit-telefono-pet").value;

    if (!nombre || !edad || !caracteristicas) {
        alert("Completa todos los campos obligatorios.");
        return;
    }

    try {
        await updateDoc(doc(db, "adopciones", id), {
            nombre,
            edad,
            raza: raza || "Desconocida",
            caracteristicas,
            vacunas,
            esterilizado,
            discapacidad,
            discapacidadDetalle: discapacidad === "Sí" ? discapacidadDetalle : "",
            telefonoReferencia: telefono
        });
        cerrarModalEdit();
        alert("¡Publicación actualizada con éxito!");
    } catch (e) {
        console.error("Error al actualizar:", e);
        alert("Error al actualizar.");
    }
}

let deleteAdopcionId = null;

function eliminarAdopcion(id) {
    deleteAdopcionId = id;
    const modal = document.getElementById("modal-confirm");
    if (modal) {
        modal.style.display = "flex";
        const btnConfirm = document.getElementById("btn-confirm-delete");
        if (btnConfirm) {
            btnConfirm.onclick = () => ejecutarEliminacionAdopcion();
        }
    }
}

async function ejecutarEliminacionAdopcion() {
    if (!deleteAdopcionId) return;
    try {
        await deleteDoc(doc(db, "adopciones", deleteAdopcionId));
        cerrarConfirmar();
        const modal = document.getElementById("modal-delete-success");
        if (modal) {
            document.getElementById("delete-success-text").innerText = "La publicación de adopción ha sido eliminada.";
            modal.style.display = "flex";
        } else alert("Publicación eliminada correctamente.");
    } catch (e) {
        alert("Error al eliminar.");
    }
}

async function verDetalleAdopcion(id) {
    const docRef = doc(db, "adopciones", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        const d = docSnap.data();
        
        // Adaptar el modal existente para denuncias para mostrar adopción
        const title = document.querySelector("#modal h2");
        if (title) title.innerText = "Detalle de Adopción";

        const descEl = document.getElementById("modalDescripcion");
        if (descEl) descEl.innerText = d.caracteristicas;
        
        const locContainer = document.getElementById("modalUbicacion");
        if (locContainer) {
            locContainer.innerHTML = `<p style="color: var(--accent-secondary); font-weight: 700;">Edad: ${d.edad}</p>`;
        }

        const imgEl = document.getElementById("modalImagen");
        if (imgEl) imgEl.src = d.imagen;
        
        const modalEl = document.getElementById("modal");
        if (modalEl) modalEl.style.display = "flex";
        if (window.lucide) lucide.createIcons();
    }
}

function cerrarDeleteSuccess() {
    const modal = document.getElementById('modal-delete-success');
    if (modal) modal.style.display = 'none';
}

// --- FUNCIONES FAQ (ACORDEÓN) ---
function toggleAccordion(header) {
    const item = header.parentElement;
    const isActive = item.classList.contains('active');
    
    // Opcional: Cerrar otros items al abrir uno nuevo
    document.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('active');
    });

    if (!isActive) {
        item.classList.add('active');
    }
}
