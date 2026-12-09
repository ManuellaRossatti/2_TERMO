-- Active: 1795607127997@@127.0.0.1@3308@smartcoffee_manu
-- 14. Escreva uma tabela simples chamada mesa com id_mesa
-- PK e numero obrigatório.
CREATE TABLE mesa ( id_mesa INT PRIMARY KEY,
Numero INT NOT NULL );

-- 15. Escreva uma consulta que liste nome e preço dos produtos
-- acima de R$ 10.
SELECT nome, preco
FROM produto WHERE preco > 10;

-- 17. Escreva um JOIN entre PRODUTO e CATEGORIA.
SELECT produto.nome, categoria.nome
FROM produto
INNER JOIN categoria ON produto.id_categoria = categoria.id_categoria;

-- 18. Escreva um INSERT de uma categoria chamada Bebidas
-- Geladas.
INSERT INTO categoria (nome) VALUES ('Bebidas Geladas');

-- 29. Crie em SQL as tabelas CLIENTE e CATEGORIA,usando PK e pelo
-- menos uma regra de integridade.
CREATE TABLE cliente ( id_cliente INT PRIMARY KEY,
nome VARCHAR(100) NOT NULL,
cpf CHAR(11) NOT NULL UNIQUE);
CREATE TABLE categoria ( id_categoria INT PRIMARY KEY,
nome VARCHAR(50) NOT NULL UNIQUE);

-- 30. Escreva um INSERT para CLIENTE e um INSERT para
-- CATEGORIA.
INSERT INTO cliente (id_cliente, nome, cpf)
VALUES (1, 'Ana Silva', '12345678901');
INSERT INTO categoria (id_categoria, nome)
VALUES (1, 'Cafés Especiais');

-- 31. Escreva uma consulta que mostre produtos com preço acima de 10
-- e ordene pelo preço.
SELECT nome, preco
FROM produto
WHERE preco > 10
ORDER BY preco ASC;

-- 32. Escreva um JOIN entre PRODUTO e CATEGORIA.
SELECT produto.nome AS produto, produto.preco, categoria.nome AS categoria
FROM produto
INNER JOIN categoria ON produto.id_categoria = categoria.id_categoria;

-- 33. Escreva um UPDATE seguro para alterar o preço de um produto específico. Inclua o
-- SELECT de conferência antes.
SELECT id_produto, nome, preco
FROM produto
WHERE id_produto = 1;
UPDATE produto
SET preco = 12.50
WHERE id_produto = 1;

-- 34. Escreva uma transação curta: altere o preço de um produto,
-- confira e finalize com ROLLBACK.
START TRANSACTION;
UPDATE produto
SET preco = 15.00
WHERE id_produto = 1;
SELECT id_produto, nome, preco
FROM produto
WHERE id_produto = 1;
ROLLBACK;