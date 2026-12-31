export const projects = [
 ['casa-itu','Casa Itú','Residência','Residence','Tropical contemporâneo','Contemporary tropical','Itu, SP',420,2025,'a-0','e-0','Concreto, madeira e vidro','A integração entre a paisagem e os espaços de convivência orienta os grandes planos horizontais.','Landscape and gathering spaces meet through expansive horizontal planes.'],
 ['casa-patio','Casa Pátio','Residência','Residence','Modernismo brasileiro','Brazilian modernism','Campinas, SP',385,2024,'b-0','e-4','Concreto, pedra e madeira','Um pátio central organiza a circulação e filtra a luz ao longo do dia.','A central courtyard organizes circulation and filters daylight throughout the day.'],
 ['casa-horizonte','Casa Horizonte','Residência','Residence','Contemporâneo','Contemporary','Brasília, DF',510,2025,'g-5','g-0','Pedra, madeira e vidro','Volumes discretos enquadram o jardim e criam uma chegada gradual.','Quiet volumes frame the garden and create a gradual arrival.'],
 ['apartamento-aurora','Apartamento Aurora','Apartamento','Apartment','Minimalismo quente','Warm minimalism','São Paulo, SP',185,2025,'a-2','e-2','Travertino, linho e madeira','Uma paleta tátil e clara amplia a percepção de luz nos espaços integrados.','A tactile, light palette enhances daylight in the connected rooms.'],
 ['loft-industrial','Loft Industrial','Apartamento','Apartment','Industrial','Industrial','São Paulo, SP',142,2024,'a-3','e-3','Metal, madeira e concreto','A estrutura aparente encontra a precisão da marcenaria escura.','Exposed structure meets precise dark joinery.'],
 ['apartamento-linha','Apartamento Linha','Apartamento','Apartment','Escandinavo','Scandinavian','Curitiba, PR',128,2025,'b-2','e-5','Carvalho, linho e vidro','Madeira clara e linhas contínuas dão unidade aos ambientes privados.','Light oak and continuous lines unify the private rooms.'],
 ['boutique-terracota','Boutique Terracota','Comercial','Commercial','Contemporâneo','Contemporary','Rio de Janeiro, RJ',220,2024,'b-3','f-0','Cerâmica, metal e madeira','A materialidade quente estabelece uma experiência de compra acolhedora.','Warm materials create a welcoming retail experience.'],
 ['galeria-livre','Galeria Livre','Comercial','Commercial','Minimalista','Minimalist','Recife, PE',310,2025,'c-0','f-1','Gesso, madeira e pedra','Paredes curvas conduzem a visita e oferecem suporte à arte.','Curved partitions guide visitors and support the artwork.'],
 ['sede-intervalo','Sede Intervalo','Corporativo','Corporate','Contemporâneo','Contemporary','São Paulo, SP',860,2025,'c-1','f-2','Vidro, nogueira e metal','Salas transparentes equilibram colaboração e concentração.','Transparent meeting rooms balance collaboration and focus.'],
 ['cafe-oliva','Café Oliva','Restaurante','Restaurant','Mediterrâneo','Mediterranean','João Pessoa, PB',175,2024,'c-2','f-3','Pedra, madeira e cerâmica','O balcão em pedra verde ancora uma atmosfera de encontro.','A green stone counter anchors a gathering atmosphere.'],
 ['sitio-vento','Sítio Vento','Casa de campo','Country house','Rural contemporâneo','Contemporary rural','Gravatá, PE',295,2025,'c-3','f-4','Pedra, madeira e telha','A cobertura inclinada acompanha a topografia e abre vistas para as colinas.','A pitched roof follows the terrain and opens views to the hills.'],
 ['casa-mare','Casa Maré','Litorânea','Coastal','Mediterrâneo tropical','Tropical Mediterranean','Trancoso, BA',460,2025,'a-1','e-1','Pedra clara, madeira e vidro','A pedra clara e os terraços protegidos aproximam a casa do mar.','Pale stone and sheltered terraces bring the house closer to the sea.']
].map(([id,name,category,en,style,styleEn,city,area,year,image,detail,materials,desc,descEn])=>({id,name,category,en,style,styleEn,city,area,year,image,detail,materials,desc,descEn}));
// The four project-specific views lead each gallery. Earlier studies remain available as supplementary references.
projects.forEach(p=>{p.legacyImages=['p-'+p.id+'-5','p-'+p.id+'-6'];p.image='p-'+p.id+'-1';p.detail='p-'+p.id+'-2';if(['casa-patio','apartamento-aurora','casa-mare'].includes(p.id))p.image='editorial-'+p.id});
export const rooms=[
 ['fachada','Fachada','Facade','hero',86],['hall','Hall de entrada','Entrance hall','d-0',18],
 ['estar','Sala de estar','Living room','d-1',42],['jantar','Sala de jantar','Dining room','b-1',26],
 ['cozinha','Cozinha integrada','Kitchen','d-2',24],['suite','Suíte principal','Primary suite','d-3',32],
 ['banheiro','Banheiro da suíte','En suite bathroom','g-0',16],['escritorio','Escritório','Office','g-1',20],
 ['varanda','Varanda gourmet','Outdoor dining','g-2',30],['piscina','Piscina e jardim','Pool and garden','g-3',65]
].map(([id,name,en,image,area])=>({id,name,en,image,area}));
export const materials=[
 ['travertino','Travertino','Travertine','m-0','Pedra','Stone'],['carvalho','Carvalho','Oak','m-1','Madeira','Wood'],
 ['concreto','Concreto aparente','Exposed concrete','m-2','Concreto','Concrete'],['bronze','Bronze escovado','Brushed bronze','m-3','Metal','Metal'],
 ['vidro','Vidro canelado','Fluted glass','m-4','Vidro','Glass'],['linho','Linho natural','Natural linen','m-5','Tecido','Fabric']
].map(([id,name,en,image,category,categoryEn])=>({id,name,en,image,category,categoryEn}));
export const articles=[
 ['luz','A luz como matéria','Light as a material','g-1','A orientação das aberturas e a profundidade dos beirais modulam a luz ao longo do dia. Superfícies claras a distribuem pelo espaço, enquanto materiais naturais revelam variações sutis.','The orientation of openings and the depth of overhangs shape daylight throughout the day. Pale surfaces distribute it, while natural materials reveal subtle variations.'],
 ['texturas','O encontro das texturas','The meeting of textures','m-0','Pedra, madeira e tecido oferecem diferentes respostas à luz e ao toque. A escolha considera a manutenção, o uso cotidiano e a continuidade visual entre ambientes.','Stone, wood and fabric respond differently to light and touch. Selection considers maintenance, daily use and visual continuity.'],
 ['patios','Pátios e a paisagem','Courtyards and landscape','e-4','O pátio aproxima a vegetação da vida cotidiana. Sua posição pode favorecer ventilação, privacidade e vistas internas ao longo dos percursos.','The courtyard brings planting into daily life. Its position can support ventilation, privacy and interior views.']
].map(([id,name,en,image,body,bodyEn])=>({id,name,en,image,body,bodyEn}));
export const services=[
 ['Arquitetura residencial','Residential architecture','hero'],['Arquitetura comercial','Commercial architecture','c-0'],
 ['Design de interiores','Interior design','a-2'],['Reformas','Renovations','b-0'],
 ['Consultoria','Consulting','m-1']
];
export const pick=(x,lang)=>lang==='en'?(x.en??x.name):x.name;
export const asset=(id)=>'/media/'+id+'.webp';

const moreMaterials=[
 ['marmore','Mármore branco','White marble','Pedra','Stone'],['basalto','Basalto','Basalt','Pedra','Stone'],['arenito','Arenito','Sandstone','Pedra','Stone'],
 ['granito','Granito cinza','Grey granite','Pedra','Stone'],['terrazzo','Terrazzo','Terrazzo','Pedra','Stone'],['calcario','Calcário','Limestone','Pedra','Stone'],
 ['nogueira','Nogueira','Walnut','Madeira','Wood'],['freixo','Freixo','Ash','Madeira','Wood'],['teca','Teca','Teak','Madeira','Wood'],
 ['carvalho-escuro','Carvalho escuro','Dark oak','Madeira','Wood'],['bambu','Bambu','Bamboo','Madeira','Wood'],['pinus','Pinus','Pine','Madeira','Wood'],
 ['aco','Aço escovado','Brushed steel','Metal','Metal'],['cobre','Cobre acetinado','Satin copper','Metal','Metal'],['metal-preto','Metal preto','Black metal','Metal','Metal'],
 ['la','Lã marfim','Ivory wool','Tecido','Fabric'],['tecido-oliva','Tecido oliva','Olive upholstery','Tecido','Fabric'],['linho-ferrugem','Linho ferrugem','Rust linen','Tecido','Fabric']
];
materials.push(...moreMaterials.map(([id,name,en,category,categoryEn],i)=>({id,name,en,category,categoryEn,image:'mat-'+i})));
articles.push(...[
 ['ventilacao','Ventilação e conforto','Ventilation and comfort','p-casa-itu-1','A ventilação cruzada depende da posição das aberturas e das condições do entorno. O percurso do ar orienta a implantação e a distribuição dos ambientes.','Cross ventilation depends on openings and surroundings. Airflow informs site planning and room layout.'],
 ['marcenaria','Marcenaria e proporção','Joinery and proportion','p-apartamento-linha-2','A marcenaria integra armazenamento e superfícies de uso. Medidas, ferragens e circulação devem ser estudadas em conjunto.','Joinery integrates storage and work surfaces. Dimensions, hardware and circulation should be studied together.'],
 ['reforma','Camadas de uma reforma','Layers of renovation','p-loft-industrial-2','Uma reforma começa pelo reconhecimento das estruturas e instalações existentes. A intervenção organiza prioridades e preserva elementos de valor.','Renovation begins by understanding existing structure and services. The intervention sets priorities and preserves valuable elements.'],
 ['fachadas','Fachadas e proteção solar','Facades and solar shading','p-casa-mare-3','Brises, beirais e varandas ajudam a controlar a incidência solar. A orientação da fachada determina a profundidade e a posição da proteção.','Shading screens, eaves and verandas help control sunlight. Facade orientation informs the depth and position of protection.'],
 ['percursos','Percursos no espaço','Spatial circulation','p-galeria-livre-2','A sequência dos ambientes influencia a orientação e a experiência de uso. Transições claras tornam os percursos mais intuitivos.','The sequence of rooms influences orientation and use. Clear transitions make routes more intuitive.']
].map(([id,name,en,image,body,bodyEn])=>({id,name,en,image,body,bodyEn})));

export function materialNames(s,lang){
 if(lang!=='en')return s;
 const names={'Concreto':'Concrete','concreto':'concrete','madeira':'wood','vidro':'glass','pedra':'stone','Travertino':'Travertine','linho':'linen','metal':'metal','Cerâmica':'Ceramic','Gesso':'Plaster','nogueira':'walnut','Carvalho':'Oak','telha':'roof tile','Pedra':'Stone'};
 return s.replace(/[A-Za-zÀ-ÿ]+/g,w=>names[w]||w);
}
materials.push(
 {id:'ceramica',name:'Cerâmica esmaltada',en:'Glazed ceramic',image:'material-ceramica',category:'Revestimento',categoryEn:'Cladding'},
 {id:'cal-ocre',name:'Cal ocre',en:'Ochre lime plaster',image:'material-cal-ocre',category:'Superfície decorativa',categoryEn:'Decorative surface'}
);
