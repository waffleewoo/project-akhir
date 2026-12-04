(function () {
  const CENTER = [-7.751987051093749, 110.49123740813083];

  const BASEMAP = {
    osm: { url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' },
    satellite: { url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", attribution: "Tiles &copy; Esri" },
    topo: { url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", attribution: "Map data: &copy; OpenStreetMap contributors, SRTM | &copy; OpenTopoMap", native: 17 },
  };

  const CANDI_STYLE = { utama: { bg: "#2a2119", border: "#ffda3d" }, wahana: { bg: "#3d6b65", border: "#ffffff" } };
  const candiIcon = (jenis) => L.divIcon({
    html: `<div style="width:22px;height:22px;border-radius:50%;background:${CANDI_STYLE[jenis].bg};border:3px solid ${CANDI_STYLE[jenis].border};box-shadow:0 2px 8px rgba(0,0,0,.35)"></div>`,
    className: "", iconSize: [22, 22], iconAnchor: [11, 11], popupAnchor: [0, -12],
  });

  const TITIK_STYLE = {
    defor: { color: "#2563eb", extra: "border-radius:50%;" },
    prisma: { color: "#d97706", extra: "transform:rotate(45deg);" },
  };
  const titikIcon = (jenis) => L.divIcon({
    html: `<div style="width:12px;height:12px;background:${TITIK_STYLE[jenis].color};border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4);${TITIK_STYLE[jenis].extra}"></div>`,
    className: "", iconSize: [12, 12], iconAnchor: [6, 6],
  });

  const popupCandi = (c) => `<div class="candi-popup"><img src="${c.img}" alt="${c.nama}" onerror="this.style.display='none'"/><strong>${c.nama}</strong><p>${c.desc}</p></div>`;

  const muat = (nama) => fetch(`./data/${nama}.geojson`).then((r) => r.json());

  const titikLayer = (data, jenis, label) =>
    L.geoJSON(data, {
      pointToLayer: (f, ll) => L.marker(ll, { icon: titikIcon(jenis) }),
      onEachFeature: (f, l) => {
        const { lat, lng } = l.getLatLng();
        l.bindPopup(`<div class="titik-popup"><strong>${f.properties.nama}</strong><br/>${label}<br/><small>${lat.toFixed(5)}°, ${lng.toFixed(5)}°</small></div>`);
      },
    });

  const candiLayer = (data, jenis) =>
    L.geoJSON(data, {
      filter: (f) => f.properties.jenis === jenis,
      pointToLayer: (f, ll) => L.marker(ll, { icon: candiIcon(jenis) }),
      onEachFeature: (f, l) => l.bindPopup(popupCandi(f.properties), { maxWidth: 260, minWidth: 220 }),
    });

  const areaLayer = (data) =>
    L.geoJSON(data, {
      style: { color: "#7d5b83", weight: 1.5, opacity: 0.7, fillColor: "#7d5b83", fillOpacity: 0.05 },
      onEachFeature: (f, l) => l.bindPopup(`<div class="titik-popup">${f.properties.nama}</div>`),
    });

  const map = L.map("map", { center: CENTER, zoom: 16, zoomControl: false });
  L.control.zoom({ position: "bottomright" }).addTo(map);

  const tile = (key) => L.tileLayer(BASEMAP[key].url, { attribution: BASEMAP[key].attribution, maxZoom: 22, maxNativeZoom: BASEMAP[key].native });
  let basemap = tile("osm").addTo(map);

  const coordBox = document.getElementById("peta-coords");
  const coordText = document.getElementById("peta-coords-text");
  map.on("mousemove", (e) => {
    coordBox.hidden = false;
    coordText.textContent = `${e.latlng.lat.toFixed(5)}°, ${e.latlng.lng.toFixed(5)}°`;
  });

  document.querySelectorAll("#basemap-tabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#basemap-tabs .tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
      map.removeLayer(basemap);
      basemap = tile(btn.dataset.basemap).addTo(map);
    });
  });
  
  Promise.all(["candi", "deformasi", "prisma", "area"].map(muat))
    .then(([candi, defor, prisma, area]) => {
      const layers = {
        candi: candiLayer(candi, "utama"),
        wahana: candiLayer(candi, "wahana"),
        area: areaLayer(area),
        defor: titikLayer(defor, "defor", "Titik Pengamatan Deformasi"),
        prisma: titikLayer(prisma, "prisma", "Titik Prisma (Deformasi)"),
      };
      Object.values(layers).forEach((l) => l.addTo(map));

      document.querySelectorAll(".layer-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const layer = layers[btn.dataset.layer];
          const nyala = btn.classList.toggle("on");
          nyala ? map.addLayer(layer) : map.removeLayer(layer);
        });
      });
    })
    .catch((err) => console.error("Gagal memuat data GeoJSON:", err));
})();
