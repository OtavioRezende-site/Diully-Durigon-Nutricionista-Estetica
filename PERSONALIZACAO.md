# Guia de Personalização para o Muse AI (`src/site.config.ts`)

Este documento orienta a personalização rápida e segura deste modelo para novas nutricionistas, preservando a arquitetura visual, a responsividade, a linguagem de movimento, os ícones oficiais de marca e a acessibilidade originais.

> **Regra fundamental de integridade:** Nunca preencha campos ausentes com informações inventadas. Se a profissional não forneceu número de registro (CRN), formação, tempo de experiência, preços, depoimentos autorizados ou endereço confirmado, mantenha esses dados vazios ou com a respectiva seção desabilitada.

---

## 1. Mapa de variáveis em `src/site.config.ts`

| Variável | Informação esperada | Seção em que aparece | Exemplo de preenchimento | Obrigatoriedade |
| :--- | :--- | :--- | :--- | :--- |
| `professional.name` | Nome completo ou assinatura principal da nutricionista | Apresentação, Rodapé, fallbacks de imagem | `'Camila Nogueira'` | Obrigatório |
| `professional.shortName` | Nome curto usado na saudação do pré-contato | Pré-contato | `'Camila'` | Obrigatório |
| `professional.title` | Título profissional exibido | Rodapé | `'Nutricionista Clínica'` | Obrigatório |
| `professional.registration` | Registro profissional oficial (ex.: CRN), quando informado | Apresentação, Rodapé | `'CRN-3 00000'` | Opcional |
| `professional.cityTag` | Indicação breve de cidade ou abrangência | Rodapé | `'Campinas · Presencial e Online'` | Obrigatório |
| `professional.bio.heading` | Título da seção de apresentação | Apresentação | `'Conheça Camila Nogueira'` | Obrigatório |
| `professional.bio.lead` | Frase de abertura em destaque | Apresentação | `'Cuidado nutricional alinhado à sua rotina.'` | Obrigatório |
| `professional.bio.paragraphs` | Parágrafos breves da apresentação profissional | Apresentação | `['Primeiro parágrafo...', 'Segundo parágrafo...']` | Obrigatório |
| `professional.bio.pillars` | 3 pilares curtos da abordagem (`label` e `description`) | Apresentação | `[{ label: 'Escuta ativa', description: '...' }]` | Obrigatório |
| `professional.portrait` | Retrato vertical (`3:4`), texto alternativo, `objectPosition` e legenda | Apresentação | `{ src: retratoImg, alt: '...', objectPosition: '50% 18%', caption: '...' }` | Obrigatório |
| `brand.logo.wordmark` | Nome exibido no topo e no rodapé | Cabeçalho e Rodapé | `'Camila Nogueira'` | Obrigatório |
| `brand.colors` | Paleta de 5 cores (`warmWhite`, `deepGreen`, `supportSand`, `darkText`, `lightGreen`) | Site inteiro | `{ warmWhite: '#F7F5EF', deepGreen: '#183D32', ... }` | Obrigatório |
| `brand.fonts` | Famílias tipográficas `serif` (títulos) e `sans` (corpo/interface) | Site inteiro | `{ serif: '"Cormorant Garamond", Georgia, serif', sans: '"Plus Jakarta Sans", sans-serif' }` | Obrigatório |
| `hero.identification` | Linha curta acima do título principal | Hero | `'Camila Nogueira • Nutricionista'` | Obrigatório |
| `hero.headline` | Título principal único (`<h1>`) da abertura | Hero | `'Uma alimentação possível para os seus dias.'` | Obrigatório |
| `hero.subheadline` | Texto curto de apoio | Hero | `'Acompanhamento individualizado...'` | Obrigatório |
| `hero.primaryCta` | Rótulo e âncora do CTA principal | Hero | `{ label: 'Agendar minha consulta', href: '#pre-contato' }` | Obrigatório |
| `hero.secondaryCta` | Rótulo e âncora do link secundário | Hero | `{ label: 'Conheça o acompanhamento', href: '#etapas' }` | Obrigatório |
| `hero.videos` | Ativação (`enabled`) e URLs dos vídeos `desktop` (`16:9`) e `mobile` (`9:16`) | Hero | `{ enabled: true, desktop: { mp4Url: '/videos/hero-16-9.mp4', aspectRatio: '16:9' }, ... }` | Opcional |
| `hero.covers` | Imagens de capa e textos alternativos para desktop (`16:9`) e mobile (`9:16`) | Hero | `{ desktopSrc: heroDesktop, desktopAlt: '...', mobileSrc: heroMobile, mobileAlt: '...' }` | Obrigatório |
| `hero.framing` | `objectPosition` independente para desktop e mobile | Hero | `{ desktopObjectPosition: '70% 30%', mobileObjectPosition: '50% 16%' }` | Obrigatório |
| `content.areas.items` | Lista interativa de áreas (`id`, `number`, `title`, `shortDescription`, `details`, `focusPoints`, `image`) | Áreas de atuação | `[{ id: 'clinica', number: '01', title: 'Nutrição clínica', ... }]` | Obrigatório (se seção ativa) |
| `content.steps.items` | Sequência numerada das 4 etapas do atendimento | Como funciona | `[{ step: '01', title: 'Primeiro contato', description: '...' }]` | Obrigatório (se seção ativa) |
| `content.differentials` | Imagem ampla e 3 diferenciais curtos | Diferenciais | `{ image: {...}, items: [...] }` | Obrigatório (se seção ativa) |
| `content.modalities.items` | Blocos de atendimento (`presencial` e `online`) com `enabled`, descrição, imagem e CTA | Modalidades | `[{ id: 'presencial', enabled: true, ... }]` | Obrigatório (se seção ativa) |
| `content.plans` | Catálogo compartilhado de benefícios (`featureCatalog`), valores (`price`, `priceNote`) e lista de planos | Planos | `{ featureCatalog: [...], items: [{ name: '...', price: 'R$ ...', includedFeatureIds: [...] }] }` | Opcional |
| `content.testimonials.items` | Depoimentos reais e autorizados (`author`, `context`, `quote`) | Depoimentos | `[{ id: '1', author: 'Nome', context: '...', quote: '...' }]` | Opcional |
| `content.preContact` | Perguntas, opções dos 3 passos e rótulos de interface | Pré-contato | `{ stepTitles: [...], objectives: [...], ... }` | Obrigatório (se seção ativa) |
| `content.faq.items` | Perguntas e respostas curtas | FAQ | `[{ question: '...', answer: '...' }]` | Obrigatório (se seção ativa) |
| `content.finalCta` | Título, apoio e botão da chamada final | Chamada final | `{ eyebrow: '...', title: '...', subtitle: '...', ctaLabel: '...', href: '#pre-contato' }` | Opcional |
| `contact.whatsapp` | Número completo com DDI/DDD (`number`), texto de exibição e mensagem padrão | Botão flutuante, Pré-contato, Rodapé | `{ number: '5511988887777', display: '(11) 98888-7777', defaultMessage: '...', baseUrl: '' }` | Obrigatório em produção |
| `contact.instagram` | `@` exibido (`handle`) e URL completa do perfil (`url`) | Rodapé | `{ handle: '@camilanogueira.nutri', url: 'https://instagram.com/camilanogueira.nutri' }` | Opcional |
| `contact.email` | Endereço e link `mailto:` | Pré-contato, Rodapé | `{ address: 'contato@camilanogueira.com.br', mailto: 'mailto:...' }` | Obrigatório em produção |
| `contact.hours` | Dias e horários de atendimento | Pré-contato, Localização | `'Segunda a sexta, das 9h às 18h'` | Opcional |
| `location.addressConfirmed` | Indica se há endereço real confirmado (`true` ativa mapa e rotas) | Localização | `true` | Obrigatório em produção |
| `location.address` | Rua, complemento, cidade/estado e CEP | Localização | `{ street: 'Rua...', complement: 'Sala...', cityState: '...', zipCode: '...' }` | Obrigatório se presencial confirmado |
| `location.map` | Coordenadas confirmadas (`center`), `zoom` e `mapId` do Google Maps | Localização | `{ center: { lat: -23.5614, lng: -46.6559 }, zoom: 16, demoCenter: { lat: -14.235, lng: -51.9253 }, demoZoom: 4, mapId: 'DEMO_MAP_ID' }` | Opcional |
| `location.routeLinks` | URLs reais para Google Maps (`google-maps`) e Waze (`waze`) | Localização | `[{ id: 'google-maps', label: 'Google Maps', url: 'https://maps.google.com/...' }]` | Opcional |
| `settings.demoMode` | Quando `true`, bloqueia aberturas externas fictícias e exibe avisos de demonstração | Site inteiro | `false` (em produção) | Obrigatório |
| `settings.demoNotice` | Texto discreto no rodapé quando em modo demonstrativo | Rodapé | `'Projeto demonstrativo. Profissional e conteúdo ilustrativos.'` | Opcional |
| `settings.headerCtaLabel` | Texto do botão principal do cabeçalho | Cabeçalho | `'Agendar consulta'` | Obrigatório |
| `settings.navigation` | Links curtos do cabeçalho e rodapé vinculados a `sectionKey` | Cabeçalho e Rodapé | `[{ label: 'Sobre', href: '#apresentacao', sectionKey: 'presentation' }]` | Obrigatório |
| `settings.sections` | Chaves booleanas para ligar/desligar qualquer seção opcional | Página inteira | `{ presentation: true, ..., testimonials: false }` | Obrigatório |

---

## 2. Como trocar a paleta mantendo a hierarquia visual (60–30–10)

As variáveis em `brand.colors` são sincronizadas automaticamente na inicialização (`src/main.tsx`) para as custom properties CSS `--brand-*`. Para manter legibilidade, contraste WCAG AA e a proporção aproximada **60% claro / 30% escuro / 10% apoio**:

1. **`warmWhite` (60% — fundo principal):** escolha um neutro muito claro e levemente aquecido ou neutro (`#F7F5EF`, `#FAF9F6`, `#F4F5F2`). Evite branco puro `#FFFFFF` com alto brilho ou tons escuros aqui.
2. **`deepGreen` (30% — blocos de contraste e CTAs):** escolha uma cor profunda e escura com contraste mínimo de 7:1 contra o texto claro (`#183D32`, `#1F352E`, `#243440`, `#3A2B26`).
3. **`supportSand` (10% — detalhes, numeração e bordas sutis):** use um tom intermediário dessaturado para números editoriais, linhas e realces (`#B6A58A`, `#C2A887`, `#9CA89A`).
4. **`darkText`:** mantenha grafite ou carvão escuro para leitura confortável sobre `warmWhite` (`#202A25`, `#1D2320`).
5. **`lightGreen`:** use uma versão muito suave da cor estrutural para superfícies de apoio e cartões leves (`#E6EDE6`, `#EAEFE8`).

> **Importante:** Não ative troca automática para modo escuro do aparelho; o site foi projetado para preservar identidade luminosa constante.

---

## 3. Como substituir as fontes sem perder a escala tipográfica

1. Carregue no máximo **duas famílias** no `<head>` do arquivo `index.html` (uma serifada expressiva para títulos `h1–h3` e uma sans-serif limpa para leitura e botões).
2. Atualize os nomes equivalentes em `brand.fonts.serif` e `brand.fonts.sans` dentro de `src/site.config.ts`.
3. Mantenha os pesos `400` e `500` (e `600` na sans-serif) para preservar a fluidez de `.heading-h1`, `.heading-h2`, `.heading-h3` e `.body-editorial` definidas em `src/index.css`.

---

## 4. Como trocar retratos e imagens

1. Salve as novas fotografias em `src/assets/images/` e importe-as no topo de `src/site.config.ts`. O import estático garante que o Vite faça o empacotamento correto inclusive em subdiretórios do GitHub Pages.
2. Respeite as proporções recomendadas para evitar cortes indesejados:
   - **Hero Desktop (`hero.covers.desktopSrc`):** horizontal `16:9` (ex.: `1920x1080`), com a profissional posicionada à direita e espaço livre à esquerda para o título.
   - **Hero Mobile (`hero.covers.mobileSrc`):** vertical `9:16` (ex.: `1080x1920`), com o rosto no terço superior-médio e área mais tranquila embaixo para o texto.
   - **Apresentação (`professional.portrait.src`):** vertical `3:4` (ex.: `900x1200`).
   - **Áreas, Diferenciais, Modalidades e Localização:** `4:3` ou `16:10` (ex.: `1200x900`).
3. Sempre preencha o campo `alt` descrevendo fielmente o conteúdo da imagem real.

---

## 5. Como inserir vídeos horizontal e vertical na Hero

1. Exporte duas versões leves e otimizadas (sem áudio necessário):
   - `desktop`: proporção `16:9` horizontal (`.mp4` / `.webm`), exibida em desktop e tablet (`>= 768px`).
   - `mobile`: proporção `9:16` vertical (`.mp4` / `.webm`), exibida no celular (`< 768px`).
2. Hospede os arquivos em `public/` (por exemplo `public/assets/...`) ou URLs HTTPS confiáveis.
3. Preencha `hero.videos.desktop` e `hero.videos.mobile` em `src/site.config.ts` e altere `hero.videos.enabled` para `true`.
4. O componente `Hero.tsx` carrega apenas o vídeo correspondente ao dispositivo ativo e inicia a reprodução diretamente em loop infinito silencioso de fundo (`autoPlay`, `muted`, `loop`, `playsInline`), sem exibir foto de capa antes do vídeo.

---

## 6. Como ajustar os enquadramentos (`objectPosition`)

Use CSS `object-position` em `hero.framing`, `professional.portrait.objectPosition` e nos objetos de imagem das seções:
- `'50% 15%'`: prioriza o topo (ideal para retratos verticais preservando cabeça e olhos).
- `'70% 30%'`: desloca o foco para o lado direito superior (ideal para hero desktop com texto à esquerda).
- `'50% 50%'`: centralizado (ideal para composições de mesa e alimentos).

---

## 7. Como habilitar ou desabilitar seções

No objeto `settings.sections` em `src/site.config.ts`:
- Defina `false` para ocultar qualquer seção opcional (`presentation`, `areas`, `steps`, `differentials`, `modalities`, `plans`, `testimonials`, `preContact`, `faq`, `location`, `finalCta`).
- A página se reorganiza automaticamente sem deixar espaços vazios e os links correspondentes em `Header` e `Rodape` são ocultados automaticamente.
- Em `content.modalities.items`, cada item (`presencial` e `online`) possui sua própria chave `enabled` para atender profissionais que trabalham apenas online ou apenas presencialmente.
- Mantenha `testimonials: false` enquanto não houver relatos reais e autorizados; quando houver, preencha `content.testimonials.items` e altere para `true`.

---

## 8. Como configurar contatos e localização

1. Em `contact.whatsapp`:
   - `number`: apenas dígitos com código do país e DDD (ex.: `'5511999998888'`).
   - `display`: formato visual exibido no texto (ex.: `'(11) 99999-8888'`).
   - `defaultMessage`: mensagem inicial enviada quando o visitante acionar o contato direto.
2. Em `contact.instagram`: informe `handle` (`'@usuario'`) e `url` (`'https://instagram.com/usuario'`).
3. Em `contact.email`: atualize `address` e `mailto`.
4. Em `location`:
   - Preencha `clinicName`, `address` (`street`, `complement`, `cityState`, `zipCode`) e `reference`.
   - Informe `map.center` (`{ lat, lng }`), `map.zoom` e as URLs reais em `routeLinks` (`google-maps` e `waze`), garantindo `VITE_GOOGLE_MAPS_API_KEY` no ambiente.
   - Altere `location.addressConfirmed` para `true` apenas quando o endereço estiver confirmado (ou desative `settings.sections.location: false` caso o atendimento seja exclusivamente online).

---

## 9. Como retirar as indicações demonstrativas ao publicar dados verificados

Quando todos os dados da nutricionista estiverem verificados (textos, fotografias, WhatsApp, e-mail, Instagram e, se presencial, localização):
1. Defina `settings.demoMode: false` em `src/site.config.ts`.
2. Com `demoMode: false`:
   - A frase de projeto demonstrativo no rodapé deixa de aparecer.
   - Os botões de WhatsApp (flutuante, pré-contato, rodapé e CTAs) abrem diretamente o número configurado com a mensagem montada.
   - Os botões de Instagram, Google Maps e Waze apontam diretamente para os links reais configurados.
   - A nota de prévia ilustrativa no final do pré-contato é removida automaticamente.
