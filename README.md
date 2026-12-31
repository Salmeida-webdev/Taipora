# Taipora — Arquitetura e Interiores

Site institucional conceitual com portfólio, narrativa por rolagem, visitas espaciais, biblioteca de materiais e briefing em português e inglês.

## Desenvolvimento

Requer Node.js 24. Execute `npm ci`, `npm run build` e `npm start`. O servidor local abre em http://localhost:4173 e usa SQLite em memória como adaptador do binding D1.

## Produção

O frontend e a renderização de páginas são preparados por `npm run build:netlify`. O diretório `dist-netlify` contém os recursos estáticos versionados servidos pelo CDN. A função em `netlify/functions/site.mjs` renderiza as rotas. A configuração de publicação está em `netlify.toml`.

O Worker em `cloudflare/events.js` recebe somente eventos de navegação validados e grava no D1. A configuração do binding e do limitador está em `cloudflare/wrangler.toml`. O endpoint aceita apenas as origens de produção indicadas no código. O limitador reduz abuso por endereço de conexão. Não há endpoint público de leitura. O navegador envia eventos diretamente ao Worker em produção. Em desenvolvimento, usa a API local.

Favoritos, coleções, preferências e rascunhos permanecem no dispositivo com IndexedDB e cache local. A página de privacidade permite apagar esses dados. O briefing e o contato têm confirmação demonstrativa local e não enviam dados pessoais ao escritório. Não há autenticação ou painel administrativo no escopo aprovado.

As imagens editoriais representam estudos conceituais. Os modelos das visitas são construídos em Three.js. O arquivo `assets/cadeira-jantar.glb` foi gerado pelo Blender com `blender -b -t 2 --python models/build_furniture.py` e é carregado apenas na visita principal.

## Acervo de imagens

Os arquivos originais estão no arquivo compactado dividido em partes em `asset-packs/`. O build restaura automaticamente a pasta `assets/` e valida os checksums. Para editar imagens, execute o build, altere os arquivos em `assets/` e execute `node scripts/pack-assets.mjs` para atualizar os pacotes versionados.

## Verificação

Execute `npm run build:netlify`, `npm test` e `node scripts/netlify-test.mjs`. Com o servidor local ativo, execute `node scripts/scope-test.mjs`, `node scripts/extended-test.mjs`, `node scripts/tours-test.mjs` e `node scripts/browser-test.mjs`. Os testes de navegador usam Chromium em Linux. Consulte `AUDITORIA.md` para critérios e limitações.

Fontes Anybody e Public Sans distribuídas sob SIL Open Font License.

Desenvolvido por LMX Soluções Digitais/Segundo Almeida.
