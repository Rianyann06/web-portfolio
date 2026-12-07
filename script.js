/* ==========================================================================
   INTERACTIVE LOGIC - MUHAMMAD FAKHRUL HIZRIAN PORTFOLIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initTypingEffect();
  initBackgroundCanvas();
  initTiltCard();
  initScrollEffects();
  initSundaneseCanvas();
  updateMLModel();
});

/* --------------------------------------------------------------------------
   0. iOS APPEARANCE TOGGLE (LIGHT / DARK)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const iconEl = document.getElementById('theme-icon');
  const savedTheme = localStorage.getItem('ios-theme');

  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (iconEl) {
      iconEl.classList.remove('fa-moon');
      iconEl.classList.add('fa-sun');
    }
  }

  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('ios-theme', 'light');
      if (iconEl) {
        iconEl.classList.remove('fa-sun');
        iconEl.classList.add('fa-moon');
      }
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('ios-theme', 'dark');
      if (iconEl) {
        iconEl.classList.remove('fa-moon');
        iconEl.classList.add('fa-sun');
      }
    }
    updateMLModel();
  });
}

/* --------------------------------------------------------------------------
   1. TYPING EFFECT
   -------------------------------------------------------------------------- */
function initTypingEffect() {
  const roles = [
    "Data Analyst Intern @ BSI",
    "Backend & Web Developer",
    "Machine Learning & CV Engineer",
    "Telkom University Graduate (3.64 GPA)"
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const targetEl = document.getElementById('typing-text');

  if (!targetEl) return;

  function type() {
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      targetEl.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
    } else {
      targetEl.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
    }

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === currentRole.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      delay = 500;
    }

    setTimeout(type, delay);
  }

  type();
}

/* --------------------------------------------------------------------------
   2. iOS SOFT FLOATING BOKEH BACKGROUND CANVAS
   -------------------------------------------------------------------------- */
function initBackgroundCanvas() {
  const canvas = document.getElementById('canvas-bg');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const palette = [
    [0, 122, 255],   // iOS Blue
    [88, 86, 214],   // iOS Indigo
    [90, 200, 250],  // iOS Sky
    [52, 199, 89]    // iOS Green
  ];

  const orbs = [];
  const orbCount = Math.min(Math.floor(width / 110), 14);

  for (let i = 0; i < orbCount; i++) {
    const rgb = palette[i % palette.length];
    orbs.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      radius: Math.random() * 55 + 35,
      rgb,
      alpha: Math.random() * 0.055 + 0.025
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    for (let i = 0; i < orbs.length; i++) {
      const o = orbs[i];
      o.x += o.vx;
      o.y += o.vy;

      if (o.x < -o.radius) o.x = width + o.radius;
      if (o.x > width + o.radius) o.x = -o.radius;
      if (o.y < -o.radius) o.y = height + o.radius;
      if (o.y > height + o.radius) o.y = -o.radius;

      const opacity = isDark ? o.alpha * 1.45 : o.alpha;
      const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.radius);
      grad.addColorStop(0, `rgba(${o.rgb[0]}, ${o.rgb[1]}, ${o.rgb[2]}, ${opacity})`);
      grad.addColorStop(1, `rgba(${o.rgb[0]}, ${o.rgb[1]}, ${o.rgb[2]}, 0)`);

      ctx.beginPath();
      ctx.arc(o.x, o.y, o.radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    }

    requestAnimationFrame(draw);
  }

  draw();
}

/* --------------------------------------------------------------------------
   3. 3D TILT CARD INTERACTION
   -------------------------------------------------------------------------- */
function initTiltCard() {
  const card = document.getElementById('tilt-card');
  if (!card) return;

  const container = card.parentElement;

  container.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotateX = (-y / (rect.height / 2)) * 12;
    const rotateY = (x / (rect.width / 2)) * 12;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  container.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
}

/* --------------------------------------------------------------------------
   4. SCROLL EFFECTS & NAVBAR HIGH LIGHTING
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksWrap = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  if (mobileToggle && navLinksWrap) {
    mobileToggle.addEventListener('click', () => {
      navLinksWrap.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksWrap.classList.remove('active');
      });
    });
  }
}

/* --------------------------------------------------------------------------
   5. INTERACTIVE DEMO: YOLO SUNDANESE SCRIPT DETECTOR (REAL IMAGES + BBOX)
   -------------------------------------------------------------------------- */
const sundaneseSamples = {
  ka: { name: 'Aksara "Ka"', bbox: [50, 40, 200, 220], conf: '0.96', map: '95.4%', prec: '96.1%', rec: '94.8%' },
  na: { name: 'Aksara "Na"', bbox: [60, 50, 190, 210], conf: '0.94', map: '94.2%', prec: '95.0%', rec: '93.5%' },
  ca: { name: 'Aksara "Ca"', bbox: [45, 55, 210, 200], conf: '0.97', map: '96.0%', prec: '96.5%', rec: '95.2%' },
  ra: { name: 'Aksara "Ra"', bbox: [55, 45, 195, 215], conf: '0.95', map: '94.8%', prec: '95.2%', rec: '93.7%' }
};

let currentSampleKey = 'ka';

const kaImage = new Image();
kaImage.src = 'aksara_ka.png';
kaImage.onload = () => {
  if (currentSampleKey === 'ka') drawSundaneseSample('ka');
};

const naImage = new Image();
naImage.src = 'aksara_na.png';
naImage.onload = () => {
  if (currentSampleKey === 'na') drawSundaneseSample('na');
};

function initSundaneseCanvas() {
  drawSundaneseSample('ka');
}

const caImage = new Image();
caImage.src = 'aksara_ca.png';
caImage.onload = () => {
  if (currentSampleKey === 'ca') drawSundaneseSample('ca');
}

const raImage = new Image();
raImage.src = 'aksara_ra.png';
raImage.onload = () => {
  if (currentSampleKey === 'ra') drawSundaneseSample('ra');
}

function loadSundaneseSample(key) {
  currentSampleKey = key;
  document.querySelectorAll('.sample-btn').forEach(btn => btn.classList.remove('active'));
  if (event && event.target) {
    event.target.classList.add('active');
  }

  const data = sundaneseSamples[key];
  document.getElementById('mAP-val').textContent = data.map;
  document.getElementById('prec-val').textContent = data.prec;
  document.getElementById('rec-val').textContent = data.rec;

  drawSundaneseSample(key);
}

function drawSundaneseSample(key) {
  const canvas = document.getElementById('sundanese-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const parent = canvas.parentElement;
  canvas.width = parent.clientWidth || 400;
  canvas.height = parent.clientHeight || 320;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cx = canvas.width / 2;
  const cy = canvas.height / 2;

  let targetImg = null;
  let labelStr = '';
  let confStr = '';

  if (key === 'ka' && kaImage.complete && kaImage.naturalWidth !== 0) {
    targetImg = kaImage;
    labelStr = 'Aksara "Ka"';
    confStr = '0.96';
  }
  else if (key === 'na' && naImage.complete && naImage.naturalWidth !== 0) {
    targetImg = naImage;
    labelStr = 'Aksara "Na"';
    confStr = '0.94';
  }
  else if (key === 'ca' && caImage.complete && caImage.naturalWidth !== 0) {
    targetImg = caImage;
    labelStr = 'Aksara "Ca"';
    confStr = '0.97';
  }
  else if (key === 'ra' && raImage.complete && raImage.naturalWidth !== 0) {
    targetImg = raImage;
    labelStr = 'Aksara "Ra"';
    confStr = '0.95';
  }

  if (targetImg) {
    // Fill white background for paper texture
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const imgAspect = targetImg.naturalWidth / targetImg.naturalHeight;
    const drawHeight = Math.min(canvas.height - 40, 240);
    const drawWidth = drawHeight * imgAspect;

    const ix = cx - drawWidth / 2;
    const iy = cy - drawHeight / 2;

    ctx.drawImage(targetImg, ix, iy, drawWidth, drawHeight);

    // Precise YOLO Bounding Box
    const bx = ix + 10;
    const by = iy + 15;
    const bw = drawWidth - 20;
    const bh = drawHeight - 30;

    ctx.save();
    ctx.strokeStyle = '#007aff';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(bx, by, bw, bh);

    // Corner accents
    ctx.strokeStyle = '#5856d6';
    ctx.lineWidth = 3.5;
    const corner = 12;
    ctx.beginPath(); ctx.moveTo(bx, by + corner); ctx.lineTo(bx, by); ctx.lineTo(bx + corner, by); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx + bw - corner, by); ctx.lineTo(bx + bw, by); ctx.lineTo(bx + bw, by + corner); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx, by + bh - corner); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + corner, by + bh); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx + bw - corner, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by + bh - corner); ctx.stroke();

    // YOLO Label Tag Overlay
    const labelText = `YOLOv11: ${labelStr} (${confStr})`;
    ctx.font = '600 12px -apple-system, BlinkMacSystemFont, "SF Mono", monospace';
    const textWidth = ctx.measureText(labelText).width;

    ctx.fillStyle = '#007aff';
    ctx.fillRect(bx, by - 26, textWidth + 16, 26);

    ctx.fillStyle = '#ffffff';
    ctx.fillText(labelText, bx + 8, by - 9);
    ctx.restore();
  } else {
    // Vector fallback for other glyphs (Ca, Ra)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 30) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 30) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    ctx.save();
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    if (key === 'ca') {
      ctx.moveTo(cx - 50, cy - 50); ctx.lineTo(cx + 50, cy - 50);
      ctx.lineTo(cx - 20, cy + 40); ctx.lineTo(cx + 40, cy + 40);
    } else { // 'ra'
      ctx.moveTo(cx - 50, cy + 40); ctx.lineTo(cx, cy - 50); ctx.lineTo(cx + 50, cy + 40);
      ctx.moveTo(cx - 30, cy); ctx.lineTo(cx + 30, cy);
    }
    ctx.stroke();
    ctx.restore();

    const data = sundaneseSamples[key];
    const bx = cx - 80;
    const by = cy - 75;
    const bw = 160;
    const bh = 150;

    ctx.save();
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(bx, by, bw, bh);

    const labelText = `YOLOv11: ${data.name} (${data.conf})`;
    ctx.font = 'bold 12px "Fira Code", monospace';
    const textWidth = ctx.measureText(labelText).width;

    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(bx, by - 26, textWidth + 14, 26);

    ctx.fillStyle = '#07090e';
    ctx.fillText(labelText, bx + 7, by - 8);
    ctx.restore();
  }
}

function switchDemoTab(tabId, btnEl) {
  document.querySelectorAll('.demo-tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.demo-panel').forEach(panel => panel.classList.remove('active'));

  btnEl.classList.add('active');
  document.getElementById(tabId).classList.add('active');

  if (tabId === 'yolo-tab') {
    setTimeout(initSundaneseCanvas, 50);
  }
}

/* --------------------------------------------------------------------------
   6. INTERACTIVE DEMO: ML HEART DISEASE PREDICTOR
   -------------------------------------------------------------------------- */
function updateMLModel() {
  const age = parseInt(document.getElementById('input-age').value);
  const hr = parseInt(document.getElementById('input-hr').value);
  const chol = parseInt(document.getElementById('input-chol').value);
  const trestbps = parseInt(document.getElementById('input-trestbps').value);

  document.getElementById('val-age').textContent = age + ' Tahun';
  document.getElementById('val-hr').textContent = hr + ' bpm';
  document.getElementById('val-chol').textContent = chol + ' mg/dl';
  document.getElementById('val-trestbps').textContent = trestbps + ' mm Hg';

  // Logistic Regression Formula Simulation based on Heart Disease factors
  let logit = -4.5 + (age * 0.045) + (chol * 0.006) + (trestbps * 0.018) - (hr * 0.022);
  let probability = 1 / (1 + Math.exp(-logit));
  let riskPercent = Math.round(probability * 100);

  riskPercent = Math.max(5, Math.min(95, riskPercent));

  document.getElementById('risk-percent').textContent = riskPercent + '%';

  const gauge = document.getElementById('risk-gauge');
  const verdict = document.getElementById('risk-verdict');

  let color = '#34c759'; // iOS Green low
  let text = 'Risiko Rendah';

  if (riskPercent >= 60) {
    color = '#ff3b30'; // iOS Red high
    text = 'Risiko Tinggi (Perlu Evaluasi Medis)';
  } else if (riskPercent >= 35) {
    color = '#ff9500'; // iOS Orange moderate
    text = 'Risiko Sedang';
  }

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const trackColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(118,118,128,0.15)';
  gauge.style.background = `conic-gradient(${color} ${riskPercent * 3.6}deg, ${trackColor} 0deg)`;
  verdict.textContent = text;
  verdict.style.color = color;
}

/* --------------------------------------------------------------------------
   7. PROJECT FILTERING
   -------------------------------------------------------------------------- */
function filterProjects(category, btnEl) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  btnEl.classList.add('active');

  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card => {
    const cardCats = (card.getAttribute('data-category') || '').split(' ');
    if (category === 'all' || cardCats.includes(category)) {
      card.style.display = 'flex';
      card.style.animation = 'fadeIn 0.4s ease';
    } else {
      card.style.display = 'none';
    }
  });
}

/* --------------------------------------------------------------------------
   8. PROJECT MODAL DETAILS DATA
   -------------------------------------------------------------------------- */
const projectsData = {
  env: {
    title: "Environmental Awareness Team Website",
    date: "Desember 2025",
    subtitle: "Analisis Aksi Iklim Berbasis Data Atlas UK Co-Benefits",
    tech: ["HTML5", "CSS3", "JavaScript", "Chart.js", "GSAP"],
    body: `
      <div style="margin-bottom: 1.5rem; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-color);">
        <img src="env_project.png" alt="Environmental Awareness Team Screenshot" style="width: 100%; display: block; border-radius: var(--radius-md);">
      </div>
      <p style="font-size: 1.05rem; color: var(--ios-green); font-weight: 700; margin-bottom: 0.8rem;">
        "Act Today - Save Our World Tomorrow (Small steps now, big impact forever.)"
      </p>
      <p>Proyek web interaktif ini menyajikan analisis komprehensif mengenai aksi iklim berbasis data historis 26 tahun dari UK Co-Benefits Atlas secara visual dan mudah dipahami.</p>
      <ul style="margin: 1rem 0 1rem 1.5rem; color: var(--text-muted);">
        <li>Mengembangkan web interaktif menggunakan HTML, CSS, JavaScript, Chart.js, dan animasi GSAP.</li>
        <li>Menganalisis data 26 tahun untuk menghitung dampak ekonomi dan kesehatan hingga Net Impact sebesar <strong>£145.621M</strong>.</li>
        <li>Menyediakan visualisasi grafik tren interaktif untuk membantu pembuat kebijakan dan masyarakat memahami urgensi keberlanjutan lingkungan.</li>
      </ul>
    `
  },
  sundanese: {
    title: "Sundanese Script Detection and Recognition using YOLOv11",
    date: "September 2025",
    subtitle: "Skripsi S1 Informatika Telkom University",
    tech: ["YOLOv11", "Python", "PyTorch", "OpenCV", "Web App"],
    body: `
      <div style="margin-bottom: 1.5rem; display: flex; gap: 1rem; justify-content: center; background: white; padding: 1rem; border-radius: var(--radius-md);">
        <img src="aksara_ka.png" alt="Aksara Ka" style="max-height: 180px;">
        <img src="aksara_na.png" alt="Aksara Na" style="max-height: 180px;">
      </div>
      <p>Skripsi S1 Informatika Telkom University berjudul <strong>"Implementation of YOLO for Sundanese Script Recognition and Detection"</strong> yang berfokus pada preservasi aksara Sunda menggunakan Computer Vision mutakhir.</p>
      <ul style="margin: 1rem 0 1rem 1.5rem; color: var(--text-muted);">
        <li>Menerapkan model YOLOv11 untuk mendeteksi, melokalisasi (bounding box), dan mengenali karakter aksara Sunda tulisan tangan.</li>
        <li>Mengklasifikasikan karakter individual serta mengonversi urutan karakter aksara Sunda menjadi teks Latin secara otomatis.</li>
        <li>Membangun aplikasi web interaktif untuk memvisualisasikan hasil deteksi dan menampilkan aksara Sunda yang dikenali.</li>
        <li>Mengevaluasi kinerja model menggunakan metrik <strong>Precision, Recall, F1-Score, dan mAP</strong> (mean Average Precision).</li>
      </ul>
    `
  },
  celeb: {
    title: "Multi-Class Celebrity Face Recognition Using Deep Learning Models",
    date: "Mei 2025",
    subtitle: "Benchmark & Fine-Tuning Arsitektur CNN, VGG16, InceptionV3, dan MobileNetV2",
    tech: ["Python", "TensorFlow", "Keras", "VGG16", "InceptionV3", "MobileNetV2", "Transfer Learning"],
    body: `
      <p>Pengembangan dan komparasi arsitektur deep learning untuk sistem klasifikasi wajah selebriti multi-kelas.</p>
      <ul style="margin: 1rem 0 1rem 1.5rem; color: var(--text-muted);">
        <li>Mengembangkan sistem klasifikasi wajah selebriti multi-kelas dengan mengimplementasikan dan membandingkan arsitektur CNN: VGG16, InceptionV3, dan MobileNetV2.</li>
        <li>Melakukan preprocessing citra dan augmentasi data untuk meningkatkan kualitas data, diikuti transfer learning dan fine-tuning model.</li>
        <li>Mengevaluasi dan membandingkan efektivitas klasifikasi menggunakan Accuracy, Classification Reports, dan Confusion Matrices.</li>
        <li>Menggunakan Python, TensorFlow, dan Keras untuk membangun, melatih, dan mengevaluasi model deep learning.</li>
      </ul>
    `
  },
  abalone: {
    title: "Age Prediction of Abalone Using Linear Regression on the Abalone Dataset",
    date: "Juni 2024",
    subtitle: "Analisis Data & Pemodelan Regresi Linier pada Dataset Abalone",
    tech: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
    body: `
      <p>Analisis eksploratif dan pemodelan prediktif menggunakan Linear Regression untuk memprediksi umur abalone berdasarkan karakteristik fisiknya.</p>
      <ul style="margin: 1rem 0 1rem 1.5rem; color: var(--text-muted);">
        <li>Melakukan data preprocessing, categorical feature encoding, dan penanganan outlier pada Abalone dataset untuk menyiapkan data analisis dan pemodelan.</li>
        <li>Mengembangkan model Linear Regression untuk memprediksi umur abalone berdasarkan fitur fisiknya.</li>
        <li>Mengevaluasi performa model menggunakan metrik <strong>MSE, MAE, RMSE, dan R-squared (R²)</strong> yang didukung visualisasi hasil prediksi.</li>
        <li>Menggunakan Python, Pandas, Scikit-learn, Matplotlib, dan Seaborn untuk analisis data, pengembangan model, dan visualisasi.</li>
      </ul>
    `
  },
  foodgo: {
    title: "FoodGo E-Commerce",
    date: "Juni 2024",
    subtitle: "Full Stack Food Delivery Web App",
    tech: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "SQLite", "REST API", "JWT", "Axios"],
    body: `
      <div style="margin-bottom: 1.5rem; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-color);">
        <img src="food_go.png" alt="FoodGo E-Commerce Preview" style="width: 100%; display: block; border-radius: var(--radius-md);">
      </div>
      <p>Pengembangan aplikasi web e-commerce untuk pemesanan makanan secara online dengan antarmuka yang responsif, sistem autentikasi pengguna, dan pengelolaan transaksi menggunakan React, TypeScript, dan Node.js.</p>
      <ul style="margin: 1rem 0 1rem 1.5rem; color: var(--text-muted);">
        <li>Mengembangkan fitur autentikasi pengguna (registrasi, login, dan JWT Authentication) serta pengelolaan profil pengguna.</li>
        <li>Membangun fitur katalog produk, pencarian, keranjang belanja, checkout, riwayat pesanan, dan dashboard admin menggunakan React, TypeScript, dan REST API.</li>
        <li>Mengintegrasikan frontend dengan backend Express.js dan database SQLite menggunakan Axios untuk pengelolaan data, autentikasi, dan transaksi secara real-time.</li>
      </ul>
    `
  },
  heart: {
    title: "Heart Disease Prediction Using Logistic Regression (CardioAI)",
    date: "Juni 2026",
    subtitle: "CardioAI - UCI Heart Disease Dataset (84.24% Accuracy)",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Flask", "HTML", "Tailwind CSS", "Bootstrap Icons", "Chart.js"],
    body: `
      <div style="margin-bottom: 1.5rem; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-color);">
        <img src="heart_project.png" alt="CardioAI Screenshot Preview" style="width: 100%; display: block; border-radius: var(--radius-md);">
      </div>
      <p style="font-size: 1.05rem; color: var(--ios-indigo); font-weight: 700; margin-bottom: 0.8rem;">
        "Predict Heart Disease With Machine Learning - CardioAI"
      </p>
      <p>Aplikasi web interaktif berbasis Flask untuk memprediksi risiko penyakit jantung secara real-time berdasarkan data klinis pasien menggunakan model <strong>Logistic Regression</strong> pada <strong>UCI Heart Disease Dataset</strong> dengan akurasi <strong>84.24%</strong>.</p>
      <ul style="margin: 1rem 0 1rem 1.5rem; color: var(--text-muted);">
        <li>Melakukan preprocessing data mencakup penanganan missing value, feature selection, dan transformasi data.</li>
        <li>Mengembangkan model Logistic Regression dan mengevaluasinya dengan Accuracy (84.24%), Precision, Recall, F1-Score, dan Confusion Matrix.</li>
        <li>Membangun aplikasi web Flask yang responsif menggunakan HTML, Tailwind CSS, Bootstrap Icons, dan Chart.js untuk prediksi risiko secara real-time.</li>
      </ul>
    `
  },
  churn: {
    title: "Customer Churn Prediction & Analytics Platform",
    date: "Juli 2026",
    subtitle: "End-to-End Customer Churn ML & Analytics Dashboard (FastAPI & React)",
    tech: ["Python", "Scikit-learn", "Pandas", "FastAPI", "React", "TypeScript", "Tailwind CSS", "SQLite", "SQLModel", "Git", "Axios"],
    body: `
      <div style="margin-bottom: 1.5rem; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--border-color);">
        <img src="churn_project.png" alt="Customer Churn Dashboard Preview" style="width: 100%; display: block; border-radius: var(--radius-md);">
      </div>
      <p style="font-size: 1.05rem; color: var(--ios-blue); font-weight: 700; margin-bottom: 0.8rem;">
        "Customer Churn Analytics Dashboard - Real-time Business Insights & AI Prediction"
      </p>
      <p>Aplikasi machine learning end-to-end untuk memprediksi customer churn dan mengidentifikasi potensi atrisi pelanggan, dilengkapi dashboard analitik interaktif.</p>
      <ul style="margin: 1rem 0 1rem 1.5rem; color: var(--text-muted);">
        <li>Melakukan preprocessing data pelanggan serta mengembangkan model Logistic Regression untuk memprediksi customer churn dan potensi atrisi pelanggan.</li>
        <li>Mengembangkan RESTful API menggunakan FastAPI dan membangun dashboard interaktif dengan React &amp; TypeScript untuk memvisualisasikan hasil prediksi dan insight analitik bisnis.</li>
        <li>Mengimplementasikan penyimpanan dan manajemen data menggunakan SQLite dan SQLModel untuk persistensi data yang efisien.</li>
      </ul>
    `
  }
};

function openProjectModal(key) {
  const data = projectsData[key];
  if (!data) return;

  const modalBody = document.getElementById('modal-content-body');
  modalBody.innerHTML = `
    <div style="margin-bottom: 1rem;">
      <span class="project-date-tag" style="position:static; display:inline-block; margin-bottom:0.5rem;">${data.date}</span>
      <h2 style="font-size: 1.8rem; margin-bottom: 0.3rem;">${data.title}</h2>
      <p style="color: var(--cyan); font-size: 0.95rem; font-weight:600;">${data.subtitle}</p>
    </div>

    <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom: 1.5rem;">
      ${data.tech.map(t => `<span class="tech-pill">${t}</span>`).join('')}
    </div>

    <div style="line-height:1.7;">
      ${data.body}
    </div>
  `;

  document.getElementById('project-modal').classList.add('active');
}

function closeProjectModal(e) {
  if (e.target.id === 'project-modal') {
    closeProjectModalDirect();
  }
}

function closeProjectModalDirect() {
  document.getElementById('project-modal').classList.remove('active');
}

/* --------------------------------------------------------------------------
   9. CONTACT FORM HANDLER & TOAST
   -------------------------------------------------------------------------- */
function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('form-name').value;
  const email = document.getElementById('form-email').value;
  const message = document.getElementById('form-message').value;

  showToast(`Terima kasih, ${name}! Pesan Anda telah terkirim.`);

  // Optional: open WhatsApp direct link with message prefilled
  const waText = encodeURIComponent(`Halo Fakhrul, nama saya ${name} (${email}). ${message}`);
  setTimeout(() => {
    window.open(`https://wa.me/6281398664887?text=${waText}`, '_blank');
  }, 1200);

  document.getElementById('contact-form').reset();
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--ios-green-bright);"></i> <span>${msg}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
