import {asset} from './data.js';
import {imageAttributes} from './image-attributes.js';
export const transformations=[
 ['apartamento','Reforma de apartamento','Apartment renovation','apartamento-aurora','Integração visual, marcenaria contínua e superfícies claras reorganizam a área social.','A continuous joinery wall and light surfaces bring the living spaces together.'],
 ['cozinha','Renovação de cozinha','Kitchen renovation','casa-itu','A ilha em pedra amplia a área de preparo e a madeira organiza o armazenamento.','A stone island expands work space and timber cabinetry organizes storage.'],
 ['estar','Transformação da sala','Living room transformation','loft-industrial','A estrutura aparente permanece visível com iluminação e mobiliário adequados à escala do loft.','Exposed structure remains visible with lighting and furniture suited to the loft.'],
 ['comercio','Reforma comercial','Commercial renovation','boutique-terracota','Nichos e balcão definem a exposição e o percurso mantendo os vãos existentes.','Niches and a counter organize displays and circulation while retaining openings.'],
 ['fachada','Revitalização de fachada','Facade revitalization','casa-itu','O forro de madeira, o jardim e a piscina finalizam a relação com a área externa.','Timber soffits, planting and a filled pool complete the outdoor setting.'],
 ['patio','Transformação de área externa','Outdoor courtyard transformation','casa-patio','O jardim interno e o piso acabado qualificam o pátio sem alterar os planos de concreto.','Planting and finished paving improve the courtyard while retaining the concrete structure.']
].map(([id,name,en,project,desc,descEn])=>({id,name,en,project,desc,descEn}));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function transformationPage(path,lang){
 if(path!=='/transformacoes')return null;
 const en=lang==='en',t=(a,b)=>en?b:a,q=en?'?lang=en':'';
 const img=(id,alt)=>'<img '+imageAttributes(id,'(max-width: 700px) 100vw, 75vw')+'src="'+asset(id)+'" alt="'+esc(alt)+'" loading="lazy" decoding="async">';
 return {title:t('Transformações','Transformations'),body:'<section class="section transformation-page"><div class="page-heading"><span class="eyebrow accent">Taipora</span><h1>'+t('Antes e depois','Before and after')+'</h1><p>'+t('Seis estudos conceituais com vistas correspondentes para comparar as decisões arquitetônicas.','Six conceptual studies with corresponding views to compare architectural decisions.')+'</p></div>'+
 transformations.map((v,i)=>'<article class="transformation" id="'+v.id+'" data-comparison><header><span class="eyebrow accent">0'+(i+1)+'</span><h2>'+esc(en?v.en:v.name)+'</h2></header><div class="transformation-frame">'+img('transform-'+v.id+'-0',t('Antes','Before')+' · '+(en?v.en:v.name))+img('transform-'+v.id+'-1',t('Depois','After')+' · '+(en?v.en:v.name))+'</div>'+
 '<div class="comparison-controls"><label class="comparison-range">'+t('Comparar vistas','Compare views')+'<input type="range" min="0" max="100" value="50" aria-label="'+t('Divisão entre antes e depois','Before and after split')+'"></label><button class="btn" data-side-by-side aria-pressed="false">'+t('Lado a lado','Side by side')+'</button><button class="btn" data-version="0" aria-pressed="false">'+t('Antes','Before')+'</button><button class="btn" data-version="1" aria-pressed="false">'+t('Depois','After')+'</button><button class="btn" data-compare-full>'+t('Tela cheia','Full screen')+'</button></div>'+
 '<p class="lead">'+esc(en?v.descEn:v.desc)+'</p><a class="text-link" href="/projetos/'+v.project+q+'">'+t('Consultar projeto','View project')+' ↗</a></article>').join('')+'</section>'};
}
