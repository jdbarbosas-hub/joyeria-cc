export const HTML = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>Joyería Command Center</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{
  --bg:#FAF8F5;--card:#FFFFFF;--border:#E8E4DF;--text:#2D2A26;--text2:#7A7570;--text3:#B0AAA3;
  --gold:#C8A96E;--gold-light:#F5EFE3;--gold-dark:#A88B4A;
  --green:#22C55E;--green-light:#F0FDF4;--red:#EF4444;--red-light:#FEF2F2;
  --shadow:0 2px 12px rgba(0,0,0,.06);--radius:12px;
}
html,body{height:100%;overflow:hidden}
body{font-family:'Segoe UI',system-ui,sans-serif;background:var(--bg);color:var(--text)}

/* ============ LAYOUT ============ */
.shell{display:flex;height:100vh}

/* Nav sidebar */
.nav{width:220px;background:linear-gradient(180deg,#2D2A26 0%,#3D3A36 100%);color:#fff;display:flex;flex-direction:column;flex-shrink:0}
.nav-brand{padding:20px 16px;border-bottom:1px solid rgba(255,255,255,.1)}
.nav-brand h1{font-size:16px;font-weight:600;color:var(--gold);display:flex;align-items:center;gap:8px}
.nav-brand h1 svg{width:20px;height:20px;fill:var(--gold)}
.nav-brand p{font-size:11px;color:rgba(255,255,255,.5);margin-top:4px}

.nav-items{flex:1;padding:12px 8px}
.nav-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:8px;cursor:pointer;font-size:14px;color:rgba(255,255,255,.7);transition:all .15s;margin-bottom:2px}
.nav-item:hover{background:rgba(255,255,255,.08);color:#fff}
.nav-item.active{background:rgba(200,169,110,.2);color:var(--gold)}
.nav-item svg{width:18px;height:18px;fill:currentColor;flex-shrink:0}

.nav-footer{padding:12px 16px;border-top:1px solid rgba(255,255,255,.1);font-size:11px;color:rgba(255,255,255,.3)}

/* Main content */
.main{flex:1;display:flex;flex-direction:column;overflow:hidden}
.main-header{padding:16px 24px;background:var(--card);border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px}
.main-header h2{font-size:18px;font-weight:600}
.main-body{flex:1;overflow-y:auto;padding:24px}

/* Page visibility */
.page{display:none}
.page.active{display:block}

/* ============ BUTTONS ============ */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 20px;border:none;border-radius:8px;font-size:14px;font-weight:500;cursor:pointer;transition:all .2s;font-family:inherit}
.btn-primary{background:var(--gold);color:#fff}
.btn-primary:hover{background:var(--gold-dark)}
.btn-primary:disabled{background:#ccc;cursor:not-allowed}
.btn-secondary{background:var(--gold-light);color:var(--gold-dark);border:1px solid var(--border)}
.btn-secondary:hover{background:#EDE5D3}
.btn-outline{background:transparent;color:var(--text);border:1px solid var(--border)}
.btn-outline:hover{background:var(--gold-light)}
.btn-danger{background:var(--red-light);color:var(--red);border:1px solid #FECACA}
.btn-sm{padding:6px 12px;font-size:12px}
.btn-lg{padding:14px 28px;font-size:16px}
.btn-block{width:100%}
.btn-icon{width:36px;height:36px;padding:0;border-radius:8px}

/* ============ FORMS ============ */
.form-group{margin-bottom:16px}
.form-group label{display:block;font-size:13px;font-weight:500;margin-bottom:6px;color:var(--text)}
.form-group input,.form-group textarea,.form-group select{width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:8px;font-size:14px;font-family:inherit;background:var(--card);color:var(--text);transition:border-color .2s}
.form-group input:focus,.form-group textarea:focus{outline:none;border-color:var(--gold)}
.form-hint{font-size:12px;color:var(--text2);margin-top:4px}

/* ============ CARDS ============ */
.card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:20px;box-shadow:var(--shadow)}

/* ============ FOTO STUDIO ============ */
.studio-layout{display:flex;gap:24px;height:calc(100vh - 130px)}
.studio-canvas{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}
.studio-panel{width:300px;overflow-y:auto;display:flex;flex-direction:column;gap:12px}

.upload-zone{border:3px dashed var(--border);border-radius:16px;padding:48px 32px;text-align:center;cursor:pointer;transition:all .3s;background:var(--card);width:100%;max-width:500px}
.upload-zone:hover{border-color:var(--gold);background:var(--gold-light)}
.upload-zone svg{width:56px;height:56px;fill:var(--gold);margin-bottom:12px}
.upload-zone h2{font-size:18px;margin-bottom:6px}
.upload-zone p{color:var(--text2);font-size:13px}

.canvas-container{position:relative;display:flex;align-items:center;justify-content:center;flex:1;width:100%}
.canvas-container canvas{max-width:100%;max-height:100%;border-radius:8px;box-shadow:var(--shadow)}

.canvas-toolbar{display:flex;gap:6px;padding:8px 0;flex-wrap:wrap;justify-content:center}

/* Panel sections */
.panel-section{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:16px}
.panel-section h3{font-size:13px;text-transform:uppercase;letter-spacing:.8px;color:var(--text2);margin-bottom:12px;display:flex;align-items:center;gap:6px}

/* Sliders */
.slider-row{margin-bottom:10px}
.slider-row .slider-label{display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px}
.slider-row .slider-label span{color:var(--text2)}
input[type=range]{width:100%;height:5px;-webkit-appearance:none;background:var(--border);border-radius:3px;outline:none}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:var(--gold);cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.2)}

/* Presets */
.preset-grid{display:flex;gap:6px;flex-wrap:wrap}
.preset-btn{padding:6px 10px;border:1px solid var(--border);border-radius:6px;font-size:11px;cursor:pointer;background:var(--card);transition:all .15s;white-space:nowrap}
.preset-btn:hover{border-color:var(--gold);background:var(--gold-light)}

/* Background options */
.bg-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.bg-opt{aspect-ratio:1;border-radius:8px;border:2px solid var(--border);cursor:pointer;transition:all .15s;overflow:hidden}
.bg-opt:hover{border-color:var(--gold)}
.bg-opt.active{border-color:var(--gold);box-shadow:0 0 0 2px var(--gold-light)}
.bg-opt.checker{background:repeating-conic-gradient(#ddd 0% 25%,#fff 0% 50%) 50%/10px 10px}

/* Size options */
.size-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}
.size-opt{padding:8px;border:2px solid var(--border);border-radius:8px;cursor:pointer;text-align:center;font-size:12px;transition:all .15s;background:var(--card)}
.size-opt:hover{border-color:var(--gold)}
.size-opt.active{border-color:var(--gold);background:var(--gold-light)}
.size-opt strong{display:block;font-size:14px}

/* SEO Panel */
.seo-result{background:var(--gold-light);border-radius:8px;padding:12px;margin-top:8px}
.seo-result h4{font-size:12px;text-transform:uppercase;color:var(--gold-dark);margin-bottom:4px}
.seo-result p,.seo-result textarea{font-size:13px;color:var(--text);line-height:1.5}
.seo-result textarea{width:100%;border:1px solid var(--border);border-radius:6px;padding:8px;resize:vertical;min-height:60px;font-family:inherit;font-size:12px;background:#fff}
.seo-copy{font-size:11px;color:var(--gold-dark);cursor:pointer;float:right}
.seo-copy:hover{text-decoration:underline}

/* ============ GALLERY ============ */
.gallery-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:16px}
.gallery-item{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;cursor:pointer;transition:all .2s}
.gallery-item:hover{box-shadow:0 4px 20px rgba(0,0,0,.1);transform:translateY(-2px)}
.gallery-item img{width:100%;aspect-ratio:1;object-fit:cover}
.gallery-item .gallery-meta{padding:10px}
.gallery-item .gallery-meta h4{font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gallery-item .gallery-meta p{font-size:11px;color:var(--text2)}
.gallery-empty{text-align:center;padding:60px 24px;color:var(--text2)}
.gallery-empty svg{width:48px;height:48px;fill:var(--border);margin-bottom:12px}

/* ============ SETTINGS ============ */
.settings-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;max-width:800px}
.settings-grid .card h3{font-size:15px;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--border)}

/* ============ LOADING ============ */
.loading-overlay{position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:1000;color:#fff;gap:16px}
.loading-overlay.hidden{display:none}
.spinner{width:40px;height:40px;border:3px solid rgba(255,255,255,.3);border-top-color:var(--gold);border-radius:50%;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.loading-overlay p{font-size:15px;text-align:center;max-width:300px}
.progress-bar{width:200px;height:5px;background:rgba(255,255,255,.2);border-radius:3px;overflow:hidden}
.progress-fill{height:100%;background:var(--gold);border-radius:3px;transition:width .3s;width:0%}

/* ============ TOAST ============ */
.toast{position:fixed;bottom:20px;right:20px;background:#2D2A26;color:#fff;padding:12px 20px;border-radius:10px;font-size:14px;z-index:999;opacity:0;transition:opacity .3s;pointer-events:none;max-width:350px}
.toast.show{opacity:1}

/* ============ MODAL ============ */
.modal-overlay{position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.5);z-index:900;display:flex;align-items:center;justify-content:center}
.modal-overlay.hidden{display:none}
.modal{background:var(--card);border-radius:16px;padding:24px;max-width:600px;width:90%;max-height:80vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,.3)}
.modal h3{font-size:18px;margin-bottom:16px}

/* ============ RESPONSIVE ============ */
@media(max-width:900px){
  .nav{width:60px}
  .nav-brand p,.nav-item span,.nav-footer{display:none}
  .nav-brand h1{justify-content:center}
  .nav-brand h1 span{display:none}
  .nav-item{justify-content:center;padding:10px}
  .studio-layout{flex-direction:column;height:auto}
  .studio-panel{width:100%;overflow-y:visible}
  .studio-canvas{min-height:40vh}
  .settings-grid{grid-template-columns:1fr}
}
@media(max-width:600px){
  .nav{position:fixed;bottom:0;left:0;right:0;width:100%;height:56px;flex-direction:row;z-index:100}
  .nav-brand{display:none}
  .nav-items{display:flex;padding:0;gap:0}
  .nav-item{flex:1;flex-direction:column;padding:8px 4px;font-size:10px;gap:2px;border-radius:0;margin:0}
  .nav-item svg{width:20px;height:20px}
  .nav-footer{display:none}
  .main{padding-bottom:56px}
  .main-body{padding:12px}
  .studio-layout{height:auto}
  .gallery-grid{grid-template-columns:repeat(2,1fr);gap:8px}
}
</style>
</head>
<body>

<div class="shell">
  <!-- Navigation -->
  <nav class="nav">
    <div class="nav-brand">
      <h1>
        <svg viewBox="0 0 24 24"><path d="M12 2L9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61z"/></svg>
        <span id="navBrandName">Joyería</span>
      </h1>
      <p>Command Center</p>
    </div>
    <div class="nav-items">
      <div class="nav-item active" onclick="showPage('studio')">
        <svg viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
        <span>Foto Studio</span>
      </div>
      <div class="nav-item" onclick="showPage('gallery')">
        <svg viewBox="0 0 24 24"><path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4l2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z"/></svg>
        <span>Galería</span>
      </div>
      <div class="nav-item" onclick="showPage('settings')">
        <svg viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.49.49 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1115.6 12 3.6 3.6 0 0112 15.6z"/></svg>
        <span>Settings</span>
      </div>
    </div>
    <div class="nav-footer">v1.0</div>
  </nav>

  <!-- Main Content -->
  <div class="main">
    <!-- ============ FOTO STUDIO ============ -->
    <div class="page active" id="page-studio">
      <div class="main-header">
        <h2>📸 Foto Studio</h2>
        <div style="margin-left:auto;display:flex;gap:8px">
          <button class="btn btn-outline btn-sm" onclick="resetStudio()" id="btnNewPhoto" style="display:none">+ Nueva Foto</button>
        </div>
      </div>
      <div class="main-body" style="padding:16px;overflow:hidden">
        <div class="studio-layout">
          <!-- Canvas area -->
          <div class="studio-canvas">
            <!-- Upload zone -->
            <div class="upload-zone" id="uploadZone" onclick="document.getElementById('fileInput').click()">
              <svg viewBox="0 0 24 24"><path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z"/></svg>
              <h2>Sube tu foto</h2>
              <p>Toca aquí o arrastra la imagen</p>
              <p style="margin-top:8px;font-size:12px;color:var(--gold)">JPG, PNG — celular o computadora</p>
              <input type="file" id="fileInput" accept="image/*" capture="environment" style="display:none">
            </div>

            <!-- Canvas -->
            <div class="canvas-container" id="canvasContainer" style="display:none">
              <canvas id="mainCanvas"></canvas>
            </div>
            <div class="canvas-toolbar" id="canvasToolbar" style="display:none">
              <button class="btn btn-outline btn-sm" onclick="zoomCanvas(-1)">-</button>
              <button class="btn btn-outline btn-sm" onclick="zoomCanvas(0)">Ajustar</button>
              <button class="btn btn-outline btn-sm" onclick="zoomCanvas(1)">+</button>
              <button class="btn btn-outline btn-sm" onclick="rotateImg()">↻ Rotar</button>
              <button class="btn btn-outline btn-sm" onclick="flipImg()">↔ Voltear</button>
            </div>
          </div>

          <!-- Right panel -->
          <div class="studio-panel" id="studioPanel" style="display:none">

            <!-- PRESETS -->
            <div class="panel-section">
              <h3>✨ Mejora Rápida</h3>
              <div class="preset-grid">
                <button class="preset-btn" onclick="applyPreset('auto')">✨ Auto</button>
                <button class="preset-btn" onclick="applyPreset('jewelry')">💎 Joyería</button>
                <button class="preset-btn" onclick="applyPreset('bright')">☀️ Brillante</button>
                <button class="preset-btn" onclick="applyPreset('warm')">🌅 Cálido</button>
                <button class="preset-btn" onclick="applyPreset('cool')">❄️ Frío</button>
                <button class="preset-btn" onclick="applyPreset('reset')">↩ Original</button>
              </div>
            </div>

            <!-- FILTERS -->
            <div class="panel-section">
              <h3>🎨 Ajustes</h3>
              <div class="slider-row"><div class="slider-label">Brillo <span id="vBright">0</span></div><input type="range" id="sBright" min="-100" max="100" value="0" oninput="updateSlider()"></div>
              <div class="slider-row"><div class="slider-label">Contraste <span id="vContrast">0</span></div><input type="range" id="sContrast" min="-100" max="100" value="0" oninput="updateSlider()"></div>
              <div class="slider-row"><div class="slider-label">Saturación <span id="vSat">0</span></div><input type="range" id="sSat" min="-100" max="100" value="0" oninput="updateSlider()"></div>
              <div class="slider-row"><div class="slider-label">Nitidez <span id="vSharp">0</span></div><input type="range" id="sSharp" min="0" max="100" value="0" oninput="updateSlider()"></div>
              <div class="slider-row"><div class="slider-label">Calidez <span id="vWarm">0</span></div><input type="range" id="sWarm" min="-50" max="50" value="0" oninput="updateSlider()"></div>
              <div class="slider-row"><div class="slider-label">Viñeta <span id="vVig">0</span></div><input type="range" id="sVig" min="0" max="100" value="0" oninput="updateSlider()"></div>
            </div>

            <!-- BACKGROUND -->
            <div class="panel-section">
              <h3>🖼️ Fondo</h3>
              <button class="btn btn-secondary btn-block btn-sm" onclick="removeBg()" id="btnRemoveBg" style="margin-bottom:10px">
                ✂️ Quitar Fondo (IA)
              </button>
              <div class="bg-grid">
                <div class="bg-opt checker active" onclick="setBg('none')" title="Transparente"></div>
                <div class="bg-opt" style="background:#FFFFFF" onclick="setBg('#FFFFFF')" title="Blanco"></div>
                <div class="bg-opt" style="background:#F5F5F5" onclick="setBg('#F5F5F5')" title="Gris"></div>
                <div class="bg-opt" style="background:#1A1A1A" onclick="setBg('#1A1A1A')" title="Negro"></div>
                <div class="bg-opt" style="background:linear-gradient(135deg,#F5EFE3,#E8DFD0)" onclick="setBg('grad-cream')" title="Crema"></div>
                <div class="bg-opt" style="background:linear-gradient(135deg,#FDF2F8,#FCE7F3)" onclick="setBg('grad-pink')" title="Rosa"></div>
                <div class="bg-opt" style="background:linear-gradient(135deg,#2D2A26,#4A4540)" onclick="setBg('grad-dark')" title="Elegante"></div>
                <div class="bg-opt" style="background:linear-gradient(135deg,#C8A96E,#E8D5A8)" onclick="setBg('grad-gold')" title="Dorado"></div>
                <div class="bg-opt" style="background:linear-gradient(180deg,#fff,#f0f0f0)" onclick="setBg('grad-soft')" title="Suave"></div>
                <div class="bg-opt" style="background:var(--gold-light);display:flex;align-items:center;justify-content:center;font-size:14px;cursor:pointer" onclick="document.getElementById('bgColorPick').click()" title="Color">🎨</div>
              </div>
              <input type="color" id="bgColorPick" style="display:none" onchange="setBg(this.value)">
            </div>

            <!-- SIZE -->
            <div class="panel-section">
              <h3>📐 Tamaño</h3>
              <div class="size-grid">
                <div class="size-opt active" onclick="setSize('square')" data-size="square"><strong>1:1</strong>Feed</div>
                <div class="size-opt" onclick="setSize('portrait')" data-size="portrait"><strong>4:5</strong>Retrato</div>
                <div class="size-opt" onclick="setSize('story')" data-size="story"><strong>9:16</strong>Historia</div>
                <div class="size-opt" onclick="setSize('original')" data-size="original"><strong>Orig</strong>Tal cual</div>
              </div>
            </div>

            <!-- SEO -->
            <div class="panel-section">
              <h3>🔍 SEO & Texto</h3>
              <button class="btn btn-secondary btn-block btn-sm" onclick="generateSEO()" id="btnSEO" style="margin-bottom:8px">
                🤖 Generar Descripción + Hashtags
              </button>
              <div id="seoResults" style="display:none">
                <div class="seo-result" style="margin-bottom:8px">
                  <h4>Descripción Instagram <span class="seo-copy" onclick="copyText('seoDesc')">Copiar</span></h4>
                  <textarea id="seoDesc" rows="3"></textarea>
                </div>
                <div class="seo-result" style="margin-bottom:8px">
                  <h4>Hashtags <span class="seo-copy" onclick="copyText('seoHash')">Copiar</span></h4>
                  <textarea id="seoHash" rows="2"></textarea>
                </div>
                <div class="seo-result" style="margin-bottom:8px">
                  <h4>Alt Text (SEO web) <span class="seo-copy" onclick="copyText('seoAlt')">Copiar</span></h4>
                  <textarea id="seoAlt" rows="1"></textarea>
                </div>
                <div class="seo-result">
                  <h4>Nombre Archivo</h4>
                  <input type="text" id="seoFilename" style="width:100%;padding:6px 8px;border:1px solid var(--border);border-radius:6px;font-size:12px">
                </div>
              </div>
            </div>

            <!-- ACTIONS -->
            <div class="panel-section">
              <h3>📥 Descargar</h3>
              <button class="btn btn-primary btn-block" onclick="downloadImg('jpg')" style="margin-bottom:8px">
                📥 Descargar JPG (Instagram)
              </button>
              <button class="btn btn-secondary btn-block btn-sm" onclick="downloadImg('png')" style="margin-bottom:8px">
                📥 Descargar PNG (transparencia)
              </button>
              <button class="btn btn-outline btn-block btn-sm" onclick="saveToGallery()">
                💾 Guardar en Galería
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>

    <!-- ============ GALLERY ============ -->
    <div class="page" id="page-gallery">
      <div class="main-header">
        <h2>🖼️ Galería</h2>
        <button class="btn btn-outline btn-sm" onclick="loadGallery()" style="margin-left:auto">↻ Actualizar</button>
      </div>
      <div class="main-body">
        <div class="gallery-grid" id="galleryGrid">
          <div class="gallery-empty" id="galleryEmpty">
            <svg viewBox="0 0 24 24"><path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4l2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z"/></svg>
            <h3>No hay fotos guardadas</h3>
            <p>Las fotos que guardes desde Foto Studio aparecerán aquí</p>
          </div>
        </div>
      </div>
    </div>

    <!-- ============ SETTINGS ============ -->
    <div class="page" id="page-settings">
      <div class="main-header">
        <h2>⚙️ Configuración</h2>
      </div>
      <div class="main-body">
        <div class="settings-grid">
          <div class="card">
            <h3>🤖 OpenAI API</h3>
            <div class="form-group">
              <label>API Key</label>
              <input type="password" id="setApiKey" placeholder="sk-...">
              <div class="form-hint">Necesaria para quitar fondos y generar texto SEO. <a href="https://platform.openai.com/api-keys" target="_blank" style="color:var(--gold)">Obtener API Key</a></div>
            </div>
            <div class="form-group">
              <label>Modelo para imágenes</label>
              <select id="setImgModel">
                <option value="gpt-image-1">GPT Image 1 (mejor calidad)</option>
                <option value="dall-e-2">DALL-E 2 (más rápido)</option>
              </select>
            </div>
          </div>
          <div class="card">
            <h3>🏪 Negocio</h3>
            <div class="form-group">
              <label>Nombre del Negocio</label>
              <input type="text" id="setBizName" placeholder="Mi Joyería">
              <div class="form-hint">Se usa para personalizar textos SEO y la app</div>
            </div>
            <div class="form-group">
              <label>PIN de Acceso (opcional)</label>
              <input type="password" id="setPin" placeholder="4 dígitos" maxlength="6">
              <div class="form-hint">Protege el acceso a la app. Dejar vacío = sin PIN</div>
            </div>
          </div>
          <div class="card" style="grid-column:1/-1">
            <h3>💾 Guardar</h3>
            <button class="btn btn-primary" onclick="saveSettings()">Guardar Configuración</button>
            <span id="settingsSaved" style="margin-left:12px;color:var(--green);font-size:13px;display:none">✓ Guardado</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- Loading overlay -->
<div class="loading-overlay hidden" id="loadingOverlay">
  <div class="spinner"></div>
  <p id="loadingText">Procesando...</p>
  <div class="progress-bar"><div class="progress-fill" id="progressFill"></div></div>
</div>

<!-- Toast -->
<div class="toast" id="toast"></div>

<!-- Gallery image modal -->
<div class="modal-overlay hidden" id="galleryModal" onclick="if(event.target===this)closeGalleryModal()">
  <div class="modal">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h3 id="modalTitle">Imagen</h3>
      <button class="btn btn-outline btn-sm" onclick="closeGalleryModal()">✕ Cerrar</button>
    </div>
    <img id="modalImg" style="width:100%;border-radius:8px;margin-bottom:12px">
    <div style="display:flex;gap:8px">
      <button class="btn btn-primary btn-sm" onclick="downloadGalleryImg()">📥 Descargar</button>
      <button class="btn btn-danger btn-sm" onclick="deleteGalleryImg()" style="margin-left:auto">🗑️ Eliminar</button>
    </div>
  </div>
</div>

<script>
// ============ STATE ============
const S = {
  img: null,           // original loaded image
  processed: null,     // after bg removal
  bgRemoved: false,
  bgValue: 'none',
  size: 'square',
  rotation: 0,
  flipped: false,
  zoom: 1,
  filters: { bright:0, contrast:0, sat:0, sharp:0, warm:0, vig:0 },
  settings: {},
  galleryModalKey: null,
};

const canvas = document.getElementById('mainCanvas');
const ctx = canvas.getContext('2d', { willReadFrequently: true });

// ============ INIT ============
(async function init() {
  try {
    const r = await fetch('/api/settings');
    if (r.ok) {
      const { settings } = await r.json();
      S.settings = settings || {};
      applySettings();
    }
  } catch(e) { /* offline or first run */ }
})();

function applySettings() {
  if (S.settings.businessName) {
    document.getElementById('navBrandName').textContent = S.settings.businessName;
    document.title = S.settings.businessName + ' - Command Center';
  }
  document.getElementById('setApiKey').value = S.settings.openaiKey || '';
  document.getElementById('setBizName').value = S.settings.businessName || '';
  document.getElementById('setPin').value = S.settings.pin || '';
  document.getElementById('setImgModel').value = S.settings.imgModel || 'gpt-image-1';
}

// ============ NAVIGATION ============
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-item')[['studio','gallery','settings'].indexOf(page)].classList.add('active');
  if (page === 'gallery') loadGallery();
}

// ============ FILE UPLOAD ============
const fileInput = document.getElementById('fileInput');
const uploadZone = document.getElementById('uploadZone');

fileInput.addEventListener('change', e => { if(e.target.files[0]) loadImage(e.target.files[0]); });

uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.style.borderColor='var(--gold)'; });
uploadZone.addEventListener('dragleave', e => { e.preventDefault(); uploadZone.style.borderColor=''; });
uploadZone.addEventListener('drop', e => {
  e.preventDefault(); uploadZone.style.borderColor='';
  if(e.dataTransfer.files[0]) loadImage(e.dataTransfer.files[0]);
});

function loadImage(file) {
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      S.img = img;
      S.processed = null;
      S.bgRemoved = false;
      S.rotation = 0;
      S.flipped = false;
      S.zoom = 1;
      resetFilters();
      showStudio();
      render();
      toast('Foto cargada — usa los ajustes para mejorarla');
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function showStudio() {
  uploadZone.style.display = 'none';
  document.getElementById('canvasContainer').style.display = 'flex';
  document.getElementById('canvasToolbar').style.display = 'flex';
  document.getElementById('studioPanel').style.display = 'flex';
  document.getElementById('btnNewPhoto').style.display = '';
}

function resetStudio() {
  S.img = null; S.processed = null; S.bgRemoved = false;
  S.rotation = 0; S.flipped = false; S.zoom = 1;
  resetFilters();
  uploadZone.style.display = '';
  document.getElementById('canvasContainer').style.display = 'none';
  document.getElementById('canvasToolbar').style.display = 'none';
  document.getElementById('studioPanel').style.display = 'none';
  document.getElementById('btnNewPhoto').style.display = 'none';
  document.getElementById('seoResults').style.display = 'none';
  fileInput.value = '';
}

// ============ RENDERING ============
const gradients = {
  'grad-cream': ['135deg','#F5EFE3','#E8DFD0'],
  'grad-pink': ['135deg','#FDF2F8','#FCE7F3'],
  'grad-dark': ['135deg','#2D2A26','#4A4540'],
  'grad-gold': ['135deg','#C8A96E','#E8D5A8'],
  'grad-soft': ['180deg','#ffffff','#f0f0f0'],
};

function render() {
  const img = S.processed || S.img;
  if (!img) return;
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;

  let w, h;
  switch(S.size) {
    case 'square': w = h = Math.max(iw, ih); break;
    case 'portrait': w = Math.max(iw, ih); h = w * 5/4; break;
    case 'story': w = Math.max(iw, ih); h = w * 16/9; break;
    default: w = iw; h = ih;
  }

  const maxDim = 2048;
  if (w > maxDim || h > maxDim) {
    const sc = maxDim / Math.max(w, h);
    w = Math.round(w * sc); h = Math.round(h * sc);
  }

  canvas.width = w; canvas.height = h;
  drawBg(w, h);

  ctx.save();
  ctx.translate(w/2, h/2);
  ctx.rotate(S.rotation * Math.PI / 180);
  if (S.flipped) ctx.scale(-1, 1);
  const sc = Math.min(w/iw, h/ih) * 0.9;
  ctx.drawImage(img, -iw*sc/2, -ih*sc/2, iw*sc, ih*sc);
  ctx.restore();

  applyFilters(w, h);
}

function drawBg(w, h) {
  const bg = S.bgValue;
  if (bg === 'none') {
    const sz = 14;
    for (let y=0;y<h;y+=sz) for(let x=0;x<w;x+=sz) {
      ctx.fillStyle = ((x/sz+y/sz)%2===0)?'#fff':'#e0e0e0';
      ctx.fillRect(x,y,sz,sz);
    }
    return;
  }
  if (bg.startsWith('grad-')) {
    const [angle, c1, c2] = gradients[bg] || ['135deg','#fff','#eee'];
    const rad = parseInt(angle) * Math.PI / 180;
    const grad = ctx.createLinearGradient(
      w/2 - Math.cos(rad)*w/2, h/2 - Math.sin(rad)*h/2,
      w/2 + Math.cos(rad)*w/2, h/2 + Math.sin(rad)*h/2
    );
    grad.addColorStop(0, c1); grad.addColorStop(1, c2);
    ctx.fillStyle = grad; ctx.fillRect(0,0,w,h);
    return;
  }
  ctx.fillStyle = bg; ctx.fillRect(0,0,w,h);
}

function applyFilters(w, h) {
  const f = S.filters;
  if (!Object.values(f).some(v => v !== 0)) return;

  const id = ctx.getImageData(0, 0, w, h);
  const d = id.data;
  const br = f.bright/100, co = (f.contrast+100)/100, sa = (f.sat+100)/100, wa = f.warm/100;

  for (let i=0; i<d.length; i+=4) {
    let r=d[i], g=d[i+1], b=d[i+2];
    if(br!==0){r+=255*br;g+=255*br;b+=255*br}
    if(co!==1){r=(r-128)*co+128;g=(g-128)*co+128;b=(b-128)*co+128}
    if(sa!==1){const gr=.2126*r+.7152*g+.0722*b;r=gr+sa*(r-gr);g=gr+sa*(g-gr);b=gr+sa*(b-gr)}
    if(wa!==0){r+=wa*30;b-=wa*30}
    d[i]=Math.max(0,Math.min(255,r));
    d[i+1]=Math.max(0,Math.min(255,g));
    d[i+2]=Math.max(0,Math.min(255,b));
  }
  ctx.putImageData(id, 0, 0);

  if(f.sharp>0){
    const a=f.sharp/100;
    ctx.globalAlpha=a*.5;ctx.globalCompositeOperation='luminosity';
    ctx.filter='contrast('+(1+a)+') brightness('+(1+a*.1)+')';
    ctx.drawImage(canvas,0,0);ctx.filter='none';
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  }
  if(f.vig>0){
    const cx=w/2,cy=h/2,rad=Math.max(w,h)*.7;
    const gr=ctx.createRadialGradient(cx,cy,rad*.4,cx,cy,rad);
    gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,'+(f.vig/100*.7)+')');
    ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);
  }
}

// ============ SLIDER CONTROLS ============
function updateSlider() {
  const ids = ['Bright','Contrast','Sat','Sharp','Warm','Vig'];
  ids.forEach(id => {
    const val = parseInt(document.getElementById('s'+id).value);
    S.filters[id.toLowerCase() === 'contrast' ? 'contrast' : id.toLowerCase()] = val;
    document.getElementById('v'+id).textContent = val;
  });
  // Fix mapping
  S.filters.bright = parseInt(document.getElementById('sBright').value);
  S.filters.contrast = parseInt(document.getElementById('sContrast').value);
  S.filters.sat = parseInt(document.getElementById('sSat').value);
  S.filters.sharp = parseInt(document.getElementById('sSharp').value);
  S.filters.warm = parseInt(document.getElementById('sWarm').value);
  S.filters.vig = parseInt(document.getElementById('sVig').value);
  render();
}

function resetFilters() {
  Object.keys(S.filters).forEach(k => S.filters[k] = 0);
  ['sBright','sContrast','sSat','sSharp','sWarm','sVig'].forEach(id => {
    const el = document.getElementById(id); if(el) el.value = 0;
  });
  ['vBright','vContrast','vSat','vSharp','vWarm','vVig'].forEach(id => {
    const el = document.getElementById(id); if(el) el.textContent = '0';
  });
}

function applyPreset(name) {
  const presets = {
    auto:    {bright:10,contrast:15,sat:15,sharp:30,warm:5,vig:10},
    jewelry: {bright:5,contrast:20,sat:25,sharp:50,warm:-5,vig:15},
    bright:  {bright:20,contrast:10,sat:10,sharp:20,warm:0,vig:0},
    warm:    {bright:5,contrast:10,sat:15,sharp:15,warm:25,vig:20},
    cool:    {bright:5,contrast:15,sat:10,sharp:20,warm:-25,vig:10},
    reset:   {bright:0,contrast:0,sat:0,sharp:0,warm:0,vig:0},
  };
  const p = presets[name]; if(!p) return;
  Object.assign(S.filters, p);
  const map = {bright:'sBright',contrast:'sContrast',sat:'sSat',sharp:'sSharp',warm:'sWarm',vig:'sVig'};
  const vmap = {bright:'vBright',contrast:'vContrast',sat:'vSat',sharp:'vSharp',warm:'vWarm',vig:'vVig'};
  Object.entries(p).forEach(([k,v]) => {
    document.getElementById(map[k]).value = v;
    document.getElementById(vmap[k]).textContent = v;
  });
  render();
  toast(name==='reset' ? 'Filtros reiniciados' : 'Preset aplicado');
}

// ============ BACKGROUND ============
function setBg(val) {
  S.bgValue = val;
  document.querySelectorAll('.bg-opt').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.bg-opt').forEach(el => {
    const oc = el.getAttribute('onclick')||'';
    if(oc.includes("'"+val+"'")) el.classList.add('active');
  });
  render();
}

// ============ BACKGROUND REMOVAL (OpenAI) ============
async function removeBg() {
  if (!S.img) return;
  if (!S.settings.openaiKey) {
    toast('Primero configura tu API Key en Settings');
    showPage('settings');
    return;
  }

  const btn = document.getElementById('btnRemoveBg');
  btn.disabled = true;
  showLoading('Enviando foto a la IA para quitar fondo...', 20);

  try {
    // Convert image to base64
    const tmpC = document.createElement('canvas');
    const iw = S.img.naturalWidth||S.img.width, ih = S.img.naturalHeight||S.img.height;
    // Max 1024px for API efficiency
    const maxSide = 1024;
    const sc = Math.min(1, maxSide/Math.max(iw,ih));
    tmpC.width = Math.round(iw*sc); tmpC.height = Math.round(ih*sc);
    tmpC.getContext('2d').drawImage(S.img, 0, 0, tmpC.width, tmpC.height);
    const dataUrl = tmpC.toDataURL('image/png');

    updateLoading('Procesando con inteligencia artificial...', 50);

    const resp = await fetch('/api/remove-bg', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: dataUrl }),
    });

    const result = await resp.json();

    if (!result.ok) {
      throw new Error(result.error || 'Error al procesar');
    }

    updateLoading('Aplicando resultado...', 90);

    const img = new Image();
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = result.image;
    });

    S.processed = img;
    S.bgRemoved = true;
    render();
    hideLoading();
    toast('Fondo removido — ahora elige un nuevo fondo');
  } catch(err) {
    hideLoading();
    toast('Error: ' + err.message);
  }

  btn.disabled = false;
}

// ============ SEO GENERATION ============
async function generateSEO() {
  if (!S.img) return;
  if (!S.settings.openaiKey) {
    toast('Primero configura tu API Key en Settings');
    showPage('settings');
    return;
  }

  const btn = document.getElementById('btnSEO');
  btn.disabled = true;
  showLoading('Analizando producto y generando texto...', 30);

  try {
    // Get current canvas as image for analysis
    const tmpC = document.createElement('canvas');
    const iw = S.img.naturalWidth||S.img.width, ih = S.img.naturalHeight||S.img.height;
    const sc = Math.min(1, 512/Math.max(iw,ih));
    tmpC.width = Math.round(iw*sc); tmpC.height = Math.round(ih*sc);
    tmpC.getContext('2d').drawImage(S.img, 0, 0, tmpC.width, tmpC.height);
    const dataUrl = tmpC.toDataURL('image/jpeg', 0.7);

    updateLoading('Generando descripción, hashtags y SEO...', 60);

    const resp = await fetch('/api/seo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        image: dataUrl,
        businessName: S.settings.businessName || 'Joyería',
      }),
    });

    const result = await resp.json();
    if (!result.ok) throw new Error(result.error || 'Error');

    const seo = result.seo;
    document.getElementById('seoDesc').value = seo.description || '';
    document.getElementById('seoHash').value = seo.hashtags || '';
    document.getElementById('seoAlt').value = seo.altText || '';
    document.getElementById('seoFilename').value = seo.filename || 'producto';
    document.getElementById('seoResults').style.display = 'block';

    hideLoading();
    toast('Texto SEO generado — edítalo si quieres y copia');
  } catch(err) {
    hideLoading();
    toast('Error: ' + err.message);
  }

  btn.disabled = false;
}

function copyText(id) {
  const el = document.getElementById(id);
  el.select();
  document.execCommand('copy');
  toast('Copiado al portapapeles');
}

// ============ TRANSFORM ============
function rotateImg() { S.rotation = (S.rotation + 90) % 360; render(); }
function flipImg() { S.flipped = !S.flipped; render(); }
function zoomCanvas(dir) {
  if(dir===0) S.zoom=1;
  else S.zoom = Math.max(.3, Math.min(3, S.zoom + dir*.25));
  canvas.style.transform = 'scale('+S.zoom+')';
}

function setSize(size) {
  S.size = size;
  document.querySelectorAll('.size-opt').forEach(el => el.classList.toggle('active', el.dataset.size===size));
  render();
}

// ============ DOWNLOAD ============
function downloadImg(format) {
  if (!S.img) return;

  const img = S.processed || S.img;
  const iw = img.naturalWidth||img.width, ih = img.naturalHeight||img.height;

  let ew, eh;
  switch(S.size) {
    case 'square': ew=eh=1080; break;
    case 'portrait': ew=1080; eh=1350; break;
    case 'story': ew=1080; eh=1920; break;
    default: const r=Math.min(1080/iw,1080/ih); ew=Math.round(iw*r); eh=Math.round(ih*r);
  }

  const ec = document.createElement('canvas');
  ec.width = ew; ec.height = eh;
  const ectx = ec.getContext('2d');

  // Draw background
  const isTransparent = format==='png' && S.bgRemoved && S.bgValue==='none';
  if (!isTransparent) {
    // Temporarily draw bg on export canvas
    const origW = canvas.width, origH = canvas.height;
    canvas.width = ew; canvas.height = eh;
    drawBg(ew, eh);
    ectx.drawImage(canvas, 0, 0);
    canvas.width = origW; canvas.height = origH;
    render();
  }

  // Draw image
  ectx.save();
  ectx.translate(ew/2, eh/2);
  ectx.rotate(S.rotation * Math.PI / 180);
  if(S.flipped) ectx.scale(-1, 1);
  const sc = Math.min(ew/iw, eh/ih) * 0.9;
  ectx.drawImage(img, -iw*sc/2, -ih*sc/2, iw*sc, ih*sc);
  ectx.restore();

  // Apply filters to export
  if (Object.values(S.filters).some(v=>v!==0)) {
    const eid = ectx.getImageData(0,0,ew,eh);
    const d = eid.data;
    const f = S.filters;
    const br=f.bright/100, co=(f.contrast+100)/100, sa=(f.sat+100)/100, wa=f.warm/100;
    for(let i=0;i<d.length;i+=4){
      let r=d[i],g=d[i+1],b=d[i+2];
      if(br!==0){r+=255*br;g+=255*br;b+=255*br}
      if(co!==1){r=(r-128)*co+128;g=(g-128)*co+128;b=(b-128)*co+128}
      if(sa!==1){const gr=.2126*r+.7152*g+.0722*b;r=gr+sa*(r-gr);g=gr+sa*(g-gr);b=gr+sa*(b-gr)}
      if(wa!==0){r+=wa*30;b-=wa*30}
      d[i]=Math.max(0,Math.min(255,r));d[i+1]=Math.max(0,Math.min(255,g));d[i+2]=Math.max(0,Math.min(255,b));
    }
    ectx.putImageData(eid,0,0);
    if(f.vig>0){
      const cx=ew/2,cy=eh/2,rad=Math.max(ew,eh)*.7;
      const gr=ectx.createRadialGradient(cx,cy,rad*.4,cx,cy,rad);
      gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,'+(f.vig/100*.7)+')');
      ectx.fillStyle=gr;ectx.fillRect(0,0,ew,eh);
    }
  }

  const fname = document.getElementById('seoFilename')?.value || 'joyeria-foto';
  const mime = format==='png' ? 'image/png' : 'image/jpeg';
  const ext = format==='png' ? 'png' : 'jpg';

  ec.toBlob(blob => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = fname + '.' + ext;
    a.click(); URL.revokeObjectURL(url);
    toast('Imagen descargada — lista para Instagram');
  }, mime, format==='png' ? undefined : 0.95);
}

// ============ GALLERY ============
async function saveToGallery() {
  if (!S.img) return;

  showLoading('Guardando en galería...', 50);

  try {
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    const fname = document.getElementById('seoFilename')?.value || ('foto-' + Date.now());
    const meta = {
      title: document.getElementById('seoAlt')?.value || fname,
      date: new Date().toISOString(),
    };

    const resp = await fetch('/api/gallery', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: dataUrl, filename: fname, metadata: meta }),
    });

    const result = await resp.json();
    if (!result.ok) throw new Error(result.error || 'Error');

    hideLoading();
    toast('Foto guardada en la galería');
  } catch(err) {
    hideLoading();
    toast('Error: ' + err.message);
  }
}

async function loadGallery() {
  const grid = document.getElementById('galleryGrid');
  const empty = document.getElementById('galleryEmpty');

  try {
    const resp = await fetch('/api/gallery');
    const { items } = await resp.json();

    if (!items || items.length === 0) {
      empty.style.display = '';
      return;
    }

    empty.style.display = 'none';
    grid.innerHTML = items.map(item => {
      const name = item.name.replace(/\\.[^.]+$/, '');
      const date = item.uploaded ? new Date(item.uploaded).toLocaleDateString('es') : '';
      return '<div class="gallery-item" onclick="openGalleryImg(\\''+item.key.replace('gallery/','')+'\\')">' +
        '<img src="/img/'+item.key+'" loading="lazy">' +
        '<div class="gallery-meta"><h4>'+name+'</h4><p>'+date+'</p></div></div>';
    }).join('');
  } catch(e) {
    grid.innerHTML = '<div class="gallery-empty"><p>Error cargando galería</p></div>';
  }
}

function openGalleryImg(key) {
  S.galleryModalKey = key;
  document.getElementById('modalTitle').textContent = key.replace(/\\.[^.]+$/, '');
  document.getElementById('modalImg').src = '/img/gallery/' + key;
  document.getElementById('galleryModal').classList.remove('hidden');
}

function closeGalleryModal() {
  document.getElementById('galleryModal').classList.add('hidden');
}

function downloadGalleryImg() {
  const a = document.createElement('a');
  a.href = '/img/gallery/' + S.galleryModalKey;
  a.download = S.galleryModalKey;
  a.click();
}

async function deleteGalleryImg() {
  if (!confirm('¿Eliminar esta foto?')) return;
  try {
    await fetch('/api/gallery/' + S.galleryModalKey, { method: 'DELETE' });
    closeGalleryModal();
    loadGallery();
    toast('Foto eliminada');
  } catch(e) {
    toast('Error al eliminar');
  }
}

// ============ SETTINGS ============
async function saveSettings() {
  const settings = {
    openaiKey: document.getElementById('setApiKey').value.trim(),
    businessName: document.getElementById('setBizName').value.trim(),
    pin: document.getElementById('setPin').value.trim(),
    imgModel: document.getElementById('setImgModel').value,
  };

  try {
    const resp = await fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
    const result = await resp.json();
    if (result.ok) {
      S.settings = result.settings;
      applySettings();
      const saved = document.getElementById('settingsSaved');
      saved.style.display = 'inline';
      setTimeout(() => saved.style.display = 'none', 3000);
      toast('Configuración guardada');
    }
  } catch(e) {
    toast('Error al guardar');
  }
}

// ============ UTILS ============
function showLoading(text, pct) {
  document.getElementById('loadingOverlay').classList.remove('hidden');
  document.getElementById('loadingText').textContent = text;
  document.getElementById('progressFill').style.width = pct+'%';
}
function updateLoading(text, pct) {
  document.getElementById('loadingText').textContent = text;
  document.getElementById('progressFill').style.width = pct+'%';
}
function hideLoading() {
  document.getElementById('loadingOverlay').classList.add('hidden');
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 3000);
}
</script>
</body>
</html>`;
