# ⚔️ Taverna do Loot - E-Commerce RPG Retrô 16-bit 🛡️

Bem-vindo(a) à **Taverna do Loot**, uma Single Page Application (SPA) completa de e-commerce forjada em **React 19 + Vite** que simula a experiência de compra de equipamentos lendários no estilo clássico de RPG retrô 16-bit em Pixel Art!

> 🎲 *"Role um D20 para iniciativa! Na Taverna do Loot, nem o dragão mais temido consegue escapar de um bom desconto em poções de cura."*

---

## 🌐 Links Rápidos da Missão

- 🚀 **Aplicação Publicada (Cloudflare):** [https://carolcorax.com/tavernadoloot/](https://carolcorax.com/tavernadoloot/)
- 📦 **Repositório GitHub:** [https://github.com/CarolMF/SCtec-taverna-do-loot](https://github.com/CarolMF/SCtec-taverna-do-loot)
- 📋 **Quadro Kanban (GitHub Projects):** [https://github.com/CarolMF/SCtec-taverna-do-loot/projects](https://github.com/CarolMF/SCtec-taverna-do-loot/projects)

---

## 📜 Sumário da Aventura

1. [Sobre o Projeto](#-sobre-o-projeto)
2. [A Jornada do Aventureiro (Funcionalidades & Telas)](#-a-jornada-do-aventureiro-funcionalidades--telas)
3. [O Grimório Tecnológico (Tecnologias & Justificativas)](#-o-grimório-tecnológico-tecnologias--justificativas)
4. [Arquitetura & Estrutura de Pastas](#-arquitetura--estrutura-de-pastas)
5. [Como Executar a Taverna Localmente](#-como-executar-a-taverna-localmente)
6. [Bateria de Testes Unitários Automatizados (Vitest)](#-bateria-de-testes-unitários-automatizados-vitest)
7. [O Papel do Mentor de IA (Agy) no Desenvolvimento](#-o-papel-do-mentor-de-ia-agy-no-desenvolvimento)
8. [Relatos de Depuração & Investigação de Bugs (Uso do DevTools Debugger)](#-relatos-de-depuração--investigação-de-bugs-uso-do-devtools-debugger)
9. [⭐ Diferenciais e Funcionalidades Bônus](#-diferenciais-e-funcionalidades-bônus)

---

## 🛡️ Sobre o Projeto

Este projeto é a entrega final do **Curso SCTec - Front-End React** (parceria SESI/SENAI e LAB365).

A aplicação nasceu no Mini-Projeto da Semana 07 como uma prova de conceito de checkout estático e agora evoluiu para um **e-commerce robusto, modular e totalmente dinâmico**. A taverna agora conta com catálogo servido via API REST, busca preditiva calculada na memória, filtros avançados por classe de item, limites reais de estoque por produto, persistência em baú mágico (`localStorage`), suíte de testes automatizados com Vitest, estilização com CSS Modules e Material UI temático, além de proteção contra ladinos e trapaceiros de cartão de crédito!

---

## 🎮 A Jornada do Aventureiro (Funcionalidades & Telas)

A Taverna do Loot é estruturada como uma SPA responsiva (Mobile-First) com as seguintes rotas e recursos:

### 1. 📜 Catálogo de Equipamentos (`/produtos` e redirecionamento de `/`)
- **Consumo Dinâmico de Itens:** Catálogo temático com 13 itens divididos em 4 categorias (*Armas, Armaduras, Poções e Acessórios*), consumidos via serviço centralizado com estratégia híbrida (API mock em desenvolvimento e fallback ultrarrápido em produção).
- **Busca em Tempo Real com `useMemo`:** Filtro textual que consulta tanto o nome quanto a categoria do item, sem distinção de maiúsculas/minúsculas e otimizado para evitar recomputações desnecessárias.
- **Abas de Categoria Dinâmicas:** Chips de filtro (*Todas, Armas, Armaduras, Poções, Acessórios*) gerados automaticamente a partir do acervo de itens.
- **Ordenação Mercantil:** Dropdown para organizar o catálogo por **Menor Preço 🪙**, **Maior Preço 💰** ou **Ordem Alfabética (A-Z) 🔤**.
- **Indicador de Carregamento Temático:** `CircularProgress` do Material UI customizado na cor dourada da taverna enquanto os pergaminhos da API são consultados.

### 2. 🔍 Inspeção do Item (`/produtos/:id`)
- **Rota Dinâmica com `useParams`:** Página dedicada exibindo sprite de alta resolução, descrição imersiva de lore, nível de estoque e preço unitário.
- **Tratamento de Item Fantasma:** Se um aventureiro tentar acessar um ID que não existe (ex: `/produtos/999`), a interface avisa que o artefato se perdeu no tempo, permitindo voltar ao catálogo com um clique.

### 3. 🛒 Cesta de Compras (`/carrinho`)
- **Gerenciamento Global via Context API (`CarrinhoContext`):** Adição, remoção e alteração de unidades a partir de qualquer ponto da aplicação.
- **Validação Rígida de Estoque:** Impede o aventureiro de carregar mais itens do que o ferreiro tem no estoque da taverna.
- **Toaster Imersivo (MUI `Snackbar` + `Alert`):** Substituição dos intrusivos `alert()` do navegador por avisos flutuantes estilizados no canto superior direito ao bater nos limites de estoque.
- **Baú Mágico (`localStorage`):** Itens persistidos no navegador através de *Lazy Initialization*; recarregar a página não faz o guerreiro perder sua compra!

### 4. 💳 Balcão de Pagamento (`/pagamento`)
- **Rota Privada (`<RotaPrivada>`):** Ninguém chega ao balcão sem ter itens na cesta; se o carrinho estiver vazio, o guarda redireciona o cliente de volta ao catálogo.
- **Formulário com React Hook Form + Zod:** Validação declarativa e de alta performance de titular, número do cartão, validade (`MM/AA`) com máscara automática e código CVV.
- **Regra Anti-Fraude Medieval:** Se algum ladino tentar passar um cartão com **todos os 16 dígitos iguais** (ex: `1111 1111 1111 1111`), o pagamento é imediatamente reprovado por tentativa de golpe!

### 5. 🎉 Telas de Desfecho (`/sucesso` e `/falha`)
- **`/sucesso`:** Celebração do aventureiro com seus novos itens lendários. O carrinho é limpo no momento da confirmação com proteção de acesso via `location.state`.
- **`/falha`:** O guarda da taverna empunha a alabarda e expõe a mensagem exata requerida: `"tentativa de golpe"`.

### 6. 🧌 Terra Desconhecida (`*` - Página 404)
- Rota coringa que captura qualquer caminho inválido com arte temática de um goblin saqueador e botão de retorno seguro à taverna.

---

## 💻 O Grimório Tecnológico (Tecnologias & Justificativas)

| Tecnologia / Biblioteca | Versão | Justificativa no Projeto |
| :--- | :---: | :--- |
| **React** | `19.2` | Componentes funcionais, hooks modernos (`useState`, `useEffect`, `useMemo`, `useCallback`) e renderização declarativa de alta performance. |
| **Vite** | `8.2` | Ferramenta de build de última geração com inicialização instantânea e Hot Module Replacement (HMR). |
| **React Router DOM** | `7.18` | Roteamento declarativo de SPA com layout aninhado (`<Outlet>`), rotas protegidas, rotas dinâmicas com parâmetros e redirecionamentos. |
| **Context API** | Nativa | Gerenciamento centralizado do estado global do carrinho (`CarrinhoProvider` e `useCarrinho`) sem necessidade de bibliotecas pesadas como Redux. |
| **Material UI (MUI)** | `9.5` | Componentes elegantes integrados ao tema retrô: `Badge` com contagem na cesta, `CircularProgress` dourado no carregamento e `Snackbar`/`Alert` no sistema de avisos (toasters). |
| **CSS Modules** | Nativo | Escopo local de estilização em 4 componentes (`ProdutoCard`, `ItemCarrinho`, `Header`, `Footer`), evitando vazamento de classes globais. |
| **React Hook Form + Zod** | `7.87` / `3.25` | Validação de formulários imutável, tipada e com mensagens de erro claras, sem o uso de Regex indecifráveis. |
| **json-server** | `1.0-beta` | Simulação de API REST local para o catálogo de produtos com endpoints `/produtos` e `/produtos/:id`. |
| **Vitest** | `5.0` | Framework de testes unitários ultrarrápido integrado diretamente à pipeline do Vite. |
| **Prop-Types** | `15.8` | Validação de contratos de props em componentes reutilizáveis como `ProdutoCard`. |

---

## 📂 Arquitetura & Estrutura de Pastas

A estrutura do projeto segue o padrão modular com separação clara de responsabilidades:

```text
taverna-do-loot/
├── public/
│   ├── favicon.svg              # Ícone pixel art da taverna
│   └── images/
│       └── items/               # Sprites temáticos em formato WebP otimizado
├── src/
│   ├── assets/
│   │   └── img/
│   │       ├── bg/              # Planos de fundo pixel art (desktop e mobile)
│   │       └── ui/              # Texturas de pergaminho, banners de sucesso e falha
│   ├── components/
│   │   ├── BotaoPixel.jsx       # Botão estilizado com variações (ouro/azul/vermelho) e efeito Ripple
│   │   ├── Footer.jsx           # Rodapé da taverna com créditos e ano
│   │   ├── Footer.module.css    # CSS Module do rodapé
│   │   ├── Header.jsx           # Cabeçalho com logo dinâmico (⚔️ TL no mobile), links e Badge MUI
│   │   ├── Header.module.css    # CSS Module do cabeçalho
│   │   ├── ItemCarrinho.jsx     # Item individual da cesta com controle de quantidade e remoção
│   │   ├── ItemCarrinho.module.css # CSS Module do item do carrinho
│   │   ├── Layout.jsx           # Wrapper de layout persistente com <Outlet />
│   │   ├── ProdutoCard.jsx      # Card do produto com validação via PropTypes
│   │   ├── ProdutoCard.module.css # CSS Module do card de produto
│   │   └── ResumoCompra.jsx     # Card lateral de totalizadores da cesta
│   ├── contexts/
│   │   ├── CarrinhoContext.js   # Objeto do contexto React isolado (Fast Refresh seguro)
│   │   └── CarrinhoProvider.jsx # Provedor com regras de negócio, localStorage e Snackbar Toaster
│   ├── hooks/
│   │   ├── useCarrinho.js       # Custom Hook para consumo seguro do contexto da cesta
│   │   └── usePagamento.js      # Custom Hook do fluxo assíncrono de checkout e anti-fraude
│   ├── pages/
│   │   ├── Carrinho.jsx         # Página da cesta de compras com estado vazio e resumo
│   │   ├── DetalheProduto.jsx   # Rota dinâmica (/produtos/:id) com tratamento de erro
│   │   ├── Falha.jsx            # Tela de reprovação por tentativa de golpe
│   │   ├── NaoEncontrada.jsx    # Tela 404 personalizada do goblin saqueador
│   │   ├── Pagamento.jsx        # Formulário com React Hook Form e Zod
│   │   ├── Produtos.jsx         # Catálogo com busca, categorias, ordenação e MUI Loader
│   │   └── Sucesso.jsx          # Tela de vitória e confirmação de compra
│   ├── routes/
│   │   └── RotaPrivada.jsx      # Guarda de rota que protege o checkout contra acessos indevidos
│   ├── services/
│   │   └── api.js               # Camada de API com detecção de ambiente e fallback local
│   ├── utils/
│   │   ├── __tests__/           # Suítes de testes unitários automatizados com Vitest
│   │   │   ├── busca.test.js
│   │   │   ├── carrinho.test.js
│   │   │   ├── formatarMoeda.test.js
│   │   │   └── pagamento.test.js
│   │   ├── busca.js             # Função pura de filtragem por nome e categoria
│   │   ├── carrinho.js          # Função pura de validação de quantidade e estoque
│   │   ├── formatarMoeda.js     # Função pura de formatação monetária (BRL)
│   │   ├── mascaras.js          # Máscara semântica para validade MM/AA
│   │   └── pagamento.js         # Validador anti-fraude de cartões com dígitos repetidos
│   ├── App.jsx                  # Declaração das rotas da aplicação
│   ├── index.css                # Estilização global, variáveis de cor, fontes arcade e resets
│   └── main.jsx                 # Ponto de entrada com BrowserRouter
├── db.json                      # Catálogo com 13 itens lendários e suas categorias
├── package.json                 # Dependências e scripts de execução
├── netlify.toml                 # Redireciona o endereço antigo (Netlify) para o novo
├── vite.config.js               # Configuração do Vite e do Vitest
├── wrangler.jsonc               # Publicação na Cloudflare (carolcorax.com/tavernadoloot/)
└── README.md                    # Documentação oficial da taverna
```

---

## 🚀 Como Executar a Taverna Localmente

Para clonar e executar este reino na sua máquina:

### 1. Clonar o repositório
```bash
git clone https://github.com/CarolMF/SCtec-taverna-do-loot.git
cd SCtec-taverna-do-loot/taverna-do-loot
```

### 2. Instalar as magias (dependências)
```bash
npm install
```

### 3. Iniciar o servidor de desenvolvimento e a API Mock

Abra dois terminais (ou execute a API em segundo plano):

- **Terminal 1: API Mock (`json-server`):**
  ```bash
  npm run api
  ```
  *A API REST estará ativa em `http://localhost:3001/produtos`.*

- **Terminal 2: Servidor Vite (Front-end):**
  ```bash
  npm run dev
  ```
  *Abra no navegador em `http://localhost:5173/tavernadoloot/`.*

> 💡 **Nota de Resiliência:** Caso esqueça de rodar o comando `npm run api`, não se preocupe! A Taverna conta com um mecanismo automático de fallback que consome o catálogo do `db.json` local sem deixar o aventureiro na mão.

### 4. Executar os Testes Unitários
```bash
npm test
```
*Executa os 13 testes unitários com Vitest exibindo o relatório imediato no terminal.*

### 5. Gerar o Build de Produção
```bash
npm run build
```
*Gera os arquivos otimizados e minificados na pasta `dist/`.*

---

## 🧪 Bateria de Testes Unitários Automatizados (Vitest)

A qualidade da taverna é garantida por **4 suítes de testes unitários** isoladas em funções puras, totalizando **13 testes automatizados** com **100% de aprovação (verde)**:

```text
✓ src/utils/__tests__/busca.test.js (4 tests)
✓ src/utils/__tests__/carrinho.test.js (4 tests)
✓ src/utils/__tests__/formatarMoeda.test.js (3 tests)
✓ src/utils/__tests__/pagamento.test.js (2 tests)

Test Files  4 passed (4)
     Tests  13 passed (13)
```

### Cenários Cobertos:
1. **`formatarMoeda.test.js`:**
   - ✅ *Caminho Feliz:* Converte números positivos para moeda brasileira (`150` ➔ `"R$ 150,00"`).
   - ❌ *Caminho Triste / Borda:* Trata valores zerados (`0`), números negativos e tipos inválidos sem quebrar a execução.
2. **`busca.test.js`:**
   - ✅ *Caminho Feliz:* Localiza itens por correspondência parcial de texto ignorando caixa alta/baixa (`"espada"` ou `"POÇÃO"`).
   - ❌ *Caminho Triste / Borda:* Retorna array vazio para termos inexistentes; retorna a lista íntegra para buscas vazias ou preenchidas apenas com espaços; lida com entradas nulas/indefinidas.
3. **`carrinho.test.js` (`validarQuantidade`):**
   - ✅ *Caminho Feliz:* Aprova quantidades dentro dos limites de estoque disponíveis.
   - ❌ *Caminhos Tristes:* Barra com status `"esgotado"` itens com estoque $\le 0$; trava no teto máximo caso o usuário tente pedir mais unidades do que as existentes; força piso mínimo de 1 unidade para valores negativos ou zero.
4. **`pagamento.test.js` (`validaCartao`):**
   - ✅ *Caminho Feliz:* Aprova cartões de crédito válidos com 16 dígitos variados.
   - ❌ *Caminho Triste (Anti-Fraude):* Reprova com rigor cartões com os 16 dígitos iguais (ex: `1111 1111 1111 1111`), identificando tentativa de golpe; lida corretamente com cartões formatados com espaços e traços.

---

## 🧙‍♂️ O Papel do Mentor de IA (Agy) no Desenvolvimento

Neste projeto avaliativo, a Inteligência Artificial (**Agy**, desenvolvida pelo Google DeepMind) foi utilizada com estrita aderência ao método **CARTA** e às diretrizes ético-pedagógicas do curso SCTec, funcionando como uma **dupla de Pair Programming e tutora sênior**:

1. **A Filosofia do "Porquê Antes do Como":** A IA nunca aplicou código sem antes explicar detalhadamente o conceito teórico por trás da decisão (como a regra de *Derived State* com `useMemo`, a estabilidade referencial com `useCallback` e a imutabilidade nas coleções do React).
2. **Estudante no Controle dos Commits:** Todas as alterações nos arquivos de componentes, páginas e estilos foram compreendidas, escritas e integradas manualmente pela estudante, preservando a curva de aprendizado real.
3. **Aceleração de Testes Unitários:** As 4 suítes de teste com Vitest foram redigidas com auxílio da IA a partir das regras de negócio desenhadas pela estudante, que inspecionou, validou as asserções e executou a bateria no terminal.
4. **Disciplina de Versionamento Git:** O mentor auxiliou na manutenção do Git Workflow (branches `feature/...` saindo da `develop`, mensagens em inglês no modo imperativo e fechamento automático de issues no GitHub Projects via `Closes #N`).

---

## 🐞 Relatos de Depuração & Investigação de Bugs (Uso do DevTools Debugger)

A depuração no navegador foi fundamental para solucionar desafios reais encontrados durante o projeto:

### 1. O Enigma do Espaço no Nome do Titular (Coerção de Tipos no Zod)
- **Sintoma:** Nomes compostos válidos como `"Corvus Corax"` eram reprovados no formulário de pagamento.
- **Investigação:** Ao inspecionar a validação `.refine()` no console, constatou-se que a comparação `c >= 0` sofria coerção implícita do JavaScript: o caractere de espaço `' '` era convertido para `0`, resultando em `0 >= 0` (`true`), fazendo o validador crer que o espaço era um dígito numérico!
- **Solução:** A verificação foi ajustada para `c <= 9 && c !== ' '`, aceitando espaços entre nomes e barrando apenas números reais.

### 2. O Conflito da Rota Privada e a Expulsão Prematura
- **Sintoma:** Ao clicar em "Finalizar Pagamento", o usuário era ejetado diretamente para a cesta vazia (`/carrinho`) em vez de ver a comemoração na tela de `/sucesso`.
- **Investigação com Debugger:** Adicionamos um *breakpoint* dentro da `<RotaPrivada>`. Descobriu-se que, ao limpar o carrinho antes de navegar, a `<RotaPrivada>` re-renderizava imediatamente, lia `quantidadeTotal === 0` e forçava o redirecionamento para `/carrinho` antes que o React Router pudesse montar a rota `/sucesso`.
- **Solução:** A responsabilidade de limpar o carrinho foi delegada para o ciclo de montagem de `Sucesso.jsx`, e a navegação passou a enviar um passe seguro via `navigate('/sucesso', { state: { compraConfirmada: true } })`.

### 3. O Loop Infinito da Limpeza do Carrinho e a Salvação pelo `useCallback`
- **Sintoma:** Ao entrar na tela de sucesso, o console explodia com o erro:  
  `Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside useEffect...`
- **Investigação com DevTools Debugger:** Colocamos *conditional breakpoints* dentro do `useEffect` de `Sucesso.jsx` e na função `limparCarrinho` do `CarrinhoProvider`. Ao inspecionar a pilha de chamadas (*Call Stack*), percebeu-se que:
  1. O `useEffect` chamava `limparCarrinho()`;
  2. A alteração de estado no Provider gerava uma **nova instância de função na memória** para `limparCarrinho`;
  3. O `useEffect` (que tinha `limparCarrinho` nas dependências) notava a mudança de referência e disparava novamente em um ciclo infinito!
- **Solução:** Estabilizamos a referência da função no `CarrinhoProvider` envolvendo-a com o hook **`useCallback`** com dependências vazias (`[]`):
  ```javascript
  const limparCarrinho = useCallback(() => {
      setItens([]);
  }, []);
  ```
  Com a referência estável, o efeito disparou exatamente uma vez, zerando a cesta corretamente.

### 4. A Margem Fugitiva no Rodapé Mobile
- **Sintoma:** No desktop o rodapé ficava encostado de ponta a ponta na janela, mas no mobile aparecia uma margem lateral indesejada.
- **Investigação via Elements Inspector:** Selecionando o elemento no DevTools, a aba *Computed* revelou que a media query `@media (max-width: 768px)` ainda continha uma regra herdada de `body { padding: 10px; }`.
- **Solução:** O padding do `body` no mobile foi zerado (`padding: 0;`), permitindo que a textura do rodapé toque as extremidades da tela do celular perfeitamente.

---

## ⭐ Diferenciais e Funcionalidades Bônus

Para enriquecer a experiência do usuário e demonstrar domínio de front-end, foram implementados os seguintes diferenciais:

- 🪄 **Baú Mágico Persistente (`localStorage`):** Sincronização inteligente dos itens da cesta com *lazy evaluation* para não sobrecarregar o ciclo de vida inicial.
- 🏷️ **Filtros por Categoria com Botões Rápidos:** Navegação intuitiva entre tipos de itens sem precisar digitar no campo de busca.
- ⚖️ **Ordenação Dinâmica de Mercado:** Organização em tempo real por menor preço, maior preço ou nome.
- 🔔 **Toaster Medieval (MUI `Snackbar` + `Alert`):** Substituição de caixas de diálogo nativas por notificações fluidas no canto da tela.
- 📱 **Design Ultra-Responsivo Adaptativo:** O cabeçalho se contrai de `⚔️ Taverna do Loot` para o monograma `⚔️ TL` em celulares, ocultando textos longos e priorizando o ícone com o badge de compras.

---

*⚔️ Que seus testes sejam sempre verdes, seus loots sejam lendários e que os guardas da taverna nunca precisem bater na sua porta!*

**Forjado com honra e código por [Ana Carolina Ferreira](https://github.com/CarolMF) para o programa SCTec do SESI/SENAI (2026).**
