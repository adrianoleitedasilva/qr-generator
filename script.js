/* ============================================================
   QR Code Generator — script.js
   Usa: qrcodejs (davidshimjs) — new QRCode(element, options)
   ============================================================ */

const input         = document.getElementById('qr-input');
const generateBtn   = document.getElementById('generate-btn');
const downloadBtn   = document.getElementById('download-btn');
const resultSection = document.getElementById('result-section');
const qrOutput      = document.getElementById('qr-output');
const errorMsg      = document.getElementById('error-msg');
const inputHint     = document.getElementById('input-hint');

// Última data URL gerada, usada para download
let currentDataURL = null;

/* ============================================================
   Utilitários de erro
   ============================================================ */
function showError(message) {
  input.classList.add('input-error');
  errorMsg.textContent = message;
  errorMsg.classList.add('visible');
  inputHint.style.opacity = '0';
}

function clearError() {
  input.classList.remove('input-error');
  errorMsg.classList.remove('visible');
  inputHint.style.opacity = '1';
}

/* ============================================================
   Geração do QR Code
   ============================================================ */
function generateQR() {
  const text = input.value.trim();

  if (!text) {
    showError('Por favor, insira algum conteúdo antes de gerar.');
    input.focus();
    return;
  }

  clearError();

  // Tamanho adaptado ao viewport
  const size = window.innerWidth < 480 ? 220 : 256;

  // Limpa QR Code anterior
  qrOutput.innerHTML = '';
  currentDataURL = null;

  // qrcodejs injeta um <canvas> (e um <img> de fallback) dentro do container
  new QRCode(qrOutput, {
    text:         text,
    width:        size,
    height:       size,
    colorDark:    '#313131',
    colorLight:   '#ffffff',
    correctLevel: QRCode.CorrectLevel.M,
  });

  // Aguarda o render (qrcodejs gera a img de forma assíncrona)
  setTimeout(() => {
    const canvas = qrOutput.querySelector('canvas');
    const img    = qrOutput.querySelector('img');

    // Prefere canvas para o download (mais fiel); usa img como fallback
    if (canvas) {
      currentDataURL = canvas.toDataURL('image/png');
    } else if (img && img.src) {
      currentDataURL = img.src;
    }

    // Exibe a seção de resultado com animação
    resultSection.classList.add('visible');

    // Rola suavemente até o resultado (útil em mobile)
    setTimeout(() => {
      resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 50);
  }, 100);
}

/* ============================================================
   Download da imagem
   ============================================================ */
function downloadQR() {
  if (!currentDataURL) return;

  const rawText  = input.value.trim();
  const safeName = rawText
    .replace(/https?:\/\//gi, '')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 40)
    || 'qrcode';

  const link    = document.createElement('a');
  link.download = `${safeName}.png`;
  link.href     = currentDataURL;
  link.click();
}

/* ============================================================
   Event Listeners
   ============================================================ */
generateBtn.addEventListener('click', generateQR);

input.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') generateQR();
});

input.addEventListener('input', function () {
  if (input.value.trim()) clearError();
});

downloadBtn.addEventListener('click', downloadQR);
