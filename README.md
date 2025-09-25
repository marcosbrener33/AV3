# Blog Online - Sistema Completo

Este é um sistema de blog online completo, desenvolvido com um back-end em Node.js/Express e um front-end moderno em React. O projeto inclui funcionalidades completas de autenticação, gerenciamento de posts, categorias, comentários, curtidas, avatares de usuário e uma interface responsiva.

## Funcionalidades

-   **Autenticação de Usuários**: Registro, login e logout com sessões gerenciadas por JWT.
-   **Gerenciamento de Posts**: Usuários autenticados podem criar, editar e excluir seus próprios posts.
-   **Sistema de Categorias**: Posts podem ser associados a múltiplas categorias (ex: Animes, Jogos, Filmes, Tecnologia).
-   **Interatividade**:
    -   **Comentários**: Usuários logados podem comentar nos posts.
    -   **Curtidas (Likes)**: Usuários logados podem curtir e descurtir posts.
-   **Descoberta de Conteúdo**:
    -   **Barra Lateral**: Filtre posts por categoria ou ordene por data e popularidade.
    -   **Pesquisa**: Encontre posts por palavras-chave no título ou conteúdo.
-   **Perfis de Usuário**:
    -   **Avatares**: Usuários podem definir uma URL de avatar para seu perfil.
-   **Design Responsivo**: Layout limpo e moderno que se adapta a desktops e dispositivos móveis.

## Tecnologias Utilizadas

#### **Back-end**
-   **Node.js**: Ambiente de execução JavaScript.
-   **Express**: Framework para a construção da API REST.
-   **Sequelize**: ORM (Object-Relational Mapper) para interação com o banco de dados.
-   **SQLite**: Banco de dados relacional leve e baseado em arquivo.
-   **JWT (JSON Web Token)**: Para gerenciamento de autenticação e sessões.
-   **Bcrypt.js**: Para criptografia de senhas.

#### **Front-end**
-   **React**: Biblioteca para construção de interfaces de usuário.
-   **Vite**: Ferramenta de build e servidor de desenvolvimento ultrarrápido.
-   **React Router DOM**: Para gerenciamento de rotas.
-   **Axios**: Cliente HTTP para comunicação com a API.
-   **React Select**: Componente para o menu suspenso de categorias.

## Instalação e Execução

Siga os passos abaixo para instalar e rodar o projeto localmente.

### Pré-requisitos
-   [Node.js](https://nodejs.org/) (versão 18 ou superior)
-   [NPM](https://www.npmjs.com/) (geralmente instalado junto com o Node.js)

### 1. Clonar o Repositório
```bash
git clone [https://github.com/seu-usuario/nome-do-repositorio.git](https://github.com/seu-usuario/nome-do-repositorio.git)
cd nome-do-repositorio
```

### 2. Configurar o Back-end
Abra um terminal e execute os seguintes comandos:

```bash
# Navegue para a pasta do back-end
cd backend

# Instale as dependências
npm install

# Inicie o servidor em modo de desenvolvimento
npm run dev
```
O servidor back-end estará rodando em `http://localhost:3001`. Ele irá criar e popular automaticamente o banco de dados na primeira vez que for iniciado.

### 3. Configurar o Front-end
Abra um **novo terminal** (deixe o terminal do back-end rodando) e execute os seguintes comandos:

```bash
# Navegue para a pasta do front-end
cd frontend

# Instale as dependências
npm install

# Inicie a aplicação
npm run dev
```
A aplicação front-end estará disponível em `http://localhost:5173` (ou outra porta indicada no terminal).

## Uso
Após iniciar os dois servidores, acesse o endereço do front-end no seu navegador para usar o blog.

1.  **Registre uma nova conta** na página de registro.
2.  **Faça o login** com suas credenciais.
3.  **Atualize seu perfil** adicionando uma URL de avatar na página de perfil (acessível ao clicar no seu nome/avatar).
4.  **Crie novos posts**, associando-os a uma ou mais categorias.
5.  **Navegue pela página inicial**, filtre, ordene e pesquise por posts.
6.  **Interaja** com os posts curtindo e comentando.

---
Desenvolvido como parte de um projeto guiado.