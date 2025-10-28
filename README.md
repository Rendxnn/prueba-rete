## Pruebas · Vue 2.5.22

Maqueta mínima para prototipar una nueva funcionalidad usando Vue 2 (2.5.22) sin build, lista para editar y probar rápido.

### Uso rápido

- Instalar dependencias no es necesario para la maqueta (usamos CDN).
- Iniciar servidor de desarrollo: `npm run serve` y abrir `http://localhost:5173`.

### Estructura

- `index.html`: Carga Vue 2.5.22 desde CDN y monta la app.
- `src/main.js`: Crea la instancia raíz de Vue.
- `src/components/HelloFeature.js`: Componente base para empezar a maquetar.
- `styles.css`: Estilos base del layout y del componente.
- `package.json`: Declara la dependencia `vue@^2.5.22` (no se requiere instalar para esta maqueta).
 - `scripts/serve.js`: Servidor Node estático simple para `npm run serve`.

### Demo Rete.js (v1)

- Incluye Rete v1 + `rete-connection-plugin` + `rete-vue-render-plugin` por CDN.
- El componente `src/components/ReteDemo.js` crea un editor con:
  - Nodos `Number` (valores editables)
  - Nodo `Add` (suma A + B con vista previa)
  - Conexiones interactivas; el resultado se muestra debajo del canvas.

### Personalización

- Duplícá `src/components/HelloFeature.js` para crear más componentes.
- Registrá nuevos componentes con `Vue.component('nombre', { ... })`.
- Insertalos en `index.html` dentro de `#app` como etiquetas personalizadas.

### Notas

- Esta maqueta usa CDN para evitar tooling; si después querés un build con webpack/vue-cli, podemos armarlo.
- No se necesitan `npm install` ni servidores especiales para empezar.
