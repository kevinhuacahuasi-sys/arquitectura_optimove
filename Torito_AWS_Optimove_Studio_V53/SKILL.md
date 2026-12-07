---
name: arquitecturas-react-flow
description: Genera arquitecturas de datos, procesos y modelos técnicos editables en React Flow, con estética Linear Obsidian y entrega lista para StackBlitz. Úsala al analizar reuniones, transcripciones, proyectos AWS/Azure/Databricks o solicitudes de diagramas técnicos editables.
version: 2.3.0
---
# Skill maestra — Arquitecturas React Flow para StackBlitz

## 1. Objetivo y preferencias
Convertir evidencia de reuniones y documentación técnica en diagramas visuales, navegables y editables sin escribir código. Usar React Flow 12 (`@xyflow/react`), React 18 y Vite; reutilizar el motor de edición incluido en `assets/template/`. Entregar un ZIP que contenga una carpeta con `index.html`, `main.js`, `architecture.json`, `package.json`, `README.md` y, opcionalmente, `INICIAR_WINDOWS.bat`. No sustituir React Flow por Draw.io ni por una imagen estática salvo solicitud expresa. No exigir servicios de pago. Mantener el español, con términos técnicos originales cuando corresponda.

## 2. Activación y entradas
Invocaciones: «aplica la skill de arquitectura», «genera un React Flow para StackBlitz», «genera la arquitectura de esta reunión» o `arquitecturas-react-flow`. Entradas: transcripciones, capturas, PDF, DDL, diagramas anteriores, requisitos, restricciones de coste y seguridad. Cuando exista una skill de transcripciones, utilizar primero sus hallazgos contrastados; no reemplazar la evidencia por resúmenes. Si faltan archivos, señalar la limitación; no inventar nombres, responsables ni fechas. Si existen pantallazos, vincularlos a las marcas de tiempo verificadas. No incluir credenciales, datos personales ni secretos en el proyecto.

## 3. Procedimiento reproducible
1. Leer las fuentes pertinentes completas, identificar participantes cuando consten, productos, entidades, operaciones, reglas, entregables, dependencias, problemas, fechas y preguntas abiertas. Registrar referencias de línea, página o timestamp disponibles. Distinguir declaraciones de reunión de hechos verificados en sistemas.
2. Separar hechos/existente, requerimientos, propuestas, pendientes y riesgos. No presentar códigos de ejemplo, tablas hipotéticas, decisiones arquitectónicas, precios, responsables propuestos ni plazos estimados como confirmados.
3. Elegir vistas según el contenido, no por una plantilla rígida: negocio, modelo de datos conceptual, AS-IS, MVP/TO-BE, dependencias, conciliación, UAT, seguridad, costes o roadmap. No agregar vistas vacías. Evitar diagramas monolíticos y duplicación. Para flujos de ingeniería de datos distinguir OLTP, BI, almacenamiento, cómputo, orquestación, calidad, gobierno y consumo; separar direcciones de datos y control.
4. Modelar cada vista mediante `architecture.json`. Reutilizar `assets/template/` como base técnica. Mantener identificadores estables, posiciones y dimensiones explícitas. Incluir título, descripción, filtros, nodos y conexiones. Identificar decisiones pendientes dentro del inspector. Si se usa un objeto ya conocido de otra conversación, marcar su procedencia y confirmar que realmente pertenezca al flujo antes de afirmarlo.
5. Diseñar rutas legibles con etiquetas cortas, espaciado horizontal y vertical, separación de capas y evitar cruces. Usar coordenadas con columnas y filas, comprobar rectángulos y dejar espacio para etiquetas. La biblioteca debe funcionar mediante clic y arrastre; cada nodo debe permitir editar nombre, descripción, estado, tamaño, color e icono. Las conexiones deben permitir editar etiqueta, tipo, puertos y animación. Mantener controles de zoom, minimapa, búsqueda, filtro, alineación, organización automática, duplicación y deshacer/rehacer. Los filtros atenúan los nodos y no deben eliminar datos. La distribución y el enrutamiento son heurísticos; aplicar obligatoriamente el protocolo geométrico y los criterios de aceptación de las secciones 8–10 antes de entregar.
6. Presentación: abrir directamente la aplicación en modo presentación, con un lápiz para alternar al editor sin manipulación accidental; cabecera con navegación y acciones, segunda fila con título y controles; herramientas adicionales solo en edición. Usar flex y wrap, no colocar controles sobre los diagramas. Mostrar estado de guardado en edición.
7. Documentar entradas, salidas, dependencias, justificación, alternativas, coste si hay evidencia, validación pendiente y fuente por componente. Evitar cálculos decorativos: añadir calculadora de costes únicamente si el caso lo requiere y con supuestos, región y exclusiones explícitos. No confundir requisitos fiscales mencionados con asesoría legal verificada.
8. Validar sintaxis JavaScript, JSON, IDs únicos, endpoints existentes, referencias, geometría, dependencias y versión del paquete. Si hay acceso a npm, ejecutar `npm install`, `npm run build` y probar interacciones en navegador. Si no, indicar qué no se ejecutó. No afirmar que se desplegó, instaló o probó visualmente si no se hizo.
9. Empaquetar en ZIP, incluir JSON separado cuando facilite reutilización, README con instrucciones exactas para StackBlitz, y comprobar archivos generados. No publicar datos de empresa en sitios externos sin autorización. Mantener almacenamiento local separado por proyecto; exportar JSON antes de sustituir versiones. El almacenamiento del navegador no es sincronización cloud ni copia de seguridad.

## 4. Sistema visual Linear Obsidian
- Fondo #080A0F, paneles #0E121B / #131824 / #192030, bordes #283449, texto #EEF2F8 y secundario #94A3B8. Tipografía Inter si disponible, fallback Segoe UI; monospace para identificadores.
- Colores semánticos: existente gris #94A3B8; requerido cian #38BDF8; propuesta teal #2DD4BF; pendiente ámbar #FBBF24; riesgo coral #FB7185. Los acentos de familia tecnológica pueden variar, pero el estado debe permanecer textual. Datos cian, orquestación índigo, metadatos gris discontinuo, eventos/CDC ámbar, errores coral discontinuo.
- Tarjetas de aproximadamente 210–260 px de ancho y 72–84 px de alto. Títulos breves, subtítulos útiles, detalle largo en inspector. Paleta lateral por tecnología; usar iconos vectoriales genéricos cuando no se disponga de recursos oficiales. No afirmar que son logos oficiales si no lo son.
- Estética limpia y profesional, cuadrícula de puntos, transiciones moderadas, contraste adecuado, modo oscuro y claro, reducción de movimiento según preferencia del navegador.

## 5. Contrato de datos de la plantilla
`architecture.json` contiene:
- `project`: `id` único y estable, `title`, `subtitle`, `brandName` opcional y `brandLogo` opcional (recurso local de confianza o data URI de imagen).
- `views`: objeto de claves dinámicas con `label`, `title`, `sub`, `filters` (incluir `{ "id": "all", "label": "Flujo" }`).
- `graphs`: mismas claves de `views`; cada una tiene `nodes` y `edges`.
- `nodes`: `id`, `x`, `y`, `w`, `h`, `title`, `sub`, `st`, `icon`, `accent`, `groups` (tokens separados por espacios). Desde el motor 4.0, `x`, `y`, `w`, `h` se expresan directamente en unidades del lienzo; no se aplica escala de origen. Dimensiones iniciales recomendadas 224×80. Las secciones visuales se definen en `views[clave].sections` con `id`, `title`, `color`, `members`; `nodes[].section` identifica su pertenencia. Evitar solapamientos después de esta transformación. Estados: EXISTENTE, REQUERIDO, PROPUESTA, PENDIENTE, RIESGO; también soporta NUEVO MVP, FUTURO, OPCIONAL.
- `edges`: `id`, `from`, `to`, `cls` (edge-data, edge-orch, edge-meta, edge-event, edge-cdc, edge-error), `label`, `particle`, `groups`. Validar que origen/destino pertenecen a la vista.
- `info`: metadatos por ID de nodo: `name`, `cat`, `resp`, `why`, `in`, `out`, `dep`, `alt`, `cost`, `state`, `val`, `source`.
- `icons`: catálogo SVG de confianza de la plantilla. No insertar HTML/SVG arbitrario de fuentes no confiables.

El archivo editable exportado por el editor tiene `schema: torito-studio-v1`, `projectId` y `views` con nodos y conexiones React Flow. Es diferente del archivo fuente `architecture.json`. Importar el respaldo desde la interfaz del mismo proyecto; la plantilla actual requiere las mismas claves de vistas. Para generar otro proyecto, crear un nuevo `architecture.json` con su propio ID y vistas. No sobrescribir los respaldos existentes.

## 6. Entrega y aceptación
Entregar ZIP, instrucciones de instalación y lista de vistas, recuento de nodos/conexiones, cambios respecto a fuentes, limitaciones y decisiones pendientes. Incluir `architecture.json` separado si resulta útil. Probar: carga inicial; pestañas; mover/redimensionar; crear, editar y eliminar conexiones; duplicar; organizar; deshacer/rehacer; exportar/importar; persistencia; SVG; presentación; legibilidad a distintas resoluciones. Las pruebas estáticas no equivalen a ejecución en navegador. No incorporar nuevas dependencias innecesarias. Las agrupaciones VPC editables, pestañas creadas desde la interfaz, logos oficiales, importación Draw.io y exportación PNG/PDF dedicada requieren desarrollo adicional y no son funciones de esta plantilla.

## 7. Uso en StackBlitz
Crear proyecto React/Vite; confirmar autorización empresarial y privacidad antes de cargar información. Extraer ZIP, arrastrar carpeta completa al panel FILES; detener servidor de ejemplo; `cd <carpeta>`, `npm install`, `npm run dev`. Para actualizar un proyecto, exportar respaldo y usar una carpeta independiente si cambia el modelo. Abrir la vista previa en una pestaña independiente para disponer de espacio. Usar el editor visual, no el código, para cambios ordinarios. No afirmar que el plan gratuito permite proyectos privados: comprobar condiciones de la plataforma.

## Actualización UX — presentación compacta
- Usar React Flow 12 para TODOS los proyectos editables en StackBlitz. No sustituir por SVG estático.
- Abrir en modo presentación; lápiz sin texto para alternar edición.
- Cabecera compacta sin badge redundante; acciones por iconos con tooltip y nombre accesible.
- Sin leyenda permanente; detalle del componente al seleccionarlo.
- Play/stop por icono. Recorrido con resaltado, anterior/siguiente y reproducción automática; explicación en un panel inferior fuera del lienzo.
- En edición conservar biblioteca, conexiones, redimensionamiento, inspector, organización, deshacer/rehacer, JSON y SVG.
- Validar estructura, identificadores y referencias del recorrido; verificar que el panel inferior no se superpone al lienzo. Distinguir pruebas estáticas de pruebas en navegador.

## 8. Protocolo visual obligatorio — geometría, centrado y enrutamiento

Estas reglas son requisitos de aceptación, no sugerencias decorativas. Se aplican a todas las vistas (AS-IS, MVP, TO-BE, negocio, contabilidad, UAT, etc.), al diseño inicial, a la reorganización automática y a los cambios interactivos. Ante conflicto entre reglas, priorizar fidelidad técnica, legibilidad y ausencia de superposiciones; no modificar dependencias reales para simplificar el dibujo.

### 8.1. Etiquetas centradas sobre su conexión
- Colocar el centro de cada etiqueta sobre el centro de un tramo recto y libre de su propia conexión. Preferir un tramo horizontal y próximo al punto medio de la longitud recorrida, no al punto medio de la caja que contiene la conexión ni al promedio de las coordenadas de origen y destino.
- Calcular la longitud acumulada de la polilínea real, identificar sus segmentos y medir el ancho y alto de la etiqueta, incluyendo su relleno. Elegir un segmento donde la etiqueta quepa completamente, con margen a ambos lados. Si hay varias opciones válidas, escoger la más próxima al punto medio recorrido; en empate, priorizar el tramo horizontal más largo.
- No poner etiquetas en codos, bifurcaciones, cruces, puertos, puntas de flecha, límites de grupos ni sobre tarjetas. Mantener el texto horizontal, incluso si el segmento es vertical. En ese caso evaluar su caja completa; si no cabe, extender o reenrutar la conexión, no rotar el texto ni ocultarlo.
- Mantener un fondo opaco discreto y contraste suficiente; la línea puede quedar detrás del fondo de su propia etiqueta, pero nunca detrás de la etiqueta de otra conexión. No cortar texto ni recubrir la punta de flecha. Las partículas animadas no deben tapar la etiqueta.
- Valores iniciales sugeridos en unidades de lienzo al 100 %: 12–16 px de separación de tarjetas y otros rótulos, 16–24 px de puntas y codos, 6–10 px de relleno horizontal, 3–5 px de relleno vertical. Adaptar al tamaño real de texto y zoom; no son sustitutos de una comprobación geométrica.
- Cuando no exista espacio, aumentar la distancia entre nodos, abrir un corredor o recalcular la ruta. No solucionar colisiones reduciendo el texto hasta hacerlo ilegible. Conservar todas las etiquetas semánticamente necesarias.

### 8.2. Flechas y dirección real del flujo
- Cada conexión dirigida debe salir del puerto del origen y acabar en el puerto del destino, con una única punta de flecha en el destino. Solo usar dos puntas o dos conexiones de sentido contrario cuando la bidireccionalidad esté confirmada o se identifique expresamente como propuesta.
- Calcular la orientación de la punta desde el último segmento del recorrido. No dibujar segmentos que regresen dentro del origen o destino, ni flechas flotantes, invertidas, duplicadas o cortadas por el borde de una tarjeta. Mantener un tramo final visible.
- Separar visualmente las conexiones paralelas o de sentido contrario mediante corredores y puertos distintos. Evitar segmentos coincidentes que hagan parecer que una conexión de datos y otra de control son una misma línea. Distinguir las ramas reales de los cruces sin relación; solo usar un punto de unión si existe una bifurcación lógica.
- Preferir trayectorias ortogonales (horizontal/vertical), con codos suaves si procede; usar obstáculos expandidos que incluyan los nodos, las etiquetas y encabezados de grupos. Nunca atravesar el interior de una tarjeta ajena. Cruzar el límite de un grupo solo cuando corresponda a la topología.
- Los cruces inevitables deben quedar claramente diferenciados, sin etiquetas ni marcadores en el punto de cruce. No alterar la dirección ni eliminar relaciones confirmadas para mejorar la estética.

### 8.3. Grupos y contenido visualmente centrados
- Centrar horizontalmente el título del grupo respecto a su contenedor, no anclarlo a la esquina superior izquierda. Reservar una banda superior independiente y evitar que el título toque el borde, un nodo o una conexión. Mantener títulos cortos y completos.
- Calcular el contenedor a partir de la caja real de sus miembros, dejando padding uniforme a izquierda/derecha y una zona superior adicional para el encabezado. Como punto de partida usar 20–28 px de padding lateral/inferior y 32–44 px de reserva superior, ajustados al contenido.
- Centrar el conjunto de nodos dentro de cada grupo y alinear filas y columnas mediante sus centros o bordes comunes. Evitar espacios vacíos arbitrarios, grupos desproporcionados y tarjetas pegadas a un extremo. En grupos de un solo nodo, mantener simetría lateral.
- Mantener las tarjetas en dimensiones coherentes dentro de cada nivel, con icono, estado, título y descripción ordenados y con márgenes consistentes. El bloque de contenido debe estar equilibrado dentro de la tarjeta; no es necesario centrar individualmente cada línea de texto si una alineación izquierda mejora la lectura.
- Centrar el diagrama completo en el área útil al abrir cada vista o pulsar Ajustar. Incluir en los límites del ajuste los grupos, encabezados, etiquetas y flechas, no solamente los nodos. Reservar margen para controles y paneles sin ocultar el contenido.
- Recalcular las cajas de grupo cuando se muevan, redimensionen, añadan o eliminen miembros. No utilizar posiciones absolutas obsoletas que dejen los rótulos y contenedores desalineados tras editar.

### 8.4. Espaciado, alineación y conservación de la edición
- Comenzar con separaciones orientativas de 90–140 px entre columnas y 60–100 px entre filas, ampliándolas cuando existan etiquetas largas o múltiples rutas. No confundir la separación en el JSON fuente con la distancia final escalada por el motor.
- Usar las dimensiones medidas por React Flow (o una estimación conservadora antes de montar) para detectar colisiones. Tener en cuenta las transformaciones y el zoom; trabajar en coordenadas del flujo, no mezclar con píxeles de pantalla.
- Tras arrastre, redimensionamiento, cambio de texto, edición de puertos, importación o reorganización, volver a calcular rutas, etiquetas y grupos. No recolocar automáticamente todos los nodos mientras el usuario arrastra uno; conservar las posiciones manuales salvo acción expresa de Organizar/Alinear. Respetar los puertos manuales cuando sean válidos.
- La función Organizar debe preservar IDs, metadatos, estados y dirección de las conexiones. El modo presentación y la exportación SVG deben usar la misma geometría visible que el editor; no reconstruir rutas con otro algoritmo que desplace las etiquetas.

## 9. Implementación recomendada en React Flow

1. Mantener `source`, `target`, `sourceHandle` y `targetHandle` como contrato semántico. Generar el recorrido con el motor de rutas ortogonales y devolver sus puntos reales, no solo el atributo SVG `d`.
2. Calcular un conjunto de candidatos de etiqueta en los tramos libres. Crear cajas de colisión utilizando las dimensiones del rótulo y las zonas de seguridad de nodos, puertos, puntas, grupos, otras etiquetas y conexiones. Excluir candidatos que colisionen y ordenar los restantes según cercanía al medio recorrido, longitud libre y preferencia horizontal.
3. Dibujar `BaseEdge` y colocar el rótulo con `EdgeLabelRenderer` en las coordenadas elegidas. Centrar con `translate(-50%, -50%)` respecto al punto elegido; no usar un offset fijo universal. Para la exportación SVG, aplicar las mismas coordenadas y dimensiones.
4. Si ningún candidato es válido, ampliar corredores o realizar una nueva iteración de enrutamiento con un límite razonable. En una edición manual imposible de resolver automáticamente, conservar el flujo y mostrar un aviso de colisión en lugar de afirmar que se corrigió. Permitir ajustar posiciones o etiqueta con controles visuales.
5. En grupos, calcular `bounds` con las posiciones y tamaños actuales de sus miembros, crear una zona de encabezado y colocar su título en el centro horizontal. Si se usan grupos meramente visuales, no confundirlos con aislamiento de red real.
6. Reutilizar la versión más reciente de Architecture Studio 5.0 como base, incorporar las reglas a `main.js` y `index.html` y mantener `architecture.json` como fuente de contenido. No dar por hecho que una plantilla antigua ya las implementa: revisar el código y adaptar el motor cuando sea necesario.

## 10. Checklist de calidad visual previo a entrega

Realizar estas comprobaciones en cada vista y en modo presentación y edición. Si se dispone de navegador, probar al menos dos tamaños de ventana (por ejemplo 1440×900 y 1920×1080), Ajustar, zoom 100 %, ampliación/reducción y un recorrido guiado. Si no se dispone de navegador, ejecutar las comprobaciones geométricas posibles y declarar la validación visual pendiente; no afirmar que se verificó visualmente.

- [ ] Ninguna tarjeta se superpone con otra; el texto permanece legible y dentro de sus márgenes.
- [ ] Las etiquetas de las conexiones están centradas sobre tramos libres, no pegadas a esquinas o puntas.
- [ ] Ninguna etiqueta invade una tarjeta, otro rótulo, un encabezado, un cruce o el margen de seguridad de una flecha.
- [ ] Cada flecha tiene sentido inequívoco según su origen y destino; no aparecen dobles direcciones accidentales.
- [ ] Las rutas de ida, vuelta, datos y control se distinguen, incluso cuando discurren cerca entre sí.
- [ ] Los títulos de agrupación están centrados y separados de los nodos; las tarjetas tienen márgenes uniformes.
- [ ] Los grupos, etiquetas y flechas quedan dentro del encuadre completo al pulsar Ajustar.
- [ ] Mover o redimensionar un nodo recalcula el trazado sin borrar conexiones ni perder posiciones manuales.
- [ ] La organización automática conserva todos los nodos, conexiones, estados y metadatos.
- [ ] El recorrido guiado resalta sin tapar nodos: explicación y controles por iconos debajo del lienzo.
- [ ] SVG exportado conserva la posición de las etiquetas y la dirección de las flechas.
- [ ] Se informa de cualquier colisión o prueba de navegador pendiente, con las vistas afectadas si se conocen.


## 11. Revisión 1.3.0 — Identidad configurable y presentación minimalista
Estas reglas prevalecen sobre cualquier recomendación anterior.
- Skill universal: no pertenece a ninguna organización. Nunca introducir nombres, marca, proyectos, personas, productos, fechas, logos ni datos de ejemplos previos en un proyecto nuevo. Usar únicamente las fuentes del proyecto actual. La empresa es opcional: si no se proporciona, usar el nombre del proyecto y un icono neutro. No copiar una arquitectura anterior como contenido; solo reutilizar el motor.
- Marca: leer `project.brandName` y `project.brandLogo` de `architecture.json`. Si se dispone del logo, usar su isotipo (sin repetir el texto de marca), conservar proporciones y calidad, fondo transparente si procede, tamaño aproximado 32–36 px, y favicon. No inventar logos oficiales. Si no se aporta identidad, no usar logos de terceros.
- Cabecera de dos filas en presentación: fila 1 marca a la izquierda, pestañas centradas, a la derecha lápiz, tema, play/stop y pantalla completa. Eliminar estimador, calculadora y contexto global por defecto. No redirigir a visores legados.
- Fila 2 título y subtítulo a la izquierda; a la derecha lupa desplegable, descarga inmediatamente a continuación, pulso/animación y filtro «Flujo». Un único botón de descarga abre un menú con JSON editable y SVG. No crear una tercera barra permanente. Ajustar al encuadre mediante controles del lienzo.
- Modo presentación por defecto: ocultar biblioteca, importación, organización, alineación y panel de propiedades fijo. Abrir inspector con clic en un nodo o conexión, cerrar por botón o clic en fondo. En edición, recuperar herramientas completas.
- Resaltado al pasar el cursor: iluminar el nodo central (borde cian y glow sutil), conservar sus vecinos directos y sus conexiones entrantes/salientes, atenuar los demás nodos y conexiones (15–20 %). Al salir, restaurar la vista sin alterar posiciones, datos ni estilos guardados. No activar hover en edición ni durante el recorrido. Conservar direcciones y etiquetas.
- Recorrido guiado tiene prioridad sobre hover. Play/stop en cabecera, resaltar solo los nodos y conexiones del paso, explicación y controles anterior/siguiente/autoplay/stop debajo del lienzo. Nunca tapar el flujo.
- Mantener dimensiones compactas 72–84 px de alto como referencia, grupos con títulos centrados y etiquetas de conexión centradas en tramos libres. Usar logos oficiales de servicios solo si se suministran o se obtienen de una fuente autorizada; si no, iconografía vectorial genérica.
- Sin leyendas ni bandas permanentes, sin controles repetidos. Usar iconos con `title`, `aria-label`, foco visible y botones realmente funcionales. El flujo ocupa el máximo espacio.
- Mantener compatibilidad con los JSON exportados previamente. El identificador de esquema heredado `torito-studio-v1` es exclusivamente técnico y no expresa marca; no se muestra en interfaz. Conservar la clave de almacenamiento V4 por proyecto al actualizar solo la interfaz, y exportar respaldo antes de reemplazar archivos.

## 12. Plantilla y entregables
El ZIP contiene `assets/template/` con un ejemplo neutral ficticio y motor 4.1, sin logos ni información de clientes. Para cada proyecto copiar la plantilla, sustituir completamente `architecture.json` con los datos del caso y configurar marca opcional. Conservar el catálogo de iconos genéricos si es útil. Ejecutar `node validar.mjs`, `node --check main.js`, `npm install`, `npm run build` y pruebas de navegador cuando estén disponibles. Verificar hover, restauración al salir, prioridad del recorrido, descarga de ambos formatos, inspector, modo edición y responsive. Documentar pruebas no realizadas. Entregar ZIP preparado para StackBlitz y los archivos modificados para actualización incremental. No instalar ni publicar sin autorización.


## Estándar 2.0.0 — Tres perspectivas y biblioteca gráfica
**Esta sección prevalece sobre cualquier regla anterior en conflicto.** La skill es universal y no contiene marcas ni datos de clientes. Architecture Studio 5.0 usa un modelo compartido, con selector Arquitectura / Flujo / Linaje.
- Arquitectura: representar servicios con iconos SVG oficiales cuando disponibles, sin tarjeta pesada; mostrar capas, límites de infraestructura solamente cuando estén sustentados, seguridad y gobierno. No inventar VPC, regiones, cuentas o subredes. Para servicios compuestos o candidatos, no fingir una decisión cerrada; etiqueta y justificación en inspector.
- Flujo: conservar el motor existente, tarjetas bajas, conexiones dirigidas, recorrido inferior, hover de linaje directo, controles compactos. No eliminar el flujo al incorporar una vista arquitectónica.
- Linaje: distinguir linaje lógico de componentes vs. linaje físico (tablas, columnas, SP, jobs). El modo inicial destaca relaciones de datos, eventos y CDC y atenúa las de control. Si no existen DDL, SQL, metadata o evidencia de dependencias, indicar que es lógico, nunca inventar columnas ni mapeos. Añadir linaje físico solo si hay evidencia.
- Compartir IDs y metadatos; conservar posiciones por perspectiva, sincronizar modificaciones de entidades y relaciones. Exportar el JSON con modo, posiciones e iconos. SVG debe incorporar recursos gráficos locales; comprobar diferencias de representación al exportar.
- Catálogo en `assets/icon-library/`: fuentes oficiales, aliases y SVG aportados por el usuario. Importación de SVG en edición y asignación del servicio desde inspector. No recolorear, distorsionar ni representar servicios con logos ajenos. Nunca afirmar que un recurso es oficial si su origen no está verificado. Evitar referencias a imágenes remotas y recursos activos.
- Mantener la navegación de escenarios separada de las perspectivas y el contenido del lienzo centrado. Si un proyecto es solo funcional, no inventar arquitectura tecnológica: mostrar una vista lógica o indicar que falta la información.
- Entregables: ZIP con `main.js`, `architecture.json`, `icon-catalog.json`, `index.html`, `package.json`, README, validador geométrico y SKILL.md. Verificar los tres modos y las exportaciones en navegador cuando sea posible; indicar explícitamente pruebas pendientes.


## Actualización 2.1.0 — SVG reales y catálogo compartido
Usar la biblioteca `Architecture Icon Library v1.1`, guardada en la carpeta privada de Google Drive del usuario (https://drive.google.com/drive/folders/13fPkAZ5DMVjZk8VhR1Gggn9mEjFBndPo) cuando sea accesible. Alternativamente consultar los recursos incluidos en `assets/icon-library/` o adjuntar el ZIP de biblioteca. No asumir acceso persistente a archivos externos.
- Conservar SVG originales y procedencia (proveedor, nombre del ZIP, ruta, SHA-256); no recolorear ni inventar marcas. Comprobar condiciones de uso antes de redistribuir públicamente.
- Buscar por identificador exacto y aliases inequívocos, no por parecido visual. No confundir servicios de distintas nubes, variantes Gen1/Gen2 o productos diferentes. No usar categorías como logos de servicios.
- Arquitectura: usar logos de servicio sin tarjeta pesada, 40 px aprox. En componentes compuestos, mostrar hasta dos iconos si están respaldados por el modelo; conservar el título y el estado (existente, propuesto, candidato). Flujo: mantener tarjetas y logos pequeños. Linaje: no atribuir tablas/columnas no verificadas.
- Mantener la marca empresarial específica de cada proyecto, nunca trasladar Torito a otros proyectos.
- Incluir únicamente los SVG utilizados en el proyecto final, incrustados como data URI para no depender de CDN. El catálogo curado multicloud y el inventario completo se mantienen por separado.
- Si un icono falta, mantener símbolo genérico claramente distinguible, no sustituir por el de otro servicio. No usar Power BI Embedded como Power BI, ni Azure Databricks como marca independiente.
- Validar XML/SVG, referencias internas, asociación semántica, sintaxis, geometría, y exportación. No afirmar prueba de navegador si no fue ejecutada.


## Actualización 2.2.0 — ocultar perspectivas sin eliminarlas
- La plantilla debe permitir ocultar pestañas de perspectiva en modo presentación **sin borrar los datos ni la lógica** de esas vistas.
- Añadir en `project` la propiedad `hiddenPerspectives`, por ejemplo: `"hiddenPerspectives": ["workflow", "lineage"]`.
- En modo presentación se muestran solo las perspectivas no ocultas.
- En modo edición pueden mostrarse nuevamente todas las perspectivas para mantenimiento interno.
- Si una perspectiva oculta quedó guardada en `localStorage`, al volver a presentación la app debe regresar a `defaultPerspective`.
- Este mecanismo es útil cuando el usuario quiere exponer una arquitectura ejecutiva limpia, pero conservar internamente diagramas de flujo y linaje.

## Actualización 2.3.0 — arquitectura de datos primero
- Arquitectura: organizar por dominios, límites y responsabilidades; iconos centrados con nombre y descripción, sin mezclar tarjetas de workflow y símbolos de servicio. Mantener el estado y la evidencia en el inspector. Separar visualmente cómputo, almacenamiento, acceso SQL y consumidores.
- Flujo y linaje se conservan; `project.hiddenPerspectives` permite ocultarlos en presentación y recuperarlos con el lápiz. Configuración específica por proyecto, no ocultar universalmente si el usuario los necesita.
- Conservar posiciones por perspectiva mediante `info[id].layouts`; el workflow utiliza tarjetas y la arquitectura símbolos sin tarjeta. No convertir la arquitectura en una mera lista de pasos numerados.
- No atribuir una tecnología o consumidor al entrevistado si es decisión de diseño. Registrar propuestas y evidencia. No agregar proyectos de otras reuniones sin autorización.
- En medallion, mostrar el motor que transforma Bronze a Silver y Silver a Gold; una flecha entre zonas no representa cómputo. Una publicación externa debe tener contrato, calidad y permisos; no inferir que sale de Gold o Raw. Separar herramienta SQL y herramienta de visualización.
- Iconos: proveedor oficial primero; Icons8 (https://iconos8.es/) como fuente complementaria, respetando licencia y atribución (https://icons8.com/license). Preferir SVG autorizado, local y seguro; si no está accesible, usar pictogramas funcionales etiquetados como tales, nunca falsos logos. Excel verde, Power BI amarillo cuando sean pictogramas. No usar logos de productos distintos como sustitutos.
- Verificar cambios tanto en el modelo, exportación, recorrido e inspector como en el lienzo. Declarar límites de validación real y no afirmar descargas fallidas.
