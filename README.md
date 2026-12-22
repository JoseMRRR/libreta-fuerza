# Libreta de Fuerza

App web instalable (PWA) para registrar entrenamientos. Funciona sin conexión y guarda los registros solo en el dispositivo.

La app está en `docs/`, lista para GitHub Pages: Settings → Pages → Deploy from a branch → `main` y `/docs`.

## Rutinas

- V1: torso/pierna, 4 días.
- V2: halterofilia, 3 días, ciclo de 12 semanas. La semana avanza cada 3 sesiones hechas y los pesos olímpicos salen de las marcas actuales.

## Instalar

- iPhone: abrir la dirección en Safari, Compartir, "Agregar a inicio".
- Android: abrir en Chrome, menú, "Instalar app".

Para traer registros anteriores: dentro de la app instalada, Historial → "Importar respaldo".

## Publicar cambios

Subir el número de `CACHE` en `docs/sw.js`; si no, los teléfonos siguen mostrando la versión anterior.
