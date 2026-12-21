# Devocional 2027 — como publicar no GitHub Pages

## Etapa 1 — Criar o repositório
1. Entre em github.com e clique em **New repository**.
2. Nome: `devocional-2027`. Marque **Public** (o GitHub Pages grátis exige repositório público).
3. Clique em **Create repository**.

## Etapa 2 — Enviar os arquivos
1. Na página do repositório, clique em **uploading an existing file**.
2. Arraste **o conteúdo** desta pasta (index.html, style.css, app.js, sw.js, manifest.webmanifest e as pastas `data` e `icons`). O `index.html` precisa ficar na raiz, não dentro de outra pasta.
3. Clique em **Commit changes**.

## Etapa 3 — Ligar o GitHub Pages
1. No repositório, vá em **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Branch: **main**, pasta **/ (root)**. Clique em **Save**.
4. Em 1 ou 2 minutos o endereço aparece no topo: `https://SEU-USUARIO.github.io/devocional-2027/`.

## Etapa 4 — Instalar no celular
- **iPhone:** abra o endereço no Safari → botão Compartilhar → **Adicionar à Tela de Início**.
- **Android:** abra no Chrome → menu ⋮ → **Instalar app** (ou Adicionar à tela inicial).

## Etapa 5 — Lembrete diário
No app, toque no sino → escolha o horário → **Adicionar à agenda**. Isso cria um evento diário em 2027 na agenda do celular, que avisa todo dia.

## Como adicionar os próximos meses
Cada mês é um arquivo em `data/`: `01.json` (janeiro) até `12.json` (dezembro), com um item por dia:

```json
{"titulo":"...","referencia":"Livro 1:1","reflexao":"...","oracao":"..."}
```

Para atualizar: no repositório, entre na pasta `data` → **Add file → Upload files** → envie o novo mês. Depois abra `sw.js`, troque `v1` por `v2` na linha `VERSAO` e salve, para os celulares baixarem a versão nova.

## Observações
- Leitura, sequência e anotações ficam salvas **só no celular** (no navegador). Se apagar os dados do navegador ou trocar de aparelho, elas se perdem.
- O app mostra só a referência do versículo; o texto deve ser lido na sua Bíblia NVI.
