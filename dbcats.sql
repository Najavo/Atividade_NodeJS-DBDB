-- Apagando o Banco de Dados
DROP DATABASE dbcats;

-- Criando o Banco de Dados
CREATE DATABASE dbcats;

-- Acessando o Banco de Dados Criado
USE dbcats;

-- Criando as tabelas do Banco de Dados
CREATE TABLE tbCats(
    codCat INT AUTO_INCREMENT PRIMARY KEY,
    nome_categoria VARCHAR (100) NOT NULL,
    descricao VARCHAR (100)
);

-- Visualizando as Tabelas Criadas
SHOW TABLES;

-- Visualizando as Estruturas das Tabelas Criadas
DESC tbCats;

-- Inserindo Registros nas Tabelas
INSERT into tbCats(nome_categoria, descricao)
VALUES ('camisetas', 'Camiseta é uma peça de roupa básica, leve e sem botões, geralmente de algodão, que cobre o tronco e possui mangas curtas.');
INSERT into tbCats(nome_categoria, descricao)
VALUES ('camisas', 'Camisas são peças de vestuário usadas para cobrir o tronco, geralmente confeccionadas em tecido leve, com gola, mangas (curtas ou longas) e fechamento frontal por botões.');
INSERT into tbCats(nome_categoria, descricao)
VALUES ('calcas', 'Calças são peças de vestuário usadas da cintura para baixo, com duas aberturas separadas para cobrir cada perna.');
INSERT into tbCats(nome_categoria, descricao)
VALUES ('jeans', 'Calça resistente feita de denim (tecido de algodão).');
INSERT into tbCats(nome_categoria, descricao)
VALUES ('bermudas', 'Bermudas são calças curtas que geralmente terminam na altura dos joelhos, usadas em climas quentes ou ocasiões informais.');
INSERT into tbCats(nome_categoria, descricao)
VALUES ('polos', 'Polos são as duas extremidades opostas de um eixo ou sistema, onde se concentram propriedades contrárias (como norte e sul, ou positivo e negativo).');
INSERT into tbCats(nome_categoria, descricao)
VALUES ('jaquetas', 'alugadJaquetas são peças de vestuário externas, de mangas compridas e abertura frontal (com zíper ou botões), usadas sobre outras roupas para proteger do frio e complementar o estilo.o');
INSERT into tbCats(nome_categoria, descricao)
VALUES ('moletons', 'Moletons são peças de roupa feitas de malha grossa, geralmente de algodão ou poliéster, ideais para aquecer e oferecer conforto em dias frios.');
INSERT into tbCats(nome_categoria, descricao)
VALUES ('blazers', 'Um blazer é uma jaqueta de alfaiataria estruturada, com lapelas, que transita entre o casual e o formal sem fazer parte de um conjunto de terno.');
INSERT into tbCats(nome_categoria, descricao)
VALUES ('ternos', 'Um terno é um conjunto formal de vestuário masculino composto por três peças confeccionadas no mesmo tecido e cor: paletó, colete e calça.');
INSERT into tbCats(nome_categoria, descricao)
VALUES ('perfumes', 'Perfumes são misturas líquidas de óleos essenciais, compostos aromáticos, fixadores e solventes usadas para conferir um aroma agradável ao corpo ou a ambientes.');

-- Visualizando os Registros/Dados nas Tabelas
SELECT * FROM tbCats;

-- Busca por Nome
SELECT * FROM 
    tbCats
WHERE
    nome_categoria
LIKE
    '%i%';

-- Busca por Código
SELECT * FROM 
    tbCats
WHERE
    codCat = 5;

-- Alterando Registros Diários
-- UPDATE tbCats SET nome_categoria=?, descricao=? WHERE codCat=?;


-- Nova Categoria
-- {
--         "nome_categoria": "cardigans",
--         "descricao": "Cardigan é um casaco de malha ou tricô com abertura frontal, geralmente fechado por botões ou zíper."
--     }