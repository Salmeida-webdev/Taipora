# Revisão do escopo Taipora

Referência de trabalho — escopo aprovado fornecido no projeto, seções 1 a 48. A avaliação abaixo distingue implementação, verificações locais e itens que ainda dependem de homologação.

| Seções | Cobertura |
|---|---|
| 1–3 | Site institucional conceitual, portfólio e jornada de briefing |
| 4–6 | Identidade, navegação responsiva, menu, idiomas e rodapé LMX |
| 7–8 | Hero com três vistas, sete capítulos, controles e ScrollTrigger |
| 9–10 | 12 projetos, seis vistas por galeria, fichas, filtros e visitas vinculadas |
| 11–12 | Casa Itú com dez ambientes, câmera, visita guiada, vistas e detalhes |
| 13–14 | Planta interativa e diretório de ambientes dos 12 projetos |
| 15–17 | Superfícies, iluminação e pontos de interesse na residência principal |
| 18–19 | Seis comparações, biblioteca de materiais e fichas individuais |
| 20–23 | Escritório, equipe, serviços e 13 etapas do processo |
| 24–26 | Favoritos, coleções, briefing em 11 etapas e PDF local |
| 27–28 | Oito artigos, busca, índice, progresso e contato demonstrativo |
| 29–30 | Movimento, ScrollTrigger, controles e movimento reduzido |
| 31–33 | Alternativa sem WebGL, layouts móveis e interface bilíngue |
| 34–35 | Worker, Three.js, GSAP, SVG, IndexedDB e GLB do Blender; ver ressalvas |
| 36–38 | Carregamento progressivo, atributos de imagem, navegação acessível e metadados |
| 39–40 | Eventos locais limitados, eventos D1 validados, CSP e limpeza local |
| 41–42 | Acervo conceitual e etapas representadas no processo |
| 43–45 | Testes automatizados de rotas, navegador, WebGL, PDF, filtros e responsividade |
| 46–48 | Sem gestão interna, login obrigatório, BIM ou integrações pagas |

## Ressalvas

A arquitetura usa módulos JavaScript e renderização no Worker. Astro, React e TypeScript, previstos na lista tecnológica, não são utilizados. O modelo principal e os estudos adicionais são procedurais, com uma peça GLB criada no Blender. A rolagem é nativa com ScrollTrigger, conforme a condição do escopo para adoção do Lenis.

As fotografias são estudos editoriais gerados e podem apresentar diferenças entre vistas. Os modelos 3D são conceituais e não possuem precisão de projeto executivo. A qualidade estética final depende de avaliação humana. As metas de FPS em aparelhos físicos, INP em campo e compatibilidade com leitores de tela e navegadores fora do Chromium ainda exigem homologação.

O contato e o briefing são locais e demonstrativos. Não há envio automático ao escritório. A base D1 registra apenas eventos de navegação validados. A publicação não comprova acesso direto à conta Cloudflare externa.

## Testes

Os testes atuais cobrem rotas em ambos os idiomas, isolamento de versões dos assets, validação HTTP, controles 3D, fallback sem WebGL, referências, PDF e larguras de 320 a 2560 px. Resultados de auditorias antigas não representam automaticamente esta versão.
