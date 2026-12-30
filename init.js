
// Medición de contactos para GA4. Un solo listener global evita duplicados
// entre rutas Vue y cubre botones/enlaces actuales y futuros.
(function () {
  function cleanText(value) {
    return (value || '').replace(/\s+/g, ' ').trim().slice(0, 100);
  }

  function sendEvent(name, params) {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', name, params || {});
      }
    } catch (e) {}
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || typeof target.closest !== 'function') return;

    var link = target.closest('a[href]');
    var button = target.closest('button, .v-btn');
    var element = link || button;
    if (!element) return;

    var href = link ? (link.getAttribute('href') || '') : '';
    var text = cleanText(element.innerText || element.textContent || element.getAttribute('aria-label'));
    var section = element.closest('[id]');
    var params = {
      origen: element.getAttribute('data-origen') || (section ? section.id : 'sin_seccion'),
      link_text: text,
      page_path: window.location.pathname + window.location.hash
    };

    if (/^(https?:\/\/)?(wa\.me|api\.whatsapp\.com)\//i.test(href)) {
      params.method = 'whatsapp';
      params.link_domain = 'wa.me';
      sendEvent('click_whatsapp', params);
      return;
    }

    if (/^mailto:/i.test(href)) {
      params.method = 'email';
      sendEvent('click_email', params);
      return;
    }

    if (/^tel:/i.test(href)) {
      params.method = 'phone';
      sendEvent('click_phone', params);
      return;
    }

    if (/CVLDGFCR2026\.pdf($|\?)/i.test(href)) {
      params.method = 'download';
      params.file_name = 'CVLDGFCR2026.pdf';
      sendEvent('descarga_cv', params);
      return;
    }

    if (/agenda una llamada/i.test(text)) {
      params.method = 'agenda';
      sendEvent('click_agenda', params);
    }
  }, true);
})();

const routes=[
    {path:"/",component:httpVueLoader('./pages/index.vue?v=13')},
    {path:"/portafolio",component:httpVueLoader('./pages/portafolio.vue?v=10')},
    {path:"/cv",component:httpVueLoader('./pages/cv.vue?v=2')},
    {path:"/quiensoy",redirect:"/cv"},
    {path:"/avisodeprivacidad",component:httpVueLoader('./pages/avisodeprivacidad.vue?v=2')},
]
const router=new VueRouter({
    routes:routes
})

Vue.directive('scroll',{
  inserted:function (el,binding){
    let f=function (evt){
      if(binding.value(evt,el)){
        window.removeEventListener('scroll',f)
      }
    }
    window.addEventListener('scroll',f)
  }
})


new Vue({
    el:"#app",
    data(){
      return {
        menuact:false
      }
    },
    methods:{
      enviogral(p){
        this.menuact=p
      }
    },
    router,
    vuetify: new Vuetify({
        theme: {
          themes: {
            light: {
              primary: '#111111',
              secondary: '#FFFFFF',
              accent: '#FF6B00',
              success: '#00A859',
              error: '#ED3237',
            },
          },
        },
        icons: {
            iconfont:['mdi'],
          },
      }),
    components:{
        'cabecera':httpVueLoader('./layout/cabecera.vue'),
        'piedepagina':httpVueLoader('./layout/piedepagina.vue')
    }
})