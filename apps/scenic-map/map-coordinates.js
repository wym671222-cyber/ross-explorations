// The catalogue was assembled for a GCJ-02 viewer. Use the original WGS84
// position when available. For older domestic records, numerically invert the
// same approximate offset used in build-scenic-catalogue.py, for display only.
function offset(lng, lat) {
  const x = lng - 105, y = lat - 35;
  const sin = n => Math.sin(n * Math.PI);
  const common = (20 * sin(6 * x) + 20 * sin(2 * x)) * 2 / 3;
  let dy = -100 + 2*x + 3*y + .2*y*y + .1*x*y + .2*Math.sqrt(Math.abs(x)) + common;
  dy += (20*sin(y) + 40*sin(y/3) + 160*sin(y/12) + 320*sin(y/30)) * 2 / 3;
  let dx = 300 + x + 2*y + .1*x*x + .1*x*y + .1*Math.sqrt(Math.abs(x)) + common;
  dx += (20*sin(x) + 40*sin(x/3) + 150*sin(x/12) + 300*sin(x/30)) * 2 / 3;
  const rad = lat * Math.PI / 180, a = 6378245, e = .006693421622965943;
  const m = 1 - e * Math.sin(rad) ** 2;
  return [dx * 180 * Math.sqrt(m) / (a * Math.cos(rad) * Math.PI),
          dy * 180 * m ** 1.5 / (a * (1 - e) * Math.PI)];
}

function valid(lng, lat) {
  return Number.isFinite(lng) && Number.isFinite(lat) && Math.abs(lng) <= 180 &&
    Math.abs(lat) <= 85 && (lng !== 0 || lat !== 0);
}

export function readPosition(params) {
  const number = key => params.get(key)?.trim() ? Number(params.get(key)) : NaN;
  const lng = number('lng'), lat = number('lat'), crs = params.get('crs');
  if (!valid(lng, lat) || !['GCJ-02', 'WGS84'].includes(crs)) return null;
  let x = number('sourceLng'), y = number('sourceLat');
  if (crs === 'WGS84') {
    x = lng;
    y = lat;
  } else if (!valid(x, y)) {
    x = lng;
    y = lat;
    for (let i = 0; i < 4; i++) {
      const [dx, dy] = offset(x, y);
      x = lng - dx;
      y = lat - dy;
    }
  }
  if (!valid(x, y)) return null;
  return { center: [y, x], lng, lat, name: (params.get('name') || '景区').slice(0, 100),
    zoom: params.get('zoom') === '10' ? 10 : 12 };
}
