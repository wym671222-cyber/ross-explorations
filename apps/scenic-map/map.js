import { readPosition } from './map-coordinates.js';

const satellite = {
  url: 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2025_3857/default/g/{z}/{y}/{x}.jpg',
  maxNativeZoom: 14,
  attribution: '<a href="https://cloudless.eox.at/" target="_blank" rel="noopener">EOxCloudless</a> by <a href="https://maps.eox.at/" target="_blank" rel="noopener">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data 2025) · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>'
};
const street = {
  url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  maxNativeZoom: 19,
  attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'
};
const layers = { satellite, street };
const el = id => document.getElementById(id);
const status = el('status');
function message(text, retry = false) {
  status.textContent = text;
  status.parentElement.hidden = !text;
  el('retry').hidden = !retry;
}

function display(spot) {
  const map = L.map('viewer', {
    minZoom: 2, maxZoom: 19, scrollWheelZoom: false, attributionControl: false,
    worldCopyJump: true, zoomControl: false
  }).setView(spot.center, spot.zoom);
  L.control.attribution({ prefix: false }).addTo(map);
  L.control.zoom({ zoomInTitle: '放大地图', zoomOutTitle: '缩小地图' }).addTo(map);
  const pin = L.divIcon({ className: 'spot', html: '<div class="spot-pin"></div>',
    iconSize: [26, 32], iconAnchor: [13, 31], popupAnchor: [0, -30] });
  const marker = L.marker(spot.center, { icon: pin, title: spot.name, alt: spot.name }).addTo(map);
  const label = document.createElement('span');
  label.textContent = spot.name;
  marker.bindTooltip(label, { permanent: true, opacity: 1, direction: 'top', offset: [0, -32], className: 'spot-label' });
  // Never embed an external login page. The Amap site opens only on an explicit click.
  const link = document.createElement('a');
  const target = new URL('https://uri.amap.com/marker');
  target.searchParams.set('position', [spot.lng, spot.lat].join(','));
  target.searchParams.set('name', spot.name);
  target.searchParams.set('src', 'aiross.wang');
  link.href = target.href;
  link.textContent = '在高德地图查看 ↗';
  link.className = 'amap-link';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  marker.bindPopup(link, { minWidth: 138 });
  marker.on('popupopen', () => marker.closeTooltip());
  marker.on('popupclose', () => marker.openTooltip());

  let active, tileLayer, timeout, notice;
  function changeLayer(kind, automatic = false) {
    clearTimeout(timeout);
    clearTimeout(notice);
    if (tileLayer) tileLayer.remove();
    active = kind;
    for (const key of Object.keys(layers)) el(key).setAttribute('aria-pressed', String(key === kind));
    const config = layers[kind];
    const layer = L.tileLayer(config.url, {
      maxNativeZoom: config.maxNativeZoom, maxZoom: 19, attribution: config.attribution,
      updateWhenIdle: true, keepBuffer: 1
    });
    tileLayer = layer;
    const fallback = () => {
      if (layer !== tileLayer) return;
      if (kind === 'satellite') changeLayer('street', true);
      else message('底图暂时无法加载，可切换图层或重试。', true);
    };
    function covered() {
      // Inspect only tiles covering the current view. A pan can discard requests.
      const bounds = map.getContainer().getBoundingClientRect();
      return [...layer.getContainer().querySelectorAll('img')].some(img => {
        const r = img.getBoundingClientRect();
        return img.naturalWidth && r.left <= bounds.width / 2 && r.right >= bounds.width / 2 &&
          r.top <= bounds.height / 2 && r.bottom >= bounds.height / 2;
      });
    }
    const loading = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        if (layer === tileLayer && !covered()) fallback();
      }, 11000);
    };
    message(automatic ? '卫星图加载较慢，正在切换街道图…' : '正在载入底图…');
    layer.on('loading', loading);
    layer.on('tileload', () => {
      if (layer !== tileLayer || !covered()) return;
      clearTimeout(timeout);
      message(automatic ? '已切换到街道图' : '');
      if (automatic) {
        automatic = false;
        notice = setTimeout(() => message(''), 2000);
      }
    });
    layer.on('load', () => {
      if (layer !== tileLayer) return;
      clearTimeout(timeout);
      // Let Leaflet finish its tile callback before removing the current layer.
      // Otherwise its fade/cleanup step still expects a mounted map.
      if (!covered()) timeout = setTimeout(fallback, 0);
    });
    layer.addTo(map);
  }

  for (const id of Object.keys(layers)) {
    el(id).onclick = () => { if (id !== active) changeLayer(id); };
  }
  el('retry').onclick = () => changeLayer(active);
  // The parent removes its cover when the local viewer is loaded. Tile requests
  // must not hold that event open if a single external image is slow.
  window.addEventListener('load', () => changeLayer('satellite'), { once: true });
}
const spot = readPosition(new URL(location.href).searchParams);
if (spot && window.L) display(spot);
else message(spot ? '地图加载失败，请点击「回到景区」重试。' : '此景点暂无可用坐标。');
