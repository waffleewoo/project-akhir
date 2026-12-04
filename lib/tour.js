(function () {
  const TOUR_CANDI = {
    siwa: { nama: "Candi Siwa", sub: "Candi Utama · Trimurti", img: "./css/assets/candi/a_siwa.JPG", desc: "Di dalam candi utama ini terdapat empat bilik yang menyimpan arca Siwa Mahadewa, Durga Mahisasuramardini, Ganesha, dan Agastya. Relief Ramayana menghiasi bagian dalam pagar langkan, menghadirkan kisah epik Hindu melalui pahatan batu." },
    brahma: { nama: "Candi Brahma", sub: "Candi Utama · Trimurti", img: "./css/assets/candi/a_brahma.JPG", desc: "Ruang utama candi ini menyimpan arca Dewa Brahma dengan empat wajah yang melambangkan kemampuannya melihat ke segala arah. Relief Ramayana pada pagar langkannya melanjutkan kisah perjalanan Rama hingga pertempuran melawan Rahwana." },
    wisnu: { nama: "Candi Wisnu", sub: "Candi Utama · Trimurti", img: "./css/assets/candi/a_wisnu.JPG", desc: "Arca Dewa Wisnu bertangan empat menjadi pusat ruang utama candi ini. Pada pagar langkannya terdapat relief Kresnayana yang mengisahkan kehidupan dan kepahlawanan Kresna, salah satu awatara Dewa Wisnu." },
    angsa: { nama: "Candi Angsa", sub: "Candi Wahana · Brahma", img: "./css/assets/candi/angsa.jpg", desc: "Angsa atau Hamsa dikenal sebagai kendaraan Dewa Brahma dan dikaitkan dengan kebijaksanaan dalam tradisi Hindu. Candi ini merupakan bagian dari kelompok candi wahana yang berhadapan dengan candi-candi utama Trimurti." },
    nandi: { nama: "Candi Nandi", sub: "Candi Wahana · Siwa", img: "./css/assets/candi/a_nandi.jpg", desc: "Di ruang utama candi terdapat arca Nandi dalam posisi berbaring, melambangkan lembu suci yang menjadi kendaraan Dewa Siwa. Pada bagian dalamnya juga terdapat arca Surya dan Candra yang merepresentasikan matahari dan bulan." },
    garuda: { nama: "Candi Garuda", sub: "Candi Wahana · Wisnu", img: "./css/assets/candi/garuda.jpg", desc: "Garuda merupakan makhluk mitologi yang menjadi kendaraan Dewa Wisnu dan dikenal melalui kisah pengorbanan serta kesetiaannya dalam mitologi Hindu. Candi ini melengkapi susunan candi wahana yang berhadapan dengan tiga candi utama." },
  };

  function buatDenah() {
    const iso = (u, v) => [448 + (u - v) * 95, 150 + (u + v) * 55];
    const pts = (a) => a.map((p) => p.join(",")).join(" ");

    function box(cx, cy, w, h, shade) {
      const kiri = `hsl(30,18%,${14 + shade}%)`, kanan = `hsl(30,18%,${9 + shade}%)`, atas = `hsl(30,15%,${21 + shade}%)`;
      return `<polygon points="${pts([[cx - w, cy], [cx, cy + w / 2], [cx, cy + w / 2 - h], [cx - w, cy - h]])}" fill="${kiri}"/>` +
             `<polygon points="${pts([[cx + w, cy], [cx, cy + w / 2], [cx, cy + w / 2 - h], [cx + w, cy - h]])}" fill="${kanan}"/>` +
             `<polygon points="${pts([[cx, cy - h - w / 2], [cx + w, cy - h], [cx, cy - h + w / 2], [cx - w, cy - h]])}" fill="${atas}"/>`;
    }

    const TINGKAT = [[44, 8], [38, 6], [30, 26], [24, 14], [19, 14], [14, 14], [10, 12], [6, 10], [3, 8]];

    function candi(id, nama, u, v, skala) {
      const [cx, cy0] = iso(u, v);
      let cy = cy0, out = "";
      TINGKAT.forEach(([w, h], i) => {
        out += box(cx, cy, w * skala, h * skala, i * 1.5);
        cy -= h * skala;
      });
      const ly = cy - 16, tw = nama.length * 7.2 + 22;
      out += `<rect x="${cx - tw / 2}" y="${ly - 14}" width="${tw}" height="24" rx="12" fill="#fff"/>` +
             `<text x="${cx}" y="${ly + 3}" text-anchor="middle" font-size="12" font-weight="800" fill="#111">${nama}</text>`;
      return `<g class="fp-temple" data-candi="${id}">${out}</g>`;
    }

    // alas halaman candi
    const A = iso(-0.9, -0.9), B = iso(2.3, -0.9), C = iso(2.3, 3.3), D = iso(-0.9, 3.3);
    const a = iso(-0.6, -0.6), b = iso(2.0, -0.6), c = iso(2.0, 3.0), d = iso(-0.6, 3.0);
    const T = 18;
    const alas =
      `<polygon points="${pts([D, C, [C[0], C[1] + T], [D[0], D[1] + T]])}" fill="#7fa890"/>` +
      `<polygon points="${pts([C, B, [B[0], B[1] + T], [C[0], C[1] + T]])}" fill="#6b9580"/>` +
      `<polygon points="${pts([A, B, C, D])}" fill="#8fbfa3"/>` +
      `<polygon points="${pts([a, b, c, d])}" fill="#b5d9c3"/>`;

    // id, label, u, v, skala  (digambar dari belakang ke depan)
    const daftar = [
      ["wisnu", "CANDI WISNU", 0, 0, 0.62], ["siwa", "CANDI SIWA", 0, 1.2, 1], ["brahma", "CANDI BRAHMA", 0, 2.4, 0.62],
      ["garuda", "CANDI GARUDA", 1.4, 0, 0.5], ["nandi", "CANDI NANDI", 1.4, 1.2, 0.5], ["angsa", "CANDI ANGSA", 1.4, 2.4, 0.5],
    ].sort((p, q) => p[2] + p[3] - (q[2] + q[3]));

    return `<svg viewBox="0 0 800 500" class="floorplan-svg" xmlns="http://www.w3.org/2000/svg">` +
      alas + daftar.map((t) => candi(...t)).join("") + `</svg>`;
  }

  document.getElementById("fp-svg").innerHTML = buatDenah();

  // ===== popup deskripsi candi =====
    const card = document.getElementById("floorplan");
  const POP_W = 300;

  function tutup() {
    const p = card.querySelector(".tour-pop");
    if (p) p.remove();
    card.style.minHeight = "";
  }

  card.addEventListener("click", (e) => {
    const g = e.target.closest("[data-candi]");
    if (!g) { if (!e.target.closest(".tour-pop")) tutup(); return; }

    const data = TOUR_CANDI[g.dataset.candi];
    const cr = card.getBoundingClientRect();
    const lbl = g.querySelector("rect").getBoundingClientRect(); // pil putih = label nama

    const popW = Math.min(POP_W, cr.width - 20);

    tutup();
    const pop = document.createElement("div");
    pop.className = "tour-pop";
    pop.style.width = popW + "px";
    pop.innerHTML =
      `<button class="tour-pop-close" aria-label="Tutup">×</button>
      <div class="tour-pop-img" style="background-image:url('${data.img}')"></div>
      <div class="label tour-pop-sub">${data.sub}</div>
      <h4 class="tour-pop-title">${data.nama}</h4>
      <p class="tour-pop-text">${data.desc}</p>
      <a class="tour-pop-btn" href="./Virtual%20Tour/index.html?candi=${g.dataset.candi}">Jelajahi ${data.nama} →</a>`;
    pop.querySelector(".tour-pop-close").addEventListener("click", tutup);
    card.appendChild(pop);

    let x = lbl.right - cr.left + 12;
    if (x + popW > cr.width - 10) x = lbl.left - cr.left - 12 - popW;
    if (x < 10 || cr.width < 600) x = (cr.width - popW) / 2;
    x = Math.max(10, Math.min(x, cr.width - popW - 10));

    const popH = pop.offsetHeight;
    const y = Math.max(10, Math.min(lbl.top - cr.top, cr.height - popH - 10));

    pop.style.left = x + "px";
    pop.style.top = y + "px";
    card.style.minHeight = y + popH + 10 + "px";
  });

  let lebarTerakhir = window.innerWidth;
  window.addEventListener("resize", () => {
    if (window.innerWidth !== lebarTerakhir) {
      lebarTerakhir = window.innerWidth;
      tutup();
    }
  });
})();
