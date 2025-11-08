# 🚀 Simulação SAEP: Controle de Biblioteca Comunitária

Este projeto é uma simulação da prova prática SAEP, desenvolvida com Django (Backend) e React (Frontend).

---

## 1. Requisitos Funcionais (RFs)

Abaixo estão listados os requisitos funcionais para o sistema.

### Cadastro de Livros
* **RF01:** O sistema deve permitir cadastrar um novo livro (título, autor, ISBN, quantidade).
* **RF02:** O sistema deve permitir editar os dados de um livro existente.
* **RF03:** O sistema deve permitir excluir um livro.
* **RF04:** O sistema deve permitir visualizar todos os livros cadastrados.

### Cadastro de Usuários
* **RF05:** O sistema deve permitir cadastrar um novo usuário (nome, email, telefone).
* **RF06:** O sistema deve permitir editar os dados de um usuário.
* **RF07:** O sistema deve permitir excluir um usuário.
* **RF08:** O sistema deve permitir visualizar todos os usuários.
* **RF09:** O sistema deve possuir um mecanismo de login e senha (**Implementado**).

### Empréstimos e Devoluções
* **RF10:** O sistema deve permitir registrar um empréstimo, vinculando um usuário a um livro.
* **RF11:** O sistema deve registrar a data de empréstimo e a data de devolução prevista.
* **RF12:** O sistema deve permitir registrar uma devolução, marcando o empréstimo como "devolvido".
* **RF13:** O sistema deve listar todos os empréstimos ativos (não devolvidos).

---

## 2. Diagrama de Entidade-Relacionamento (DER)

Abaixo está o diagrama simplificado usado neste projeto.

![Diagrama de Entidade-Relacionamento](diagrama.png)

### Entidade: `Usuarios` (Usando o `auth_user` do Django)
* `id` (Chave Primária)
* `username` (Para login)
* `password` (Para login)
* `email`
* `nome`
* *(Relacionamento: Um `Usuario` pode ter muitos `Emprestimos`)*

### Entidade: `Livros` (Tabela `api_livro`)
* `id` (Chave Primária)
* `titulo` (Texto)
* `autor` (Texto)
* `isbn` (Texto)
* `quantidade` (Inteiro)
* *(Relacionamento: Um `Livro` pode estar em muitos `Emprestimos`)*

### Entidade: `Emprestimos` (Tabela `api_emprestimo`)
* `id` (Chave Primária)
* `usuario_id` (Chave Estrangeira de `Usuarios`)
* `livro_id` (Chave Estrangeira de `Livros`)
* `data_emprestimo` (Data)
* `data_devolucao_prevista` (Data)
* `data_devolucao_real` (Data, nula se não devolvido)
* *(Relacionamento: Um `Emprestimo` pertence a um `Usuario` e a um `Livro`)*