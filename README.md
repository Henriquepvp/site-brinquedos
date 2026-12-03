# Caldeirão da Alegria — site institucional e catálogo

Site comercial estático, responsivo e orientado à conversão para apresentar atrações recreativas e facilitar pedidos de orçamento. O nome “Caldeirão da Alegria” é provisório, conforme indicado no material recebido, e pode ser alterado nos conteúdos da página e configurações.

> **Importante:** o telefone de WhatsApp recebido como referência não foi ativado: ainda precisa ser confirmado como contato público de atendimento. Até essa confirmação, os CTAs levam à seção Contato, onde a pendência é informada com clareza. Nenhum preço, endereço, região de atendimento, serviço operacional, depoimento ou dado comercial foi presumido.

## 1. Apresentação

O projeto apresenta uma empresa de locação de brinquedos e atrações para festas e eventos. O site ajuda a pessoa visitante a conhecer a variedade do catálogo, explorar opções por categoria e chegar ao contato para consultar disponibilidade e orçamento. As fotografias fornecidas pelo proprietário são a fonte visual principal.

## 2. Tecnologias

- **HTML5:** conteúdo semântico, navegação por âncoras, metadados e acessibilidade básica.
- **CSS3:** identidade visual, layouts, estados de interação e pontos de quebra para celulares, tablets e desktop.
- **JavaScript Vanilla:** menu móvel, renderização do catálogo, filtros sem recarregar a página e configuração dos links de orçamento.
- **WebP:** cópias otimizadas para exibição. Os JPEGs recebidos são mantidos sem alteração em `assets/images/originals/`.
- **Google Fonts (Fredoka e DM Sans):** tipografia de títulos e leitura, com fontes de sistema como fallback.

Não há framework ou pacote npm obrigatório. Essa escolha mantém o projeto leve e fácil de manter em hospedagem estática.

## 3. Arquitetura

O site é composto por uma página: `index.html`. A marcação contém as seções e áreas de destino; `css/style.css` controla a apresentação; `js/products.js` contém os dados do catálogo; `js/config.js` centraliza configurações comerciais; e `js/main.js` executa as interações e monta o catálogo a partir dos dados. As fotos do catálogo são carregadas sob demanda; a foto principal do hero é carregada prioritariamente.

## 4. Estrutura de diretórios

```text
site-brinquedos/
├── index.html                    # página e metadados SEO/Open Graph
├── README.md                     # documentação do projeto
├── .gitignore                    # exclusões usuais de arquivos locais
├── css/
│   └── style.css                 # identidade, layout e responsividade
├── js/
│   ├── config.js                 # contato e dados comerciais editáveis
│   ├── main.js                   # menu, filtros, cards e CTAs
│   └── products.js               # categorias e atrações do catálogo
└── assets/
    ├── icons/
    │   └── favicon.svg           # ícone provisório da marca
    └── images/
        ├── catalog/              # cópias WebP otimizadas para o site
        └── originals/             # 27 JPEGs originais preservados
```

Fotografias otimizadas que ainda não aparecem no catálogo permanecem no repositório. A foto de detalhe de escorregador com enquadramento limitado e a foto do objeto retangular com borda laranja foram preservadas, mas não cadastradas como produtos porque não permitem identificar as atrações com segurança.

## 5. Funcionamento do site

- **Cabeçalho:** marca provisória, navegação por seções e CTA de orçamento; em telas estreitas, o botão abre um menu acessível.
- **Hero:** mensagem comercial, ação para explorar o catálogo e fotografia original de atração inflável.
- **Categorias:** atalhos para infláveis, aquáticos, jogos e recreação.
- **Catálogo:** grade criada a partir de `window.PRODUCTS`, com filtros, imagem real, texto alternativo, descrição e indicação “Consulte disponibilidade e orçamento”. Não exibe preços.
- **Sobre:** apresenta a proposta sem alegações biográficas ou operacionais não confirmadas.
- **Ocasiões:** sugere contextos de comemoração sem afirmar atendimento confirmado a locais ou modalidades.
- **Como funciona:** orienta a explorar, solicitar orçamento e consultar disponibilidade/condições diretamente.
- **Contato:** CTA e aviso sobre o número de WhatsApp pendente.
- **Rodapé:** navegação rápida e direitos reservados; não divulga endereço, CNPJ ou perfis sociais não fornecidos.

## 6. Catálogo

Edite `js/products.js`. Cada objeto de `window.PRODUCTS` usa `id`, `name`, `category`, `description`, `image` e `alt`. Exemplo:

```js
{
  id: 'nova-atracao',
  name: 'Nome descritivo da atração',
  category: 'inflaveis',
  description: 'Descrição breve e confirmada.',
  image: 'assets/images/catalog/nova-atracao.webp',
  alt: 'Descrição objetiva do que aparece na fotografia'
}
```

Para remover um item, apague o objeto correspondente. Os filtros são montados a partir de `window.PRODUCT_CATEGORIES`, também em `js/products.js`. Para criar uma categoria, acrescente ali um objeto `{id, label}` e use o mesmo `id` nos produtos. Se desejar um atalho visual adicional, atualize a seção de categorias em `index.html`.

Use nomes baseados no que a fotografia permite confirmar; não infira marca, dimensão, capacidade ou modelo. Categorias existentes: `inflaveis`, `aquaticos`, `jogos` e `recreacao`.

## 7. Fotografias

- As versões WebP exibidas ficam em `assets/images/catalog/`; mantenha caminhos relativos à raiz do site.
- Os JPEGs originais fornecidos ficam em `assets/images/originals/` sem alteração.
- Para adicionar uma imagem, preserve o original, crie uma versão WebP com qualidade visual adequada (por exemplo, 80–85 e lado maior até cerca de 1600 px) e registre-a em `products.js`.
- Para substituir uma foto, atualize o arquivo e o campo `image`; revise também o texto `alt`.
- Prefira fotos nítidas e próprias da atração; não use imagens genéricas para completar o catálogo.

## 8. WhatsApp e orçamentos

O único local para inserir o telefone é `js/config.js`, no campo `whatsappNumber`. Quando confirmado, informe o formato internacional apenas com dígitos (código do país + DDD + número, sem `+`, espaços ou pontuação). O número de referência recebido no material não foi pré-preenchido.

As mensagens são configuradas em `whatsappMessage` (CTA geral) e `productMessage` (CTA por atração; `{product}` é substituído pelo nome). `js/main.js` monta o endereço `https://wa.me/` e codifica a mensagem. Com o número vazio, os links não fingem abrir uma conversa: apontam para a seção Contato e o aviso permanece visível. Com telefone confirmado, passam a abrir o WhatsApp em nova aba. O botão flutuante está ausente enquanto o contato não for confirmado.

## 9. Execução local

Pré-requisitos: Git e Python 3 (ou outro servidor HTTP estático). Não é preciso instalar dependências.

```bash
git clone https://github.com/Henriquepvp/site-brinquedos.git
cd site-brinquedos
python3 -m http.server 8000
```

Abra `http://localhost:8000` no navegador. O servidor local é o modo recomendado para testar caminhos e comportamento do navegador. Para encerrá-lo, pressione `Ctrl+C` no terminal.

## 10. Manutenção e expansão

- **Textos:** edite as seções em `index.html`.
- **Cores e tipografia:** altere as variáveis CSS no início de `css/style.css` (`--ink`, `--yellow`, `--orange`, `--blue`, `--paper` etc.) e as declarações de fonte.
- **Catálogo/categorias:** atualize `js/products.js`, mantendo IDs, categorias e caminhos coerentes.
- **Dados comerciais:** preencha `js/config.js` somente com informações confirmadas. `brandName`, `city` e `region` são campos centralizados; textos de marca visíveis na página também devem ser sincronizados no HTML.
- **Novas seções:** inclua HTML semântico em `index.html`, estilos em `css/style.css` e JavaScript separado somente se houver interação.
- **Melhorias futuras possíveis:** formulário integrado a envio real, galeria ampliada, páginas individuais para atrações, analytics com consentimento ou publicação em domínio próprio. Não fazem parte desta versão.

## 11. SEO, acessibilidade e desempenho

A página contém título, meta description, idioma `pt-BR`, hierarquia de títulos, Open Graph e textos alternativos. As imagens do catálogo usam WebP e carregamento tardio. HTML, CSS e JavaScript não exigem compilação. A folha inclui layouts responsivos, foco visível e preferência por movimento reduzido; o menu usa atributos ARIA. Cidade/região não foram inventadas. Antes de publicar em domínio próprio, atualize metadados e imagem social para URLs absolutas e considere URL canônica, sitemap e dados estruturados somente com informações reais.

## 12. Funcionalidades implementadas

- Página institucional estática, responsiva e em português brasileiro.
- Menu móvel funcional, com fechamento por Escape e ao navegar.
- Catálogo orientado a dados com 25 atrações identificadas visualmente.
- Filtros instantâneos por categoria e atalhos visuais de categoria.
- 27 fotografias originais preservadas e cópias WebP incluídas.
- CTAs com links válidos para a seção Contato enquanto o telefone aguarda confirmação; com telefone configurado em `config.js`, links `wa.me` são gerados.
- Indicação sem preço: “Consulte disponibilidade e orçamento”.
- Metadados básicos de busca/compartilhamento e carregamento tardio nas imagens do catálogo.

## 13. Pendências

1. Confirmar o nome comercial definitivo; “Caldeirão da Alegria” é provisório.
2. Confirmar o telefone público de atendimento e cadastrá-lo somente em `js/config.js`.
3. Confirmar cidade/região atendidas, perfis sociais oficiais e demais dados comerciais a publicar.
4. Validar nomes comerciais, disponibilidade e condições de cada atração diretamente com a empresa.
5. Não estão implementados formulário de envio, agenda/estoque, analytics nem botão flutuante do WhatsApp.

## Licença e uso dos materiais

As fotografias do repositório foram fornecidas pelo proprietário para esta implementação. Confirme autorização e direitos antes de reutilizá-las fora deste contexto.
