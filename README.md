# 💎 Lumina Folheados - E-commerce de Folheados

Sistema de gerenciamento para uma loja de folheados desenvolvido em **TypeScript**. O projeto simula as operações básicas de um e-commerce (CRUD), permitindo o controle de produtos como brincos e colares.

[cite_start]Este projeto foi desenvolvido **Performance Goal ** para o Bloco 01 da Generation Brasil

## 🚀 Funcionalidades

O sistema conta com as seguintes operações:
- **Listar todos os Produtos:** Exibe todos os itens cadastrados no estoque.
- **Listar por ID:** Busca um produto específico através do seu código identificador.
- **Cadastrar Produto:** Permite a entrada de novos brincos ou colares no sistema.
- **Atualizar Produto:** Altera informações de produtos já existentes.
- **Deletar Produto:** Remove itens do estoque.

## 🛠️ Tecnologias Utilizadas

- **Linguagem:** TypeScript
- **Ambiente:** Node.js
- **Bibliotecas:** `Input` (entrada de dados) e `colors` (estilização do terminal)
- **Paradigma:** Programação Orientada a Objetos (POO) 

## 🏗️ Estrutura de POO Aplicada

O projeto aplica conceitos avançados de POO para garantir um código limpo e escalável:
- **Abstração:** Classe `Produto` como base para todos os itens.
- **Herança:** Classes `Brinco` e `Colar` herdam de `Produto`.
- **Encapsulamento:** Atributos privados acessados via Getters e Setters.
- **Polimorfismo:** Sobrescrita de métodos para exibir detalhes específicos de cada tipo de folheado.
- **Interface:** Contrato `ProdutoRepository` definindo as regras do CRUD.
- **Collections:** Gerenciamento de dados em memória utilizando `Arrays` dentro da `ProdutoController`.

## 📥 Como Executar

1. Clone o repositório:
   ```bash
   git clone [https://github.com/wallaceespy/projeto_final_bloco_01.git](https://github.com/wallaceespy/projeto_final_bloco_01.git)
