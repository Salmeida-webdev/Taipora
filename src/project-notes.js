import {projects} from './data.js';
// Conceptual design notes for the individual portfolio studies.
const notes=[
 ['A chegada atravessa o jardim e revela a piscina ao fundo.','Arrival passes through the garden and reveals the pool beyond.','A cobertura protege a sala e liga o jantar à varanda.','The roof shelters the living room and connects dining to the veranda.','420'],
 ['O lote profundo recebe luz pelo pátio central.','The deep plot receives daylight through its central courtyard.','A galeria contorna o jardim e separa a área íntima da social.','A gallery circles the garden and separates private and social areas.','620'],
 ['A implantação acompanha a vista aberta do jardim.','The layout follows the open garden view.','Pavilhões baixos conectam estar, cozinha e terraço.','Low pavilions connect living, kitchen and terrace.','960'],
 ['As janelas existentes orientam a área social do apartamento.','Existing windows orient the apartment’s social area.','A marcenaria contínua reúne estar e jantar junto à luz natural.','Continuous joinery connects living and dining near daylight.',''],
 ['A estrutura industrial existente orienta a intervenção.','The existing industrial structure informs the intervention.','A cozinha linear libera o centro para estar e trabalho.','A linear kitchen frees the centre for living and work.',''],
 ['A planta compacta exige circulação direta entre os cômodos.','The compact plan needs direct circulation between rooms.','Armários contínuos integram armazenamento e bancada de trabalho.','Continuous cabinetry integrates storage and a work surface.',''],
 ['Os vãos em arco enquadram a rua e a vitrine.','Arched openings frame the street and display window.','Nichos e balcão orientam o percurso pela loja.','Niches and a counter guide the route through the shop.',''],
 ['A luz difusa permite observar exposições em diferentes percursos.','Diffuse light supports exhibitions along different routes.','Paredes curvas dividem as salas sem interromper a circulação.','Curved walls divide the galleries without interrupting circulation.',''],
 ['A área de trabalho combina concentração e colaboração.','The workplace combines focus and collaboration.','Salas envidraçadas separam reuniões e estações abertas.','Glazed rooms separate meetings and open workstations.',''],
 ['A varanda aproxima a cafeteria da rua e do jardim.','The terrace connects the café to the street and garden.','O balcão de pedra verde organiza pedido e retirada.','The green stone counter organizes ordering and collection.',''],
 ['A cobertura inclinada acompanha as colinas do terreno.','The pitched roof follows the hillside terrain.','O alpendre protege a sala e oferece uma área de permanência externa.','The porch shelters the living room and provides outdoor seating.','740'],
 ['A implantação abre a área social para o horizonte costeiro.','The layout opens social spaces to the coastal horizon.','Terraços cobertos filtram o sol antes das esquadrias.','Covered terraces filter sunlight before it reaches the glazing.','820']
];
const roomSets=[
 ['fachada','hall','estar','jantar','cozinha','suite','banheiro','escritorio','varanda','piscina'],
 ['hall','estar','jantar','cozinha','suite','varanda'],['fachada','hall','estar','cozinha','suite','escritorio','varanda'],
 ['estar','jantar','cozinha','suite','banheiro'],['estar','jantar','cozinha','escritorio'],['estar','cozinha','suite','escritorio'],
 ['fachada','hall','estar'],['hall','estar','escritorio'],['hall','estar','escritorio','jantar'],['hall','jantar','cozinha','varanda'],
 ['fachada','estar','cozinha','suite','varanda','piscina'],['fachada','estar','jantar','suite','varanda','piscina']
];
export const projectNotes=Object.fromEntries(projects.map((p,i)=>[p.id,{site:notes[i][0],siteEn:notes[i][1],layout:notes[i][2],layoutEn:notes[i][3],lot:notes[i][4],rooms:roomSets[i],team:i%6}]));
