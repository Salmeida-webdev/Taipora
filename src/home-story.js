import {projects,materials,asset} from './data.js';
import {imageAttributes} from './image-attributes.js';
import {planDrawing} from './plans.js';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function volume(){
 const boxes=[[0,0,8,5,3],[8,0,5,5,3],[0,5,8,5,3],[8,5,5,5,3]];
 const pt=(x,y,z)=>[300+(x-y)*17,175+(x+y)*8-z*17];
 const poly=(a,c)=>'<polygon points="'+a.map(p=>pt(...p).join(',')).join(' ')+'" fill="'+c+'" stroke="#675c4b" stroke-width="1.6"/>';
 return '<svg viewBox="0 0 600 400" role="img" aria-label="Estudo volumétrico"><rect width="600" height="400" fill="#e7e0d1"/>'+boxes.map(([x,y,w,d,h])=>poly([[x,y,0],[x+w,y,0],[x+w,y+d,0],[x,y+d,0]],'#c6b99f')+poly([[x+w,y,0],[x+w,y+d,0],[x+w,y+d,h],[x+w,y,h]],'#ad9c80')+poly([[x,y+d,0],[x+w,y+d,0],[x+w,y+d,h],[x,y+d,h]],'#d1c4aa')+poly([[x,y,h],[x+w,y,h],[x+w,y+d,h],[x,y+d,h]],'#f5efdf')).join('')+'</svg>';
}
export function homeStory(lang){
 const en=lang==='en',t=(a,b)=>en?b:a,url=p=>p+(en?(p.includes('?')?'&':'?')+'lang=en':'');
 const link=(p,s,c='text-link')=>'<a class="'+c+'" href="'+url(p)+'">'+esc(s)+'</a>';
 const img=(id,alt,cls='')=>'<img class="'+cls+'" '+imageAttributes(id,'(max-width: 700px) 100vw, 45vw')+'src="'+asset(id)+'" alt="'+esc(alt)+'" loading="lazy" decoding="async">';
 const head=(num,k,h)=>'<div class="story-section-head"><span class="eyebrow accent">'+num+' / '+k+'</span><h2>'+h+'</h2></div>';
 const hero=[['hero-1600','casa-itu','Casa Itú'],['editorial-casa-patio','casa-patio','Casa Pátio'],['editorial-casa-mare','casa-mare','Casa Maré']];
 const stages=[t('Traço inicial','Initial sketch'),t('Planta baixa','Floor plan'),t('Estudo volumétrico','Volume study'),t('Espaço finalizado','Finished space')];
 const categories=[
  [t('Residencial','Residential'),'hero-960','casa-itu'],
  [t('Comercial','Commercial'),'p-boutique-terracota-1','boutique-terracota'],
  [t('Corporativo','Corporate'),'p-sede-intervalo-1','sede-intervalo'],
  [t('Interiores','Interiors'),'editorial-apartamento-aurora','apartamento-aurora'],
  [t('Áreas externas','Outdoor spaces'),'editorial-casa-mare','casa-mare']
 ];
 const mat=[['m-1',t('Madeira','Wood'),'carvalho'],['m-0',t('Pedra natural','Natural stone'),'travertino'],['m-2',t('Concreto','Concrete'),'concreto'],['m-4',t('Vidro','Glass'),'vidro'],['m-3',t('Metal','Metal'),'bronze'],['m-5',t('Tecidos','Fabrics'),'linho'],['mat-4',t('Revestimentos','Finishes'),'terrazzo']];
 const lights=[t('Manhã','Morning'),t('Tarde','Afternoon'),t('Pôr do sol','Sunset'),t('Noite','Night'),t('Luz artificial','Artificial light')];
 return '<div class="home-page story-home">'+
 '<section class="cinema-hero" data-hero="'+esc(JSON.stringify(hero.map(([id,p,n])=>({p,n}))))+'" aria-label="'+t('Projeto em destaque','Featured project')+'">'+
 '<div class="cinema-images">'+hero.map(([id,p,n],i)=>'<div class="cinema-frame '+(!i?'active':'')+'" data-hero-frame="'+i+'"><img '+(id==='hero-1600'?'width="1600" height="900" srcset="/media/hero-960.webp 960w, /media/hero-1600.webp 1600w" sizes="100vw" ':imageAttributes(id,'100vw'))+'src="'+asset(id)+'" alt="'+esc(n)+'" '+(!i?'fetchpriority="high"':'loading="lazy"')+' decoding="async"></div>').join('')+'</div>'+
 '<div class="cinema-shade"></div><div class="cinema-copy"><span class="eyebrow">'+t('Arquitetura & interiores','Architecture & interiors')+'</span><h1>'+t('O espaço como experiência.','Space as an experience.')+'</h1><p>'+t('Arquitetura que aproxima a vida, a paisagem e a materialidade.','Architecture connecting life, landscape and materials.')+'</p><div class="hero-actions">'+link('/projetos',t('Explorar projetos','Explore projects'),'btn light')+link('/experiencia',t('Iniciar visita virtual','Start virtual tour'),'btn outline')+'</div></div>'+
 '<div class="cinema-controls"><span class="cinema-scroll">'+t('Role para explorar','Scroll to explore')+' ↓</span><div class="cinema-pagination"><button data-hero-prev aria-label="'+t('Projeto anterior','Previous project')+'">‹</button><span id="heroCaption" aria-live="polite">01 / 03 · Casa Itú</span><button data-hero-next aria-label="'+t('Próximo projeto','Next project')+'">›</button></div><a id="heroProject" href="'+url('/projetos/casa-itu')+'">'+t('Ver projeto','View project')+' ↗</a></div>'+
 '</section>'+
 '<section class="story-section concept-story" id="conceito" data-chapter>'+head('01',t('Conceito','Concept'),t('A arquitetura começa pela forma de viver.','Architecture begins with the way we live.'))+
 '<div class="concept-layout">'+img('studio-0',t('Mesa de estudos de materiais no estúdio','Material studies at the studio'))+'<div><p class="lead">'+t('Na Taipora, rotina, paisagem e materialidade se encontram em projetos residenciais, comerciais e de interiores. Cada decisão constrói uma relação própria entre pessoas e lugares.','At Taipora, daily life, landscape and materials meet in residential, commercial and interior projects. Each decision builds a personal relationship between people and places.')+'</p>'+link('/escritorio',t('Conheça o escritório','Meet the studio'))+'</div></div></section>'+
 '<section class="story-section evolution-story" data-chapter>'+head('02',t('Do desenho ao espaço','From drawing to space'),t('A evolução de uma ideia','The evolution of an idea'))+
 '<div class="evolution-track"><div class="evolution-stage"><div data-stage-panel="0" class="active">'+planDrawing(0).replace(/fill="#e7e1d4"/g,'fill="#f5efe2"')+'</div><div data-stage-panel="1">'+planDrawing(0)+'</div><div data-stage-panel="2">'+volume()+'</div><div data-stage-panel="3">'+img('hero-1600',t('Casa Itú finalizada','Completed Casa Itú'))+'</div></div>'+
 '<div class="evolution-steps">'+stages.map((s,i)=>'<button data-stage="'+i+'" aria-pressed="'+(!i)+'"><span>0'+(i+1)+'</span>'+s+'</button>').join('')+'<p>'+t('Da organização espacial aos volumes e à imagem final da residência.','From spatial organization to volumes and the final residence image.')+'</p>'+link('/processo',t('Conhecer o processo criativo','Explore the creative process'))+'</div></div></section>'+
 '<section class="story-section spaces-story" data-chapter>'+head('03',t('Espaços','Spaces'),t('Arquitetura em diferentes escalas','Architecture at different scales'))+
 '<div class="space-stories">'+categories.map(([n,id,p])=>'<a href="'+url('/projetos/'+p)+'">'+img(id,n)+'<span>'+esc(n)+' <b aria-hidden="true">↗</b></span></a>').join('')+'</div><div class="story-projects">'+link('/projetos',t('Explorar os 12 projetos','Explore all 12 projects'))+'</div></section>'+
 '<section class="story-section materials-story" data-chapter>'+head('04',t('Materialidade','Materiality'),t('A textura também desenha o espaço.','Texture also shapes space.'))+
 '<div class="story-materials">'+mat.map(([id,n,slug])=>'<a href="'+url('/materiais/'+slug)+'">'+img(id,n)+'<span>'+esc(n)+'</span></a>').join('')+'</div>'+link('/materiais',t('Explorar a biblioteca de materiais','Explore the material library'))+'</section>'+
 '<section class="story-section light-story" data-chapter>'+head('05',t('Luz e atmosfera','Light and atmosphere'),t('A mesma casa, cinco atmosferas','One house, five atmospheres'))+
 '<div class="light-stage">'+img('light-0',t('Casa Itú sob luz da manhã','Casa Itú in morning light'),'light-image')+'</div><div class="light-choices" role="group" aria-label="'+t('Cenário de iluminação','Lighting scenario')+'">'+lights.map((s,i)=>'<button data-home-light="'+i+'" aria-pressed="'+(!i)+'">'+s+'</button>').join('')+'</div></section>'+
 '<section class="story-section immersive-story" data-chapter>'+head('06',t('Experiência tridimensional','Three-dimensional experience'),t('Entre na Casa Itú','Enter Casa Itú'))+
 '<div class="concept-layout">'+img('editorial-casa-patio',t('Pátio arquitetônico','Architectural courtyard'))+'<div><p class="lead">'+t('Explore a residência demonstrativa por ambientes, altere a luz e consulte os detalhes na planta interativa.','Explore the demonstration residence by room, change the light and consult details on the interactive plan.')+'</p><div class="hero-actions">'+link('/experiencia',t('Iniciar visita 3D','Start 3D tour'),'btn dark')+link('/planta',t('Abrir planta','Open plan'),'btn')+'</div>'+link('/transformacoes',t('Comparar antes e depois','Compare before and after'))+'</div></div></section>'+
 '<section class="story-section closing-story dark-bg" data-chapter>'+head('07',t('Novo projeto','New project'),t('Vamos imaginar seu próximo espaço?','Shall we imagine your next space?'))+
 '<p>'+t('Conheça as etapas de contratação e reúna suas referências em um briefing personalizado.','Explore the service stages and collect your references in a personalized brief.')+'</p><div class="hero-actions">'+link('/processo',t('Conhecer as etapas','Explore the stages'),'btn light')+link('/briefing',t('Criar meu briefing','Create my brief'),'btn light')+'</div></section></div>';
}
