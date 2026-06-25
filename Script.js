// ===== CONFIGURACIÓN DE IMÁGENES =====
// Especifica el NOMBRE de tus imágenes SIN EXTENSIÓN
// El script intentará cargar con varias extensiones automáticamente
// Ejemplo: si la imagen es "i1.jpg", escribe solo "i1"

const ARCHIVOS = {
  sello: 'sello',
  frente: 'i1',
  dorso1: 'i2',
  dorso2: 'i3',
  dorso3: 'i4',
  dorso4: 'i5'
};

// Extensiones a probar (en orden de preferencia)
const EXTENSIONES = ['png', 'jpg', 'jpeg', 'webp', 'gif'];

// Función para cargar imagen desde archivo
function cargarImagen(nombreArchivo, idImagen) {
  const img = document.getElementById(idImagen);
  if (!img) return;

  // Intentar cargar con diferentes extensiones
  function intentarCargar(indice = 0) {
    if (indice >= EXTENSIONES.length) {
      console.error(`❌ No se pudo cargar: ${nombreArchivo} (intentado con: ${EXTENSIONES.join(', ')})`);
      return;
    }

    const extension = EXTENSIONES[indice];
    const rutaCompleta = `${nombreArchivo}.${extension}`;

    const imgTemp = new Image();
    imgTemp.onload = function() {
      img.src = rutaCompleta;
      img.classList.add('visible');
      console.log(`✅ Imagen cargada: ${rutaCompleta}`);
      
      // Si es el sello, hacer transparente el fondo rojo
      if (idImagen === 'selloImg') {
        const selloBtnElement = document.getElementById('selloBtnSobre');
        if (selloBtnElement) {
          selloBtnElement.style.background = 'transparent';
        }
      }
      
      // Ocultar el ícono y texto si es aplicable
      const interior = img.closest('.foto-interior');
      if (interior) {
        const icono = interior.querySelector('.foto-icono');
        const texto = interior.querySelector('.foto-texto');
        if (icono) icono.style.display = 'none';
        if (texto) texto.style.display = 'none';
      }
    };
    imgTemp.onerror = function() {
      console.log(`⚠️  No encontrado: ${rutaCompleta}, intentando siguiente...`);
      intentarCargar(indice + 1);
    };
    imgTemp.src = rutaCompleta;
  }

  intentarCargar();
}

// Cargar todas las imágenes
function cargarTodasLasImagenes() {
  console.log('🔍 Iniciando carga de imágenes...');
  cargarImagen(ARCHIVOS.sello, 'selloImg');
  cargarImagen(ARCHIVOS.frente, 'imgFrente');
  cargarImagen(ARCHIVOS.dorso1, 'imgD1');
  cargarImagen(ARCHIVOS.dorso2, 'imgD2');
  cargarImagen(ARCHIVOS.dorso3, 'imgD3');
  cargarImagen(ARCHIVOS.dorso4, 'imgD4');
}

// Cargar imágenes cuando el DOM esté listo
window.addEventListener('load', cargarTodasLasImagenes);

// Ocultar SVG del sello cuando cargue la imagen
const selloImg = document.getElementById('selloImg');
if (selloImg) {
  selloImg.onload = function() {
    const svg = document.querySelector('#selloBtnSobre svg');
    if (svg) svg.style.display = 'none';
  };
}

// Funcionalidad del sello principal
const selloBtnSobre = document.getElementById('selloBtnSobre');

// Clic izquierdo: abrir el sobre
selloBtnSobre.addEventListener('click', function(e) {
  if (e.button === 0) {
    const solapa = document.getElementById('solapa');
    solapa.classList.add('abierta');
    setTimeout(function() {
      document.getElementById('sobreWrap').classList.add('oculto');
      setTimeout(function() {
        document.getElementById('sobreWrap').style.display = 'none';
        document.getElementById('cartaEscena').classList.add('visible');
      }, 500);
    }, 700);
  }
});

// Voltear la carta
let volteada = false;
document.getElementById('btnVoltear').addEventListener('click', function() {
  volteada = !volteada;
  document.getElementById('cartaFlip').classList.toggle('volteada', volteada);
  document.getElementById('btnTexto').textContent = volteada ? 'Ver el frente' : 'Voltear la carta';
});