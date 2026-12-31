import {projects,rooms,materials} from './data.js';
const briefs=[
 ['Integrar a vida familiar ao jardim sem perder privacidade.','Connect family life to the garden while preserving privacy.','A cobertura em balanço protege a sala e cria uma varanda contínua.','The cantilevered roof shelters the living room and creates a continuous veranda.'],
 ['Organizar uma casa em torno de um terreno profundo.','Organize a house on a deep plot.','O pátio ilumina o núcleo e distribui os percursos.','The courtyard lights the core and organizes circulation.'],
 ['Criar uma chegada acolhedora em um terreno aberto.','Create a welcoming arrival on an open site.','Volumes baixos acompanham o jardim e filtram as vistas.','Low volumes follow the garden and filter views.'],
 ['Ampliar a sensação de espaço em um apartamento compacto.','Enlarge the sense of space in a compact apartment.','A marcenaria contínua integra estar e jantar em tons claros.','Continuous joinery connects living and dining in light tones.'],
 ['Preservar a estrutura aparente e atualizar o uso cotidiano.','Preserve exposed structure while updating daily use.','A cozinha ocupa uma faixa de serviço com aço e madeira escura.','The kitchen occupies a service strip in steel and dark wood.'],
 ['Equilibrar descanso e trabalho em uma planta pequena.','Balance rest and work in a compact plan.','Planos de carvalho organizam armazenamento e iluminação indireta.','Oak planes organize storage and indirect lighting.'],
 ['Criar uma loja com circulação intuitiva e identidade própria.','Create a shop with intuitive circulation and its own identity.','Nichos em cerâmica e prateleiras metálicas orientam a exposição.','Ceramic niches and metal shelving guide the display.'],
 ['Acomodar exposições flexíveis em um espaço de visitação.','Accommodate flexible exhibitions in a public space.','Paredes curvas e luz difusa permitem diferentes percursos.','Curved walls and diffuse light allow varied routes.'],
 ['Conciliar reuniões reservadas e áreas de colaboração.','Balance private meetings and collaborative areas.','Divisórias de vidro e painéis de nogueira definem zonas acústicas.','Glass partitions and walnut panels define acoustic zones.'],
 ['Acolher clientes em um café de pequena escala.','Welcome guests in a small café.','O balcão de pedra verde organiza atendimento e permanência.','A green stone counter organizes service and seating.'],
 ['Implantar uma casa próxima às colinas com vista aberta.','Place a house near the hills with open views.','A cobertura inclinada acompanha o terreno e protege a varanda.','A pitched roof follows the terrain and shelters the veranda.'],
 ['Proteger os interiores da maresia e da insolação direta.','Protect interiors from salt air and direct sun.','Terraços cobertos e pedra clara articulam o interior e a costa.','Covered terraces and pale stone connect the interior to the coast.']
];
export const enriched=projects.map((p,i)=>({...p,challenge:briefs[i][0],challengeEn:briefs[i][1],solution:briefs[i][2],solutionEn:briefs[i][3],gallery:[p.image,p.detail,...[3,4].map(v=>'p-'+p.id+'-'+v),...p.legacyImages],team:i%6}));
export const team=[
 ['Helena Duarte','Diretora de arquitetura','Architecture director','Conceito e direção de projeto','Concept and project direction'],
 ['Rafael Nunes','Arquiteto residencial','Residential architect','Residências e implantação','Homes and site planning'],
 ['Marina Costa','Designer de interiores','Interior designer','Interiores e materialidade','Interiors and materials'],
 ['André Valença','Arquiteto comercial','Commercial architect','Espaços comerciais e corporativos','Commercial and corporate spaces'],
 ['Lívia Prado','Especialista em visualização 3D','3D visualization specialist','Modelagem e iluminação','Modeling and lighting'],
 ['Daniel Moreira','Coordenador de projetos','Project coordinator','Coordenação e acompanhamento','Coordination and follow-up']
].map(([name,role,roleEn,specialty,specialtyEn],i)=>({id:String(i+1),name,role,roleEn,specialty,specialtyEn,image:'team-'+i}));
export const phases=[
 ['Conversa inicial','Initial conversation','Alinhamos objetivos, atendimento e expectativas.','We align objectives, service and expectations.'],
 ['Necessidades','Needs assessment','Organizamos rotinas, prioridades e usuários.','We organize routines, priorities and users.'],
 ['Briefing','Brief','Consolidamos o programa de necessidades.','We consolidate the requirements.'],
 ['Análise do espaço','Site analysis','Estudamos orientação, acesso e condições existentes.','We study orientation, access and existing conditions.'],
 ['Estudo preliminar','Preliminary study','Comparamos alternativas de implantação e circulação.','We compare layouts and circulation.'],
 ['Conceito','Concept','Definimos a relação entre volumes, luz e materiais.','We define relationships between volumes, light and materials.'],
 ['Proposta','Proposal','Desenvolvemos a solução espacial escolhida.','We develop the selected spatial solution.'],
 ['Visualização 3D','3D visualization','Representamos volumes e perspectivas.','We represent volumes and perspectives.'],
 ['Materiais','Materials','Selecionamos acabamentos conforme uso e manutenção.','We select finishes for use and maintenance.'],
 ['Revisões','Revisions','Ajustamos a proposta com o cliente.','We refine the proposal with the client.'],
 ['Projeto executivo','Detailed design','Organizamos a documentação técnica contratada.','We organize the contracted technical documentation.'],
 ['Acompanhamento','Follow-up','Acompanhamos as etapas previstas em contrato.','We follow the stages agreed in the contract.'],
 ['Entrega','Delivery','Apresentamos o conjunto final e as orientações.','We present the final set and guidance.']
].map(([name,en,desc,descEn],i)=>({name,en,desc,descEn,image:['studio-0','studio-2','studio-3','studio-5','p-casa-itu-1','studio-1','p-casa-patio-2','p-casa-horizonte-1','studio-4','p-casa-itu-2','studio-3','p-casa-mare-3','p-casa-itu-4'][i]}));
export const serviceDetails=[
 ['Arquitetura residencial','Residential architecture','Residências, casas de campo e litorâneas.','Homes, country houses and coastal residences.',['casa-itu','casa-patio','casa-horizonte','casa-mare']],
 ['Arquitetura comercial','Commercial architecture','Lojas, restaurantes, cafeterias e espaços de atendimento.','Retail, restaurants, cafés and service spaces.',['boutique-terracota','cafe-oliva','galeria-livre']],
 ['Design de interiores','Interior design','Interiores residenciais, corporativos e comerciais com atenção à materialidade.','Residential, corporate and commercial interiors focused on materials.',['apartamento-aurora','loft-industrial','sede-intervalo']],
 ['Reformas','Renovations','Modernização, redistribuição e reforma de ambientes.','Modernization, layout changes and room renovations.',['apartamento-linha','galeria-livre']],
 ['Serviços complementares','Complementary services','Consultoria, estudos conceituais, marcenaria, visualização e acompanhamento conforme contratação.','Consulting, concept studies, joinery, visualization and follow-up as contracted.',['casa-patio','apartamento-aurora']]
].map(([name,en,desc,descEn,ids],i)=>({id:String(i+1),name,en,desc,descEn,ids,image:['p-casa-itu-1','p-boutique-terracota-1','p-apartamento-aurora-1','p-apartamento-linha-2','studio-4'][i]}));
const detailNames=[
 ['Cobertura em balanço','Cantilevered roof','Concreto aparente','Exposed concrete'],['Painel ripado','Slatted panel','Carvalho','Oak'],
 ['Piso do hall','Hall floor','Travertino','Travertine'],['Esquadria de entrada','Entrance glazing','Vidro canelado','Fluted glass'],
 ['Sofá modular','Modular sofa','Linho natural','Natural linen'],['Mesa de centro','Coffee table','Carvalho','Oak'],
 ['Mesa de jantar','Dining table','Carvalho','Oak'],['Pendente','Pendant light','Bronze escovado','Brushed bronze'],
 ['Ilha de cozinha','Kitchen island','Travertino','Travertine'],['Armário planejado','Custom cabinetry','Carvalho','Oak'],
 ['Cabeceira','Headboard','Carvalho','Oak'],['Rouparia','Linen storage','Linho natural','Natural linen'],
 ['Bancada do banho','Bathroom counter','Travertino','Travertine'],['Painel de vidro','Glass panel','Vidro canelado','Fluted glass'],
 ['Mesa de trabalho','Work desk','Carvalho','Oak'],['Estante','Shelving','Carvalho','Oak'],
 ['Mesa da varanda','Veranda table','Carvalho','Oak'],['Piso externo','Outdoor floor','Concreto aparente','Exposed concrete'],
 ['Borda da piscina','Pool edge','Travertino','Travertine'],['Jardim tropical','Tropical garden','Concreto aparente','Exposed concrete']
];
export const details=detailNames.map(([name,en,material,materialEn],i)=>({id:'d'+i,name,en,material,materialEn,room:rooms[Math.floor(i/2)].id,image:rooms[Math.floor(i/2)].image,measure:i%2?'2,40 × 0,60 m':'3,20 × 1,10 m'}));
export const materialInfo=[
 ['Pedra calcária de veios suaves, indicada para pisos e bancadas com proteção adequada.','Limestone with subtle veining for floors and counters with appropriate protection.'],
 ['Madeira de tonalidade clara, usada em marcenaria e mobiliário.','Light-toned wood used in joinery and furniture.'],
 ['Superfície mineral que evidencia a textura das formas.','A mineral surface that reveals the texture of formwork.'],
 ['Metal acetinado para luminárias e detalhes de acabamento.','Satin metal for lighting and finishing details.'],
 ['Vidro com relevo linear para filtrar vistas e luz.','Textured glass that filters views and light.'],
 ['Tecido natural de textura suave para estofados e cortinas.','Soft natural fabric for upholstery and curtains.']
];
export const faq=[
 ['Como funciona a contratação?','How does contracting work?','A conversa inicial define o programa e a modalidade. O escopo e as etapas são apresentados antes da contratação.','The initial conversation defines the program and service model. Scope and stages are presented before contracting.'],
 ['É possível contratar à distância?','Can the service be remote?','Estudos e reuniões podem ocorrer remotamente. Levantamentos e acompanhamento dependem da localização.','Studies and meetings can take place remotely. Surveys and follow-up depend on location.'],
 ['Quais projetos são atendidos?','What projects are covered?','Residências, interiores, espaços comerciais e corporativos, além de reformas e consultoria.','Homes, interiors, commercial and corporate spaces, renovations and consulting.']
];
