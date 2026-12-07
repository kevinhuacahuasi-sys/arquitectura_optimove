# Architecture Studio 5.0
React Flow 12 + React 18 + Vite.

## StackBlitz
Descomprime el ZIP y sube la carpeta a un proyecto React/Vite privado, autorizado para el contenido. En la terminal entra en la carpeta y ejecuta `npm install` y `npm run dev`. Para actualizar V4.1 exporta antes JSON; reemplaza main.js, architecture.json, index.html, package.json y añade icon-catalog.json. No hay nuevas dependencias npm.

## Perspectivas
- Arquitectura: los servicios reconocidos usan símbolos centrados, sin tarjetas grandes. Los demás son componentes lógicos. El proyecto de nuevos productos no confirma infraestructura física.
- Flujo: conserva las tarjetas, editor y recorridos de V4.1.
- Linaje: lógico; destaca relaciones de datos/eventos/CDC y atenúa las otras. En una vista sin enlaces de datos no se inventa linaje. Consulta entradas/salidas del inspector.
Las tres comparten nodos y conexiones; las posiciones se guardan por perspectiva al cambiar. El historial se reinicia al cambiar de perspectiva.

## SVG oficiales
No se incluyen paquetes oficiales (descarga binaria bloqueada). Descarga los originales desde las fuentes de icon-catalog.json. Descomprime, activa el lápiz, pulsa Importar SVG y selecciona los archivos .svg. Se hace matching por nombre; comprueba el servicio en el inspector y corrige su asignación. Alternativamente ejecuta `python importar_iconos.py CARPETA icon-catalog.json` en tu ordenador antes de subir. Los SVG importados quedan en JSON exportado y guardado local; no son verificados como oficiales por el programa. Si no hay archivo, se muestra icono genérico.

## Validación
`npm run validate` valida la geometría inicial; `npm run build` para compilación. Prueba navegador pendiente en entorno de creación. El SVG exportado es una representación simplificada; en linaje exporta el grafo completo.


## 5.1 — Iconos
27 nodos con asignación explícita, 13 SVG únicos incrustados. Los recursos faltantes conservan símbolos genéricos. Se preservan las tres perspectivas y las posiciones existentes.


## Ajuste 5.2.0
- En modo presentación solo se muestra la pestaña **Arquitectura**.
- Las perspectivas **Flujo** y **Linaje** se mantienen en el proyecto pero quedan ocultas en presentación.
- Al entrar en **modo edición**, las tres perspectivas vuelven a estar disponibles.

## 5.3 · Corrección de alcance y diseño
Arquitectura por capas y símbolos sin tarjetas. Flujo y linaje se conservan en edición. Nueva clave de guardado local para evitar que un diseño antiguo oculte cambios; exporta tu respaldo antes de actualizar. Importar JSON antiguo sustituye el modelo nuevo, no es una fusión.
Optimove: bucket aislado, contrato y pseudonimización; Silver candidato, no Gold obligatorio ni Raw directo. Se retira SPLAFT/Wallet/ML de esta propuesta. Glue modela Gold; Athena separado de Power BI y Excel. Control de disponibilidad BI es propuesta. Icons8 inaccesible por DNS: Excel/Power BI son pictogramas funcionales provisionales (no logos oficiales).

Recursos externos autorizados: [Excel](https://iconos8.es/icons/set/excel), [Power BI](https://iconos8.es/icons/set/power-bi), [Google Analytics](https://iconos8.es/icons/set/google-analytics-logo). Si se usan iconos de Icons8, añadir la atribución exigida por su licencia a la aplicación publicada. No redistribuirlos como biblioteca independiente sin permiso.
