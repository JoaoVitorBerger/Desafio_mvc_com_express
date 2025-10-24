create database desafio;
use desafio;

create table Alunos(
nome VARCHAR(255) NOT NULL,
email VARCHAR(255) NOT NULL,
uuid VARCHAR(32) NOT NULL PRIMARY KEY,
data_cadastro VARCHAR(10) NOT NULL,
cursos_inscritos JSON
);

create table Cursos(
nome VARCHAR(255) NOT NULL,
descricao VARCHAR(255) NOT NULL,
uuid VARCHAR(32) NOT NULL PRIMARY KEY,
data_criacao VARCHAR(10) NOT NULL,
alunos_inscritos JSON
);

create table Inscricao(
aluno_uuid VARCHAR(32),
curso_uuid VARCHAR(32),
FOREIGN KEY(aluno_uuid)REFERENCES Alunos(uuid),
FOREIGN KEY(curso_uuid)REFERENCES Cursos(uuid),
data_criacao VARCHAR(10) NOT NULL  
)