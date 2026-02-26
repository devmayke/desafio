# Poker Face Challenge - Interactive Emoji App

Este é um projeto full-stack que apresenta um emoji interativo que reage ao humor do usuário, passando por estados de tristeza, neutralidade e extrema felicidade através de animações dinâmicas e piadas.

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js & Express**: Servidor robusto e escalável.
- **TypeScript**: Tipagem estática para maior segurança e produtividade.
- **Prisma ORM**: Gerenciamento de banco de dados SQL com tipagem segura.
- **JWT (JSON Web Tokens)**: Sistema de autenticação e sessão seguro.
- **Bcrypt**: Criptografia de senhas.
- **Jest**: Framework de testes unitários.

### Frontend
- **Vue.js 3 (Vite)**: Framework moderno e performático para a interface.
- **Pinia**: Gerenciamento de estado global (Autenticação e UI).
- **Vuetify 3**: Biblioteca de componentes Material Design para uma UI polida.
- **SVG Dinâmico**: O emoji é renderizado via SVG com interpolação de caminhos (`path`) para o sorriso progressivo.
- **CSS Keyframes**: Animações de "pulinho", queda, impacto (squash and stretch) e o piscar simpático.

## 🛠 Escolhas de Arquitetura

1.  **Service Layer Pattern (Backend)**: Toda a lógica de negócio foi isolada em serviços (`services`), facilitando a manutenção e a criação de testes unitários independentes.
2.  **Factory Pattern**: Utilizamos fábricas para instanciar as rotas e injetar dependências, promovendo um código desacoplado.
3.  **Estado Unificado (Frontend)**: O `uiStore` centraliza a "felicidade" (0-100%) e o humor, permitindo que múltiplos componentes (`App.vue`, `MoodIndicator`, `DynamicEmoji`) reajam sincronizadamente à mesma fonte de verdade.
4.  **Animações Coordenadas**: O sistema de transição de humor é dividido entre rotas, mas sincronizado via coordenadas de animação (ex: o emoji pula em uma página e cai na outra na mesma posição vertical), criando uma ilusão de continuidade.
5.  **UX Humorada**: Implementamos mensagens engraçadas ("Calma abestado!") e regressão de felicidade ao tentar fechar as piadas precocemente, incentivando a interação completa.

## ⏱ Estimativa de Implementação

Com base na complexidade das animações, sistema de testes e refinamentos visuais, a estimativa detalhada é:

| Módulo | Atividade | Tempo Estimado |
| :--- | :--- | :--- |
| **Backend** | Setup, API de Usuários/Login e Joke Service | 6h |
| **Auth** | Implementação de JWT e Middlewares de Segurança | 2h |
| **Frontend** | Setup Vue, Router, Pinia e Base Vuetify | 4h |
| **Emoji Core** | SVG Dinâmico, Interpolação de Sorriso e Estados | 6h |
| **Animações** | Keyframes complexos (Pulo, Queda, Piscar) | 6h |
| **Mood System** | Lógica de progressão, cores e auto-ciclo | 4h |
| **Refinamentos** | Feedback engraçado, transições de página e UI | 4h |
| **Testes** | Cobertura de testes unitários no backend | 4h |
| **Total** | | **36 horas** |

## 📦 Como Executar

### Pré-requisitos
- Docker & Docker Compose

### Comandos
1. Clone o repositório e acesse a pasta do projeto.
2. Inicie tudo com apenas um comando:
   ```bash
   docker-compose up -d --build
   ```
3. O frontend estará disponível em `http://localhost` e o backend em `http://localhost:3000`.

### 🔐 Credenciais Padrão
O sistema já vem pré-configurado com um usuário de teste (via seeds):
- **E-mail**: `cliente@incuca.com.br`
- **Senha**: `seumamesapossuirtrespernaschamadasqualidadeprecobaixoevelocidadeelaseriacapenga`

## 🧪 Testes
Para rodar os testes unitários do backend (dentro do container ou local):
```bash
npm test
```