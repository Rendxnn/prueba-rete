(function () {
  // Componente simple para empezar a maquetar
  Vue.component('hello-feature', {
    props: {
      initialCount: { type: Number, default: 0 }
    },
    data: function () {
      return {
        count: this.initialCount,
        name: ''
      };
    },
    computed: {
      greeting: function () {
        return this.name ? 'Hola, ' + this.name + '!' : 'Hola!';
      }
    },
    methods: {
      increment: function () { this.count++; },
      decrement: function () { this.count--; }
    },
    template: [
      '<section class="card">',
        '<h2 class="card__title">Nueva funcionalidad (maqueta)</h2>',
        '<p class="card__subtitle">Editá y extendé este componente libremente.</p>',

        '<div class="row">',
          '<label class="label">Nombre</label>',
          '<input class="input" v-model="name" placeholder="Escribí tu nombre" />',
        '</div>',

        '<div class="row">',
          '<span class="greeting">{{ greeting }}</span>',
        '</div>',

        '<div class="counter row">',
          '<button class="btn" @click="decrement">-</button>',
          '<span class="count">{{ count }}</span>',
          '<button class="btn" @click="increment">+</button>',
        '</div>',
      '</section>'
    ].join('')
  });
})();

