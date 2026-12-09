-- Active: 1795607127997@@127.0.0.1@3308@smartcoffee_manu
-- Active: 1794936279300@@127.0.0.1@3308@mysql

USE smartcoffee_manu;

START TRANSACTION;

INSERT INTO pedido (data_pedido, status, valor_total, id_cliente)
VALUES (NOW(), 'ABERTO', 14.00, 1);

INSERT INTO item_pedido (id_pedido, id_produto, quantidade, preco_unitario)
VALUES (LAST_INSERT_ID(), 1, 2, 7.00);

SELECT * FROM pedido 
ORDER BY id_pedido 
DESC LIMIT 1;
SELECT * FROM item_pedido
WHERE id_pedido = (SELECT id_pedido 
FROM pedido 
ORDER BY id_pedido 
DESC LIMIT 1);

COMMIT;

START TRANSACTION;

INSERT INTO pedido (data_pedido, status, valor_total, id_cliente)
VALUES (NOW(), 'ABERTO', 13.00, 1);

INSERT INTO item_pedido (id_pedido, id_produto, quantidade, preco_unitario)
VALUES (LAST_INSERT_ID(), 4, 1, 13.00);

SELECT * FROM pedido 
ORDER BY id_pedido 
DESC LIMIT 1;

ROLLBACK;

