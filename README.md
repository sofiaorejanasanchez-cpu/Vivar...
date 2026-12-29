# Patrimonio España — prototipo inicial

Este proyecto es un primer esqueleto PWA para Android y iPhone.

## Qué funciona ya
- Mapa Leaflet con cartografía de OpenStreetMap.
- Botón para solicitar la ubicación del dispositivo.
- Búsqueda sobre el catálogo local.
- Instalación como PWA cuando se publique mediante HTTPS.
- Interfaz inicial de asistente (todavía NO es un modelo de IA).

## Qué falta
- Importar y normalizar los inventarios BIC de las comunidades autónomas.
- Revisar licencias, atribución, fechas y duplicados.
- Añadir fichas completas y fuentes oficiales.
- Integrar un modelo de IA local compatible con cada dispositivo.
- Probar la instalación y geolocalización en Safari iOS y Chrome Android.

## Ejecutar en local
Los service workers y la geolocalización requieren un contexto seguro (HTTPS o localhost).
Con Python instalado, desde esta carpeta ejecuta:

    python -m http.server 8000

Abre http://localhost:8000 en el navegador.

## Publicación gratuita
Puede publicarse como sitio estático en GitHub Pages usando un repositorio público.
La URL gratuita será del tipo https://USUARIO.github.io/REPOSITORIO/.
No se necesita comprar un dominio.

## Estructura del catálogo
Cada registro de `data/monuments.json` puede tener esta forma:

    {
      "id": "identificador-fuente",
      "name": "Nombre del bien",
      "category": "Monumento",
      "municipality": "Municipio",
      "province": "Provincia",
      "autonomous_community": "Comunidad autónoma",
      "lat": 40.0,
      "lon": -3.0,
      "source_name": "Administración que publica el dato",
      "source_url": "URL de la ficha o conjunto de datos",
      "license": "Licencia",
      "updated_at": "AAAA-MM-DD"
    }

No rellenes coordenadas ni declaraciones oficiales por inferencia: conserva los datos de la fuente y marca los campos ausentes.
