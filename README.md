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
2.  **Factory Pattern**: Utilizei fábricas, Composition Root,  para instanciar as rotas e injetar dependências, promovendo um código desacoplado.
3.  **Estado Unificado (Frontend)**: O `uiStore` centraliza a "felicidade" (0-100%) e o humor, permitindo que múltiplos componentes (`App.vue`, `MoodIndicator`, `DynamicEmoji`) reajam sincronizadamente à mesma fonte de verdade.
4.  **Animações Coordenadas**: O sistema de transição de humor é dividido entre rotas, mas sincronizado via coordenadas de animação (ex: o emoji pula em uma página e cai na outra na mesma posição vertical), criando uma ilusão de continuidade.
5.  **UX Humorada**: Implementei mensagens engraçadas ("Calma abestado!") e regressão de felicidade ao tentar fechar as piadas precocemente, incentivando a interação completa.

## ⏱ Estimativa de Implementação


| Módulo | Atividade | Tempo Estimado |
| :--- | :--- | :--- |
| **Backend** | Setup, API de Usuários/Login e Joke Service | 2h |
|| **Frontend** | Setup Vue, Router, Pinia e Base Vuetify | 4h |
| **Testes** | Cobertura de testes no backend | 1h |
| **Total** | | **7 horas** |


**Tempo total real: em torno de 11h**



## 📦 Como Executar

### Pré-requisitos
- Docker & Docker Compose


### Comandos'

   Forma principal:
   ```bash
    docker run -d devmayke/desafio:1.0.1
   ```
Aguardar uns segundinhos e acessar o link https://desafio.devmayke.com


Outras formas:   

   1. Clone o repositório e acesse a pasta do projeto.
2. Inicie tudo com apenas um comando:
   ```bash
   docker compose up -d --build
   ```
3. Aguardar uns segundinhos, o frontend estará disponível em `http://localhost` ou em `https://desafio.devmayke.com` e o backend em `http://localhost:3000`.

Como parar os containers:

   ```bash
   docker compose down
   ```



### 🔐 Credenciais Padrão
O sistema já vem pré-configurado com um usuário de teste (via seeds):
- **E-mail**: `cliente@incuca.com.br`
- **Senha**: `seumamesapossuirtrespernaschamadasqualidadeprecobaixoevelocidadeelaseriacapenga`

## 🧪 Testes
Para rodar os testes unitários do backend (dentro do container ou local):
```bash
npm test
```

## Sobre as decisões técnicas

   **Backend**: 
   -  Implementei com node.js e express por já ter familiaridade com o framework e por ser uma escolha comum para projetos em node.js.
   -  Utilizei typescript para garantir a segurança e a manutenibilidade do código.
   -  Utilizei prisma para o gerenciamento do banco de dados por dar mais segurança, facilidade de criação, regeneração, mudanças de banco de dados(inclusive com versionamento, mas não neste projeto), geração de migrations, etc.

   **Uso de IA**: Como não havia restrição de uso de IA no desafio, é importante informar que utilizei IA para auxiliar na criação de testes unitários e de integração e de partes do código(auto complete), principalmente com VUE, tecnologia que eu nunca tinha trabalhado antes, e claro, sempre revisando e adaptando o código gerado para garantir a qualidade e a segurança do código.

## Considerações finais
   - O projeto foi desenvolvido com o intuito de demonstrar conhecimento em diversas tecnologias e boas práticas de desenvolvimento de software, embora esteja longe do rigor e cuidado que eu teria em um projeto real. A intenção foi demonstrar capacidade de entrega com qualidade, considerando o tempo de entrega. Desacoplei bastante o código, utilizei cos conceitos clássicos/tradicionais de se trabalhar em camadas, criei testes, utilizei boas práticas de desenvolvimento de software, etc...mas ainda haveria muito a ser feito para chegar no nível de qualidade que eu gostaria. Poderia ir bem mais afundo, usando DDD e estruturas de pastas e arquivos mais organizadas, mais orientadas a domínio, mas seria desnecessário para o escopo do desafio.
   
   