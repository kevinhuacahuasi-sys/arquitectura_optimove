# Loterías Torito · Nuevos Productos — Architecture Studio 5.3

Actualización del proyecto 5.1 mediante la skill universal `arquitecturas-react-flow` v2.3.0. Se conservan 33 componentes, 33 relaciones y 11 pasos guiados. El modelo es una arquitectura **funcional / lógica**, no una topología AWS ni linaje físico.

## Vistas
- Panorama: Torito Gana Hoy, Torito Un Millón y sus dos bolilleros; ocho correlativos y controles.
- Flujo contable: operación, granularidad, ingresos, premios, reportería, regularizaciones y consumo contable.
- Validaciones: preguntas, casos UAT sugeridos y bloqueadores.

En presentación se abre Arquitectura, con pictogramas centrados y sin tarjetas pesadas. Las perspectivas Flujo y Linaje se mantienen disponibles con el lápiz (modo edición); al salir de edición se recupera Arquitectura. **La pestaña Flujo contable es un escenario de negocio y no se oculta.** El flujo mantiene posiciones y dimensiones de la V5.1; las posiciones por perspectiva se guardan por separado. El linaje es lógico, no de tablas/columnas verificadas. Animaciones desactivadas inicialmente; activar con el icono correspondiente. Se mantiene la identidad del proyecto, no se incorporan logos comerciales no verificados ni servicios no confirmados.

## StackBlitz
1. Exporta el JSON de tu versión anterior como respaldo. La nueva versión utiliza una clave de almacenamiento propia; no sobrescribe la antigua.
2. Extrae el ZIP y sube la carpeta completa a un proyecto React/Vite autorizado. Si actualizas uno existente, sustituye el contenido de la carpeta (incluidos main.js, architecture.json, index.html, package.json, icon-catalog.json y validar.mjs).
3. En terminal: `cd Torito_Nuevos_Productos_Studio_V53` (solo si la carpeta está anidada), `npm install`, `npm run dev`.
4. Para editar pulsa el lápiz. Descarga JSON para preservar cambios y SVG para compartir. La importación de un respaldo antiguo restaura su contenido; no es una fusión automática de modelos.

## Validación
`node --check main.js`, `npm run validate` y `npm run build`. El validador geométrico comprueba el escenario inicial y los recorridos. La compilación e interacción en navegador solo se consideran verificadas si se ejecutan efectivamente. El SVG es una representación simplificada. No se afirma que la UAT de negocio haya sido ejecutada.

## Evidencia y límites
Actualización del modelo previo, no un nuevo análisis de la grabación. Se mantienen los metadatos de origen y estados. Identificadores finales, tablas, SP, ventanas UAT y reglas de regularización requieren confirmación. No se modifican las reglas de negocio ni el alcance de Optimove.
