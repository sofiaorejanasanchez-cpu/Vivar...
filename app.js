const map = L.map('map').setView([40.2, -3.7], 6);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

let userMarker;
let places = [];

async function loadPlaces() {
  try {
    const response = await fetch('./data/monuments.json');
    if (!response.ok) throw new Error('No se pudo cargar el catálogo');
    places = await response.json();
    document.getElementById('count').textContent = `${places.length} lugares`;
    places.forEach(place => {
      if (Number.isFinite(place.lat) && Number.isFinite(place.lon)) {
        L.marker([place.lat, place.lon]).addTo(map)
          .bindPopup(`<strong>${escapeHtml(place.name)}</strong><br>${escapeHtml(place.municipality || '')}`);
      }
    });
    renderResults(places);
  } catch (error) {
    document.getElementById('results').textContent = 'No se ha podido cargar el catálogo.';
  }
}

function escapeHtml(value='') {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function renderResults(items) {
  const root = document.getElementById('results');
  root.innerHTML = '';
  if (!items.length) {
    root.innerHTML = '<p class="muted">No hay registros todavía. Incorporaremos aquí los datos oficiales.</p>';
    return;
  }
  items.forEach(place => {
    const article = document.createElement('article');
    article.className = 'place';
    article.innerHTML = `<h3>${escapeHtml(place.name)}</h3><p>${escapeHtml(place.municipality || '')} · ${escapeHtml(place.category || 'Categoría pendiente')}</p>`;
    root.appendChild(article);
  });
}

function searchPlaces() {
  const term = document.getElementById('searchInput').value.trim().toLocaleLowerCase('es');
  const filtered = places.filter(p => `${p.name} ${p.municipality || ''}`.toLocaleLowerCase('es').includes(term));
  renderResults(filtered);
  if (filtered.length && Number.isFinite(filtered[0].lat) && Number.isFinite(filtered[0].lon)) {
    map.setView([filtered[0].lat, filtered[0].lon], 12);
  }
}

document.getElementById('searchBtn').addEventListener('click', searchPlaces);
document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') searchPlaces();
});

document.getElementById('locateBtn').addEventListener('click', () => {
  if (!('geolocation' in navigator)) {
    alert('Este navegador no ofrece geolocalización.');
    return;
  }
  navigator.geolocation.getCurrentPosition(
    position => {
      const { latitude, longitude } = position.coords;
      map.setView([latitude, longitude], 14);
      if (userMarker) userMarker.remove();
      userMarker = L.circleMarker([latitude, longitude], {radius:9, color:'#fff', weight:3, fillColor:'#2878d0', fillOpacity:1})
        .addTo(map).bindPopup('Tu ubicación aproximada en este momento').openPopup();
    },
    () => alert('No se ha podido obtener la ubicación. Comprueba los permisos del navegador.'),
    {enableHighAccuracy:true, timeout:10000, maximumAge:5000}
  );
});

document.getElementById('askBtn').addEventListener('click', () => {
  const q = document.getElementById('questionInput').value.trim().toLocaleLowerCase('es');
  const answer = document.getElementById('answer');
  if (!q) { answer.textContent = 'Escribe una pregunta.'; return; }
  if (q.includes('bic') || q.includes('interés cultural')) {
    answer.textContent = 'Un Bien de Interés Cultural (BIC) es una figura de protección del patrimonio histórico español. Esta respuesta es una explicación básica; la futura IA podrá ampliar la información usando las fichas oficiales.';
  } else {
    answer.textContent = 'El asistente inteligente todavía no está conectado. En la siguiente fase añadiremos un modelo local compatible y respuestas basadas en fuentes verificadas.';
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(console.error));
}
loadPlaces();
