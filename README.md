# Portfolio de Gabriel Molina

Sitio estático profesional creado con HTML, CSS y JavaScript, preparado para GitHub Pages.

## Desarrollo local

Abrir `index.html` en un navegador. No requiere dependencias ni compilación.

## Publicación

1. Crear un repositorio público `Jgmdevelopers.github.io` en GitHub bajo la cuenta `Jgmdevelopers` (respetar el nombre de usuario).
2. Copiar `index.html`, `assets/` y `.nojekyll` a la raíz del repositorio.
3. En Settings > Pages, seleccionar `Deploy from a branch` y `main` / `(root)`.
4. Revisar la publicación en `https://jgmdevelopers.github.io/` una vez completado el despliegue.

## GM.DEV v1.1 — interacciones accesibles

- Transiciones de tarjetas y revelado progresivo, sin librerías externas.
- Respeto por `prefers-reduced-motion`; el contenido no depende de JavaScript para ser visible.
- Menú móvil con Escape, sincronización ARIA y cierre al ampliar pantalla.
- Navegación activa con `aria-current="location"` cuando la sección es visible.

### Pruebas de aceptación manuales

1. Servir el proyecto localmente (`python -m http.server 8000`).
2. Probar 390 px, 768 px y escritorio; sin desplazamiento horizontal.
3. Validar menú móvil con mouse, teclado, Escape y cambio de tamaño.
4. Activar movimiento reducido en el sistema: no debe aparecer efecto de revelado.
5. Desactivar JavaScript: todos los textos y proyectos deben seguir visibles.
6. Verificar enlaces, navegación, foco y consola sin errores.

## Pendientes antes de publicar

- Confirmar que el correo de contacto y los enlaces públicos sean los deseados.
- Revisar el estado actual de cada proyecto y la información que puede divulgarse.
- Añadir imágenes propias de proyectos cuando existan y estén autorizadas.
- Comprobar en móvil y escritorio, los enlaces y la accesibilidad.

## Privacidad

No incluir datos sensibles, claves, código o capturas internas de sistemas institucionales.


## GM.DEV v1.5 — Catálogo comercial

Incorporación de una sección independiente de productos
digitales disponibles para contratar.

### Primer producto comercial

- Nombre: Portfolio CV Pro.
- Versión: v1.0.0.
- Estado: publicado y validado en producción.
- Modalidad: personalización y publicación por cliente.
- Demostración:
  https://jgmdevelopers.github.io/portfolio-cv-pro/

### Características del catálogo

- Separación entre productos comerciales y casos de estudio.
- Tarjetas comerciales reutilizables.
- Capturas reales optimizadas en formato WebP.
- Diseño responsive integrado con Dark Premium.
- Acceso directo a demostraciones.
- Solicitudes de presupuesto mediante correo electrónico.
- Navegación interna accesible.

### Decisiones técnicas

- Sin backend ni base de datos.
- Sin dependencias adicionales.
- Sin servicios de infraestructura pagos.
- Incorporación progresiva de productos validados.
- No presentar proyectos en desarrollo como productos
  comerciales terminados.

### Validaciones previas a publicación

- Navegación móvil y escritorio.
- Ausencia de desbordamiento horizontal.
- Carga correcta de recursos gráficos.
- Funcionamiento de enlaces comerciales.
- Regresión de las funcionalidades existentes.
- Accesibilidad y navegación mediante teclado.


## GM.DEV v1.6 — Consolidación comercial

Fecha: 30/11/2026.

### Objetivo

Consolidar GM.DEV como plataforma de presentación
y comercialización de productos digitales, priorizando
soluciones disponibles para contratar sobre nuevas
funcionalidades.

### Mejoras incorporadas

- Consolidación del catálogo comercial de Portfolio CV Pro.
- Comunicación orientada a profesionales no técnicos,
  trabajadores independientes, estudiantes y personas
  que buscan empleo.
- Presentación de dos demostraciones funcionales.
- Capturas reales de producción con fotografías ficticias.
- Recursos gráficos optimizados en formato WebP.
- Distribución responsive de las tarjetas comerciales.
- Llamado principal a solicitar una propuesta personalizada.
- Acceso directo a ambas demostraciones.
- Identificación explícita de los perfiles ficticios.
- Conservación de la identidad visual Dark Premium.

### Demostraciones comerciales

#### Adrián Méndez — Arquitecto

Portfolio CV Pro v1.0.0.

https://jgmdevelopers.github.io/portfolio-cv-pro/

#### Camila Ríos — Niñera y cuidadora

DEMO-003.

https://jgmdevelopers.github.io/portfolio-cv-demo-camila-rios/

Commit de desarrollo: aa0d5f7.

Commit de publicación: 4d45f07.

### Validaciones locales

Suite de aceptación mediante Playwright:

- 108 controles aprobados.
- 0 controles fallidos.
- 18 controles por resolución.
- Resoluciones: 360, 390, 768, 1024, 1440 y 1920 px.

Suite complementaria de regresión:

- 20 controles aprobados.
- 0 controles fallidos.
- Navegación móvil y escritorio.
- Apertura real de ambas demostraciones.
- Navegación mediante teclado y restauración del foco.
- Movimiento reducido.
- Funcionamiento del catálogo sin JavaScript.
- Conservación de los casos de estudio existentes.

Resultado acumulado:

**128/128 controles aprobados.**

Revisión visual del catálogo realizada en las seis
resoluciones evaluadas.

### Decisiones técnicas

- Sin nuevas dependencias.
- Sin backend ni base de datos.
- Sin costos adicionales de infraestructura.
- JavaScript existente conservado.
- Casos de estudio existentes conservados.
- Portfolio CV Pro v1.0.0 y DEMO-003 sin modificaciones.
- Capturas realizadas esperando explícitamente
  la carga y decodificación del retrato profesional.
- Datos e identidades exclusivamente ficticios
  en las demostraciones comerciales.

### Estado de publicación

Validación local completada.

La publicación y la verificación en producción
se realizan después de integrar la versión a main.

### Próximo objetivo comercial

- Presentar Portfolio CV Pro a potenciales clientes.
- Registrar consultas y necesidades reales.
- Preparar propuestas comerciales personalizadas.
- Buscar la primera venta del producto.
- Priorizar la demanda real antes de ampliar funcionalidades.

## GM.DEV v1.13.0 — GM Store Pro

### Incorporación comercial

GM Store Pro Essential se incorpora al catálogo de productos digitales
disponibles para contratar.

- Catálogo digital con identidad visual personalizada.
- Diseño responsive.
- Categorías, búsqueda y filtros.
- Variantes y fichas de productos compartibles.
- Presentación comercial en español e inglés.
- Solicitudes de presupuesto mediante correo electrónico.

### Demostración

- Valkyrie Store v1.0.4.
- URL: https://jgmdevelopers.github.io/valkyrie-store/?demo=1
- Datos ilustrativos y consultas por WhatsApp deshabilitadas.
- Captura real del catálogo, optimizada en WebP.

La edición Essential no incluye pagos online, administración automática
de inventario ni integración con ADAPTA.

### Validaciones previas a la liberación

- Contrato de aceptación: 8/8.
- Regresión funcional responsive: 10/10.
- Confirmación visual móvil: 2/2.
- Analítica comercial, privacidad y SEO: 12/12.
- Preservación de los productos comerciales existentes.
- Revisión visual humana aprobada.
- Sin modificaciones en Valkyrie Store.

La analítica fue validada en un navegador aislado, sin enviar eventos
reales a Google Analytics.

### Decisiones técnicas

- Identidad Dark Premium preservada.
- Sin dependencias adicionales.
- Sin nuevas páginas ni ampliación del sitemap.
- Eventos comerciales sujetos al consentimiento existente.
- Recursos CSS y analítica versionados.

La verificación pública se realiza después de integrar la versión
en main y completar el despliegue.

## GM.DEV v1.14.0 — Invita Pro

Fecha: 2026-12-28.

### Incorporación comercial

Se incorpora Invita Pro como producto de invitaciones digitales
personalizadas dentro del catálogo oficial de GM.DEV.

La presentación comercial está disponible en español e inglés.

### Colecciones

- [Casamiento — Romántico Editorial](https://invita-pro-demo.gabrielmolinalp.workers.dev/demos/casamiento-romantico-editorial/)
- [Fiesta de 15 — Midnight Glamour](https://invita-pro-demo.gabrielmolinalp.workers.dev/demos/fiesta-15-midnight-glamour/)
- [Cumpleaños — Universo de Colores](https://invita-pro-demo.gabrielmolinalp.workers.dev/demos/cumpleanos-infantil/)

Las demostraciones utilizan datos ficticios y no tienen contactos
reales de WhatsApp ni ubicaciones externas configuradas.

### Integración técnica

- Ficha comercial bilingüe.
- Tres demostraciones con enlaces directos.
- Capturas reales optimizadas en WebP.
- Diseño responsive integrado al sistema visual existente.
- Navegación por teclado y nombres accesibles.
- Actualización SEO en español e inglés.
- Eventos comerciales sujetos al consentimiento analítico.
- Preservación de productos y funcionalidades anteriores.

### Validaciones previas a la publicación

- Contrato de aceptación: 10/10 PASS.
- Regresión funcional y accesibilidad: 16/16 PASS.
- Analítica, privacidad y SEO: 12/12 PASS.
- Integridad SHA256 de los archivos evaluados.
- Autorización comercial de Invita Pro: INV-PUB-002.
