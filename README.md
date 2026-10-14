# ⚔️ Taverna do Loot - Carrinho & Checkout RPG 16-bit 🛡️

Bem-vindo(a) à **Taverna do Loot**, uma Single Page Application (SPA) temática desenvolvida em **React + Vite** que simula a experiência de compra e checkout de equipamentos de aventura (espadas, escudos, poções e anéis mágicos) no estilo clássico de RPG retrô 16-bit em Pixel Art!

> 🎲 *"Prepare seus dados! Os D20, D12 e os do cartão de crédito."*

---

## 📜 Sumário
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades & Telas](#-funcionalidades--telas)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura & Estrutura de Pastas](#-arquitetura--estrutura-de-pastas)
- [Como Executar a Aplicação](#-como-executar-a-aplicação)
- [O Papel do Mentor de IA (Agy) no Desenvolvimento](#-o-papel-do-mentor-de-ia-agy-no-desenvolvimento)
- [Relato de Depuração & Investigação de Bugs (Uso do Debugger)](#-relato-de-depuração--investigação-de-bugs-uso-do-debugger)

---

## 🛡️ Sobre o Projeto

Este projeto foi construído como mini-projeto avaliativo do **Módulo 2 (Semana 07) do curso SCTec - Front-End React**. 

O desafio consiste em construir uma experiência fluida de finalização de compras no navegador, sem back-end, utilizando componentes funcionais, gerenciamento de estado, rotas dinâmicas, validações de formulário e uma regra de negócio anti-fraude: **qualquer cartão com todos os 16 dígitos iguais é barrado e aciona o guarda da taverna por tentativa de golpe!**

---

## 🎮 Funcionalidades & Telas

A aplicação conta com 4 páginas conectadas pelo **React Router**:

1. **🛒 Cesta de Compras (`/`):**
   - Lista fixa de itens de RPG com nome, quantidade, preço unitário e subtotal formatado em moeda brasileira (`R$`).
   - Cálculo automático do valor total acumulado da compra utilizando `.reduce()`.
   - Botão temático com efeito *Ripple* para avançar ao pagamento.

2. **💳 Formulário de Pagamento (`/pagamento`):**
   - Validação em tempo real com **React Hook Form** e **Zod** (sem uso de Regex, tornando a lógica mais legível e defensável).
   - Máscara inteligente na validade do cartão (`MM/AA`), inserindo a barra automaticamente conforme o usuário digita.
   - Botão de submissão que desabilita e exibe feedback de *"Processando compra..."* durante uma simulação assíncrona de 2 segundos.

3. **🎉 Compra Concluída (`/sucesso`):**
   - Exibida quando o pagamento é aprovado com dados válidos.
   - Arte do herói aventureiro comemorando o loot e botão para retornar ao carrinho.

4. **🚫 Falha no Pagamento (`/falha`):**
   - Exibe a mensagem exata requerida: **`"tentativa de golpe"`**.
   - Ilustração do guarda da taverna alertado contra trapaceiros com cartões de dígitos repetidos (`1111 1111 1111 1111`).
   - Botão para tentar novamente o pagamento.

---

## 💻 Tecnologias Utilizadas

- **React 19** (Componentes Funcionais, JSX, Props e Hooks).
- **Vite** (Build tool rápida e servidor de desenvolvimento).
- **React Router DOM** (Navegação SPA entre as 4 páginas com `<Routes>`, `<Route>` e `useNavigate`).
- **React Hook Form + Zod** (Gerenciamento de formulários performático e validação robusta com schemas).
- **Custom Hook (`usePagamento`)** (Extração da lógica assíncrona de processamento da compra e controle do estado de carregamento).
- **CSS3 Puro & Pixel Art** (Layout responsivo mobile-first, variáveis CSS, foco acessível e animação do efeito de iluminação *Ripple* nos botões sem bibliotecas externas).

---

## 📂 Arquitetura & Estrutura de Pastas

```text
carrinho-loja/
├── public/
├── src/
│   ├── assets/
│   │   ├── img/
│   │   │   ├── bg/           # Fundos desktop e mobile
│   │   │   ├── items/        # Sprites em pixel art dos 8 itens
│   │   │   └── ui/           # Pergaminhos, banners e ícones de resultado
│   │   └── styles/
│   │       └── index.css     # Estilização global, tema RPG e responsividade
│   ├── components/
│   │   ├── BotaoPixel.jsx    # Botão temático reutilizável com efeito Ripple
│   │   ├── ItemCarrinho.jsx  # Renderização individual de cada produto
│   │   └── ResumoCompra.jsx  # Card de resumo financeiro do pedido
│   ├── data/
│   │   └── produtos.js       # Array dos itens lendários da taverna
│   ├── hooks/
│   │   └── usePagamento.js   # Custom Hook com simulação assíncrona e anti-fraude
│   ├── pages/
│   │   ├── Carrinho.jsx      # Página inicial com listagem e resumo
│   │   ├── Pagamento.jsx     # Formulário de checkout com Zod
│   │   ├── Sucesso.jsx       # Confirmação da compra aprovada
│   │   └── Falha.jsx         # Tela de tentativa de golpe
│   ├── utils/
│   │   ├── formatarMoeda.js  # Utilitário de formatação de moeda (BRL)
│   │   ├── mascaras.js       # Máscara semântica para validade MM/AA
│   │   └── pagamento.js      # Verificação de cartões com dígitos iguais
│   ├── App.jsx               # Configuração das 4 rotas
│   └── main.jsx              # Ponto de entrada com BrowserRouter
├── index.html
├── package.json
└── README.md
```

---

## 🚀 Como Executar a Aplicação

Para rodar este reino em sua máquina local:

1. **Clone o repositório:**
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd carrinho-loja
   ```

2. **Instale as poções e dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. Abra no seu navegador o endereço indicado (normalmente `http://localhost:5173/`).

---

## 🧙‍♂️ O Papel do Mentor de IA (Agy) no Desenvolvimento

Neste projeto, a inteligência artificial (Agy) foi utilizada de acordo com o método **CARTA** e as diretrizes do curso, atuando estritamente como **suporte educativo e copiloto pedagógico**:

- **Abordagem Pedagógica:** A IA não gerou códigos sem explicação. Cada decisão arquitetural (como a separação entre `Carrinho.jsx` e `ResumoCompra.jsx`, a vantagem de `.toLocaleString()` fora do componente e o conceito de *Derived State*) foi explicada didaticamente para fixação do aprendizado de React.
- **Validação de Código:** Todo o código implementado foi compreendido linha a linha pelo estudante, respeitando as "bandeiras vermelhas" do curso (sem bibliotecas proibidas como Axios ou Context API desnecessária, e criando o efeito *Ripple* com CSS/JS puro em vez de instalar o pesado Material UI).
- **Acompanhamento de Git:** O mentor auxiliou na disciplina do fluxo de branches (`feature/...` saindo da `develop`), garantindo mensagens de commit padronizadas e descritivas.
- **Geração do README.md:** A IA ajudou a estruturar o README, mas todo o conteúdo foi revisado e adaptado por uma humana que tem proficiência em percepção, mas rolou 1 na qualidade do senso de humor.

---

## 🐞 Relato de Depuração & Investigação de Bugs (Uso do Debugger)

Durante o desenvolvimento da aplicação, diversas situações e comportamentos inesperados foram investigados e depurados com o auxílio do **DevTools do navegador**:

### 1. O Enigma do Espaço no Nome do Titular (Coerção de Tipos no Zod)
- **Problema:** Ao validar se o nome do titular não continha números, nomes compostos como `"João Silva"` falhavam na validação.
- **Investigação:** Ao inspecionar a função do `.refine()` no console, descobriu-se que a expressão `c >= 0` comparava o caractere de espaço `' '` com o número zero. No JavaScript, a coerção converte `' '` em `0`, tornando `0 >= 0` verdadeiro (`true`).
- **Solução:** A lógica foi corrigida para `c <= 9 && c !== ' '`, garantindo que espaços entre nomes sejam aceitos e apenas dígitos numéricos reais sejam barrados.

### 2. O Pergaminho Fugitivo (`background-attachment: fixed`)
- **Problema:** A imagem de fundo do pergaminho na tela de pagamento não aparecia dentro do formulário.
- **Investigação:** Pela aba *Elements / Computed* do DevTools, notou-se que a propriedade `background-attachment: fixed` estava vinculando as coordenadas da imagem à janela inteira do navegador (*viewport*) e não ao card do formulário, cortando a textura.
- **Solução:** A remoção do `fixed` e uso de `background-size: 100% 100%` fez a imagem se moldar perfeitamente ao tamanho da tela.

### 3. A Falsa Assombração do Console (`reportAllChanges`)
- **Problema:** O console começou a exibir o erro: `Uncaught TypeError: Cannot read properties of undefined (reading 'startTime')`.
- **Investigação com DevTools:** Ao abrir o *Stack Trace* do erro, constatou-se que o erro vinha de scripts anônimos (`<anonymous>:2:...`) e não dos módulos de `src/`. Ao abrir a aplicação em uma aba anônima (sem extensões de navegador ativas), o erro desapareceu por completo, comprovando que se tratava de uma extensão do Chrome de terceiros e não de um bug no código do React.


---

*⚔️ Que seus dados de compra rolem sempre com sucesso e que os guardas da taverna fiquem em paz!*


Forjado por Ana Carolina Ferreira para o programa SCTec do SESI/SENAI, 2026
