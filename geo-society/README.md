# Geo Society

Site institucional e comercial da Geo Society, uma estrutura para futebol society e lazer localizada na Vila Liviero, São Paulo.

O projeto apresenta as quadras, churrasqueira, salão de festas, escolinha de futebol, lojinha de chuteiras, avaliações e opções de contato pelo WhatsApp.

## Funcionalidades

- Navegação por páginas com hash: início, reservas, lojinha e eventos
- Formulário de reserva de quadra, churrasqueira ou salão
- Catálogo de chuteiras por categoria e filtro
- Consulta de produtos diretamente pelo WhatsApp
- Formulário para montar ou entrar em um time
- Informações da escolinha Meninos da Vila Santos Academy
- Endereço, rota no Google Maps e avaliações
- Menu responsivo para dispositivos móveis
- Botão fixo de acesso ao WhatsApp

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- Live Server para desenvolvimento local

O projeto não utiliza frameworks, gerenciadores de estado ou etapa de build.

## Estrutura do projeto

```text
geo-society/
├── index.html
├── package.json
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── config.js
│   ├── products.js
│   └── reviews.js
└── assets/
    └── img/
        ├── avatares/
        ├── produtos/
        ├── galeria-*.jpg
        ├── logo-geo.png
        ├── escola-escudo.png
        └── quadras-noite.jpg
```

## Como executar

### Abrir diretamente

Abra o arquivo `index.html` no navegador.

Requer conexão com a internet para carregar as fontes do Google. Sem essa conexão, o navegador usa fontes alternativas do sistema.

### Usar Live Server no VS Code

1. Instale a extensão Live Server.
2. Abra a pasta `geo-society` no VS Code.
3. Clique com o botão direito em `index.html`.
4. Selecione **Open with Live Server**.

### Usar npm

Com Node.js instalado, execute:

```bash
npm install
npm start
```

O site ficará disponível em:

```text
http://localhost:5500
```

## Personalização

### Dados gerais

Edite `js/config.js` para alterar:

- número do WhatsApp
- endereço
- horário de funcionamento
- Instagram
- link do Google Maps
- horários da escolinha
- nota e quantidade de avaliações

Os números de WhatsApp devem conter apenas números e incluir `55` e o DDD. Exemplo:

```js
whatsapp: "5511944460770"
```

### Produtos

Edite o array `PRODUTOS` em `js/products.js`.

Campos disponíveis:

```js
{
  nome: "Nome do produto",
  categoria: "Adulto",
  preco: "",
  tamanhos: "[PREENCHER]",
  selo: "Novidade",
  imagem: "assets/img/produtos/nome-da-foto.jpg",
  descricao: "Descrição do produto"
}
```

- Categorias: `Adulto` ou `Infantil`
- Selos: `Novidade`, `Últimas unidades`, `Edição limitada` ou uma string vazia
- Preço vazio exibe `Consulte o valor`
- Produtos sem imagem são ocultados do catálogo

Adicione as imagens em `assets/img/produtos/`.

### Avaliações

Edite o array `REVIEWS` em `js/reviews.js` para alterar nomes, notas, textos e fotos dos comentários.

### Visual

As cores e o tema principal são definidos pelas variáveis em `:root`, no arquivo `css/styles.css`.

## Configuração pendente

Antes da publicação, complete os dados marcados como `[PREENCHER]`, incluindo:

- horários de funcionamento
- perfil oficial do Instagram
- dias e horários da escolinha
- nota e quantidade de avaliações
- link das avaliações
- preços e tamanhos das chuteiras
- capacidade dos espaços
- inclusões e política de cancelamento
- descrições e valores dos pacotes de eventos

## Navegação

As rotas são controladas pelo hash da URL:

```text
#inicio
#reservas
#lojinha
#eventos
#escolinha
#como-chegar
```

Os arquivos JavaScript devem ser carregados nesta ordem:

```html
<script src="js/config.js"></script>
<script src="js/products.js"></script>
<script src="js/reviews.js"></script>
<script src="js/app.js"></script>
```

## Publicação

Por ser um site estático, ele pode ser publicado em GitHub Pages, Netlify, Vercel ou em qualquer servidor de hospedagem de arquivos.

Não é necessário executar `npm install` na hospedagem de produção. Mantenha a estrutura das pastas e os caminhos relativos aos arquivos.
