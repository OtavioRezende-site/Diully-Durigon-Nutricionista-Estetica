# Site Institucional Modelo — Nutricionista Clínica e Esportiva

Projeto demonstrativo de site editorial e comercial para nutricionistas, construído com **React**, **TypeScript**, **Vite** e **Tailwind CSS**, com conteúdo, identidade visual e estrutura de seções centralizados em `src/site.config.ts`.

> **Personagem demonstrativa:** Marina Duarte (fictícia). Consulte [`PERSONALIZACAO.md`](./PERSONALIZACAO.md) para adaptar o projeto a uma profissional real.

## Estrutura principal

- `src/site.config.ts` — Configuração centralizada de identidade, textos, mídias, seções ativas, contatos, localização e `demoMode`.
- `src/components/` — Seções independentes (`Header`, `Hero`, `Apresentacao`, `AreasAtuacao`, `Etapas`, `Diferenciais`, `Modalidades`, `Planos`, `Depoimentos`, `PreContato`, `FAQ`, `Localizacao`, `ChamadaFinal`, `Rodape`, `WhatsAppFloat`).
- `PERSONALIZACAO.md` — Dicionário completo de variáveis e instruções de reutilização para o Muse AI.

## Desenvolvimento local

```bash
npm install
npm run dev
```

Verificação de tipos e build de produção:

```bash
npm run lint
npm run build
npm run preview
```

## Publicação no GitHub Pages

O projeto já inclui:

- `vite.config.ts` configurado com `base: './'` (compatível com subdiretórios como `https://usuario.github.io/Modelo-LP-Nutricionista/`).
- `.github/workflows/deploy.yml` pronto para compilar o app (`npm run build`) e publicar a pasta `dist/` automaticamente a cada push na branch `main`.
- `public/.nojekyll` para evitar bloqueios do Jekyll em arquivos estáticos.

> **Importante:** Não use a opção **Deploy from a branch → `main` / `/ (root)`**, pois ela serve o `index.html` sem compilação e gera tela branca no navegador.

### Como ativar no repositório do GitHub

1. Envie o código atualizado (incluindo `.github/workflows/deploy.yml`) para a branch `main`.
2. No GitHub, abra **Settings → Pages → Build and deployment**.
3. Em **Source**, troque **Deploy from a branch** para **GitHub Actions**.
4. *(Opcional — mapa do Google Maps)* Caso queira exibir o mapa interativo no link publicado, adicione o segredo `VITE_GOOGLE_MAPS_API_KEY` em **Settings → Secrets and variables → Actions** e autorize o domínio `https://*.github.io/*` nas restrições HTTP da chave no Google Cloud.
5. Aguarde a execução do workflow **Deploy to GitHub Pages** na aba **Actions** (ou clique em **Run workflow**).

