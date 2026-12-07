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

## Publicação estática no GitHub Pages

O arquivo `vite.config.ts` já está configurado com `base: './'`, garantindo que o bundle gerado em `dist/` funcione tanto em domínio raiz quanto em subdiretório (`https://usuario.github.io/nome-do-repositorio/`).

### Passo a passo para publicar

1. Gere os arquivos estáticos e valide o projeto localmente:
   ```bash
   npm run lint
   npm run build
   ```
2. **Opção A — Via GitHub Actions (recomendada):**
   - No repositório do GitHub, acesse **Settings → Pages → Build and deployment** e selecione **GitHub Actions**.
   - Adicione um workflow em `.github/workflows/deploy.yml` executando `npm ci`, `npm run build` e publicando a pasta `dist/` com `actions/upload-pages-artifact` e `actions/deploy-pages`.
3. **Opção B — Via branch `gh-pages`:**
   - Envie o conteúdo da pasta `dist/` gerada pelo `npm run build` para a branch `gh-pages` (por exemplo, com `npx gh-pages -d dist`).
   - Em **Settings → Pages**, selecione a branch `gh-pages` e a pasta `/ (root)`.
