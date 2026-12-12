REATE DATABASE projeto_final_biblioteca;

USE projeto_final_biblioteca;

CREATE TABLE usuarios (
   id INT PRIMARY KEY AUTO_INCREMENT,
   nome VARCHAR(30) NOT NULL,
   email VARCHAR(50) NOT NULL,
   password VARCHAR(250)
   );
   
   CREATE TABLE clientes (
   id INT PRIMARY KEY AUTO_INCREMENT,
   nome VARCHAR(50),
   codigo VARCHAR(6) NOT NULL UNIQUE DEFAULT (UPPER(SUBSTRING(MD5(RAND()), 1, 6))),
   telefone VARCHAR(20)
   );
   
   CREATE TABLE autores (
   id INT PRIMARY KEY AUTO_INCREMENT,
   nome VARCHAR(50),
   genero_textual VARCHAR(100)
   );
   
   CREATE TABLE editoras (
   id INT PRIMARY KEY AUTO_INCREMENT,
   nome VARCHAR(50),
   cnpj CHAR(14) NOT NULL
   );
   
   CREATE TABLE livros (
   id INT PRIMARY KEY AUTO_INCREMENT,
   ano_publicacao DATE,
   titulo VARCHAR(100),
   id_autor INT,
   id_editora INT,
   
   FOREIGN KEY 
   (id_autor)
   REFERENCES 
   autores(id),
   
   FOREIGN KEY
   (id_editora)
   REFERENCES
   editoras(id)
   );
   
CREATE TABLE emprestimos (
id INT PRIMARY KEY AUTO_INCREMENT,

id_livro INT,
id_cliente INT,

FOREIGN KEY
(id_cliente)
REFERENCES
clientes(id),

FOREIGN KEY
(id_livro)
REFERENCES
livros(id)
);



ALTER TABLE usuarios ADD COLUMN email VARCHAR(100) UNIQUE NOT NULL;
ALTER TABLE usuarios RENAME COLUMN hash_senha TO password;
