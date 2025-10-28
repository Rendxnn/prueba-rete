(function () {
  // Componente Vue que integra Rete v1 con el render de Vue
  Vue.component('rete-demo', {
    template: [
      '<section class="card">',
        '<h2 class="card__title">Constructor visual (Rete.js)</h2>',
        '<p class="card__subtitle">Demo: números y suma con conexiones.</p>',
        '<div class="rete-toolbar">',
          '<button class="btn" @click="zoomToFit">Ajustar vista</button>',
          '<button class="btn" @click="reset">Reiniciar demo</button>',
        '</div>',
        '<div ref="editor" class="rete-editor"></div>',
        '<div class="rete-output">Resultado: <strong>{{ result }}</strong></div>',
      '</section>'
    ].join(''),
    data: function () {
      return {
        editor: null,
        engine: null,
        result: '—'
      };
    },
    methods: {
      async init() {
        const container = this.$refs.editor;
        const editor = new Rete.NodeEditor('demo@0.1.0', container);
        const Conn = (window.ConnectionPlugin && (ConnectionPlugin.default || ConnectionPlugin));
        const VueRender = (window.VueRenderPlugin && (VueRenderPlugin.default || VueRenderPlugin));
        editor.use(Conn);
        editor.use(VueRender);

        const engine = new Rete.Engine('demo@0.1.0');

        // Sockets
        const numSocket = new Rete.Socket('Number');

        // Controles Vue (para editar valores y ver salida)
        class NumControl extends Rete.Control {
          constructor(emitter, key, node) {
            super(key);
            this.emitter = emitter;
            this.key = key;
            this.component = {
              props: ['readonly', 'emitter', 'ikey', 'getData', 'putData'],
              template: '<input class="input" type="number" :value="value" @input="onChange"/>',
              data() { return { value: 0 }; },
              methods: {
                onChange(e) {
                  const v = +e.target.value;
                  this.value = v;
                  this.putData(this.ikey, v);
                  this.emitter.trigger('process');
                }
              },
              mounted() {
                this.value = this.getData(this.ikey) || 0;
              }
            };
            this.props = { emitter, ikey: key };
          }
        }

        class PreviewControl extends Rete.Control {
          constructor(emitter, key) {
            super(key);
            this.emitter = emitter;
            this.key = key;
            this.component = {
              props: ['getData', 'ikey'],
              template: '<div class="count">{{ value }}</div>',
              data() { return { value: '—' }; },
              mounted() { this.value = this.getData(this.ikey) ?? '—'; }
            };
            this.props = { ikey: key };
          }
          setValue(val) {
            this.vueContext && (this.vueContext.value = val);
          }
        }

        // Componentes Rete
        class NumComponent extends Rete.Component {
          constructor() { super('Number'); }
          builder(node) {
            const out = new Rete.Output('num', 'Número', numSocket);
            const ctrl = new NumControl(this.editor, 'num', node);
            node.addControl(ctrl);
            node.addOutput(out);
          }
          worker(node, inputs, outputs) {
            outputs['num'] = node.data.num ?? 0;
          }
        }

        class AddComponent extends Rete.Component {
          constructor() { super('Add'); }
          builder(node) {
            const inp1 = new Rete.Input('a', 'A', numSocket);
            const inp2 = new Rete.Input('b', 'B', numSocket);
            const out = new Rete.Output('num', 'Resultado', numSocket);
            node.addInput(inp1);
            node.addInput(inp2);
            node.addControl(new PreviewControl(this.editor, 'preview'));
            node.addOutput(out);
          }
          worker(node, inputs, outputs) {
            const a = inputs['a'].length ? inputs['a'][0] : 0;
            const b = inputs['b'].length ? inputs['b'][0] : 0;
            const sum = (a || 0) + (b || 0);
            outputs['num'] = sum;
            this.editor?.nodes
              .filter(n => n.id === node.id)[0]
              ?.controls.get('preview')
              ?.setValue(sum);
          }
        }

        const num = new NumComponent();
        const add = new AddComponent();
        editor.register(num); engine.register(num);
        editor.register(add); engine.register(add);

        // Crear nodos iniciales
        const n1 = await num.createNode({ num: 2 });
        const n2 = await num.createNode({ num: 3 });
        const sum = await add.createNode();
        n1.position = [80, 120];
        n2.position = [80, 260];
        sum.position = [420, 200];
        editor.addNode(n1);
        editor.addNode(n2);
        editor.addNode(sum);
        editor.connect(n1.outputs.get('num'), sum.inputs.get('a'));
        editor.connect(n2.outputs.get('num'), sum.inputs.get('b'));

        // Reprocesamiento
        const process = async () => {
          await engine.abort();
          const out = await engine.process(editor.toJSON());
          this.result = out && out['Add'] && out['Add'].num != null ? out['Add'].num : '—';
        };
        editor.on('process nodecreated noderemoved connectioncreated connectionremoved', process);

        // Zoom inicial
        editor.view.resize();
        editor.trigger('process');
        setTimeout(() => editor.view.area.transform.zoom(0.9, 400, 240), 0);

        this.editor = editor;
        this.engine = engine;
      },
      zoomToFit() {
        if (!this.editor) return;
        this.editor.view.resize();
        // Aproximación: zoom suave hacia el centro
        this.editor.view.area.transform.zoom(1.0, this.$refs.editor.clientWidth/2, this.$refs.editor.clientHeight/2);
      },
      async reset() {
        if (!this.editor || !this.engine) return;
        // Limpiar y re-crear
        this.$refs.editor.innerHTML = '';
        this.result = '—';
        await this.init();
      }
    },
    mounted() {
      this.init();
    }
  });
})();

