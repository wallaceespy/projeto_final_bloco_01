# 💎 Lumina Folheados - E-commerce de Folheados

Sistema de gerenciamento para uma loja de folheados desenvolvido em **TypeScript**. O projeto simula as operações básicas de um e-commerce (CRUD), permitindo o controle de produtos como brincos e colares.

[cite_start]Este projeto foi desenvolvido **Performance Goal ** para o Bloco 01 da Generation Brasil[cite: 4, 30].

## 🚀 Funcionalidades

O sistema conta com as seguintes operações:
- [cite_start]**Listar todos os Produtos:** Exibe todos os itens cadastrados no estoque[cite: 57].
- [cite_start]**Listar por ID:** Busca um produto específico através do seu código identificador[cite: 58].
- [cite_start]**Cadastrar Produto:** Permite a entrada de novos brincos ou colares no sistema[cite: 59].
- [cite_start]**Atualizar Produto:** Altera informações de produtos já existentes[cite: 60].
- [cite_start]**Deletar Produto:** Remove itens do estoque[cite: 61].

## 🛠️ Tecnologias Utilizadas

- **Linguagem:** TypeScript
- **Ambiente:** Node.js
- **Bibliotecas:** `readline-sync` (entrada de dados) e `colors` (estilização do terminal)
- [cite_start]**Paradigma:** Programação Orientada a Objetos (POO) [cite: 82]

## 🏗️ Estrutura de POO Aplicada

O projeto aplica conceitos avançados de POO para garantir um código limpo e escalável:
- [cite_start]**Abstração:** Classe `Produto` como base para todos os itens[cite: 40].
- [cite_start]**Herança:** Classes `Brinco` e `Colar` herdam de `Produto`[cite: 40, 74].
- [cite_start]**Encapsulamento:** Atributos privados acessados via Getters e Setters[cite: 72].
- [cite_start]**Polimorfismo:** Sobrescrita de métodos para exibir detalhes específicos de cada tipo de folheado[cite: 74].
- [cite_start]**Interface:** Contrato `ProdutoRepository` definindo as regras do CRUD[cite: 75, 76].
- [cite_start]**Collections:** Gerenciamento de dados em memória utilizando `Arrays` dentro da `ProdutoController`[cite: 92].

## 📥 Como Executar

1. Clone o repositório:
   ```bash
   git clone [https://github.com/wallaceespy/projeto_final_bloco_01.git](https://github.com/wallaceespy/projeto_final_bloco_01.git)
