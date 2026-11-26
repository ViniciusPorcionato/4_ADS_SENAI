# NEXORA — Informática e eletrônicos

Catálogo de peças de computadores e eletrônicos em Next.js, React e TypeScript, com interface em português do Brasil, tema escuro, detalhes vermelhos e símbolo de chip.

## Executar

Na pasta `imagempecasfront`:

```bash
npm install
npm run dev
```

Abra http://localhost:3000. A página inicial encaminha diretamente para o catálogo em `/Galeria`.

## Catálogo e imagens

O catálogo inicial reúne 20 produtos: placa-mãe, placa de vídeo, processador, memória RAM, SSD NVMe, SSD SATA, disco rígido, fonte, cooler de torre, refrigeração líquida, ventoinha, placas de rede/Wi-Fi/som, cabo SATA, hub USB-C, bateria de notebook, placa de desenvolvimento, dissipador e painel de notebook.

- `public/catalog/`: imagens geradas e versão local de demonstração dos registros.
- `seed/computer-parts/catalog.json`: nomes, palavras-chave e prompts completos usados na geração de cada imagem.
- `seed/computer-parts/import-result.json`: comprovante da importação, com identificadores e hashes SHA-256 conferidos na API.
- `scripts/seed-catalog.mjs`: importação repetível, sem apagar dados e sem duplicar nomes já cadastrados.

As imagens foram geradas pela ferramenta integrada de geração de imagens, uma chamada por produto, e convertidas para JPEG para reduzir o tamanho sem alterar a composição. São ilustrações de componentes genéricos, sem marcas ou especificações comerciais atribuídas.

Para cadastrar novamente o conjunto em um banco vazio, inicie o backend e execute:

```bash
npm run seed:catalog
```

O script usa `IMAGES_API_URL` do ambiente do terminal ou `http://localhost:8080/v1/images`. Ele envia nome, palavras-chave e imagem pelo endpoint real, confere os registros e compara os bytes recebidos da API com os arquivos locais.

A rota `/Galeria?demo=1` mostra os mesmos produtos usando arquivos locais, sem gravar dados e sem substituir silenciosamente respostas da API.

## Rotas e funções

- `/` → `/Galeria`: catálogo público com busca por nome/palavra-chave e filtro PNG/JPEG/GIF.
- `/Formulario`: cadastro de peça com seleção ou arraste de arquivo, prévia, validação e progresso do envio.
- Clique na imagem do cartão para baixar o arquivo original. O botão “Ampliar” abre a visualização.
- Visualizador de imagem com download, dimensões reais, fechamento por Escape e retorno de foco.

## Backend

A aplicação utiliza o backend Spring Boot `imagemPecasBack`. Na pasta do backend, suba o PostgreSQL com `docker compose up -d db` e inicie o Spring com `.\mvnw.cmd spring-boot:run` no Windows ou `./mvnw spring-boot:run` no Linux/macOS.

Para apontar a galeria para outro servidor, copie `.env.example` para `.env.local`, ajuste `IMAGES_API_URL` e reinicie o Next.js. A configuração aceita o endereço do servidor (`http://localhost:8080`) ou o endpoint completo (`http://localhost:8080/v1/images`), como no projeto do professor.

O navegador chama as rotas do Next.js na mesma origem. O Next.js encaminha as requisições aos endpoints do Spring:

- `GET /api/images` → `GET /v1/images?query=...&extension=...`
- `POST /api/images` → `POST /v1/images`, multipart com `name`, `tags` e `file`.
- `GET /api/images/:id` → `GET /v1/images/:id`.

O formulário aceita PNG, JPEG e GIF até 4 MiB, com nome e palavras-chave de até 50 caracteres. Há validação no cliente e no servidor, incluindo a assinatura do arquivo. A confirmação aparece somente após a resposta de sucesso do backend. O progresso indica o envio ao Next.js; ao chegar a 100%, a interface aguarda a gravação no backend.

O DTO atual do backend não retorna palavras-chave; elas são cadastradas e podem ser pesquisadas, mas só aparecem nos cartões reais se a API passar a retornar esse campo.

## Identidade visual

- Fundo `#151619` e superfícies `#202226`.
- Ações em vermelho `#d83240`, destaques `#f0525f`.
- Texto `#eceef2`, secundário `#b4b8c2`, bordas `#373a42`.
- Tipografia Inter; datas `dd/mm/aaaa` e números com formatação `pt-BR`.
- Grade com três colunas no desktop, duas no tablet e uma no celular.
- Estados de erro e sucesso com cores semânticas e navegação acessível por teclado.

## Verificação

```bash
npm run lint
npm test
npm run build
npm run test:integration
```

O teste de integração requer um build concluído e inicia temporariamente o Next.js e uma API de teste em portas livres. Ele confere busca, envio multipart, validações, leitura de imagem e erros do serviço, sem usar o banco real. Para persistir produtos, o backend real e seu banco configurado precisam estar ativos.

A aplicação foi conferida com os roteiros das Aulas 14 e 15. A busca envia `query` e `extension`, permite combinar nome e formato e apresenta um estado vazio quando não encontra peças. O download preserva os bytes originais e o nome com ponto e extensão minúscula; o backend envia `Content-Disposition: attachment` com suporte a acentos, e o proxy Next.js preserva esse cabeçalho.

O `Template` compartilha cabeçalho e rodapé, mostra o spinner somente durante a busca e mantém os resultados na tela com pulsação. `formatBytes` trata Bytes, KB, MB e GB; a API retorna a data como `dd/MM/yyyy`, e a demonstração local continua aceitando ISO.
