const { v4: uuidv4 } = require('uuid');
const db = require('../db');
const { modificar } = require('./alunos');
const Curso ={
     criar(nome, descricao,callback){
        const curso = {
            nome: nome,
            descricao:descricao,
            codigoCurso: uuidv4(),
            dataCriacao: new Date(),
            alunosIncritos:[]
        }
        const sql = "INSERT INTO Cursos (nome, descricao,uuid,data_criacao,alunos_inscritos) VALUES (?, ?, ?, ?,?)";
        const values = [curso.nome, curso.descricao, curso.codigoCurso, curso.dataCriacao, JSON.stringify(curso.alunosIncritos)];

        db.query(sql, values, (err, result) => {
            if(err){
                console.error("Erro ao inserir curso no banco de dados:", err);
                return callback(err,null); 
            }else{
                console.log("Curso inserido com sucesso no banco de dados.");
                callback(null,result);
            }
        })
        
    },
    pesquisar(nome,descricao,callback){
        const sql = "SELECT * FROM Cursos WHERE nome = ? AND descricao = ?";
        db.query(sql, [nome, descricao],(err, results) => {
            if (err) {
                console.error("Erro ao pesquisar curso no banco de dados:", err);
                return callback(err, null);
            }
            console.log(results,"Encontrado no banco")
            callback(null, results);
        })
    },
    modificar(aluno_uuid, curso_uuid, callback){
        const sql = "UPDATE Cursos SET alunos_inscritos = JSON_ARRAY_APPEND(alunos_inscritos, '$', ?) WHERE uuid = ?";
        db.query(sql, [aluno_uuid, curso_uuid], (err, result) => {
            if (err) {
                console.error("Erro ao modificar curso no banco de dados:", err);
                return callback(err,null);
            }
            console.log("Curso modificado com sucesso no banco de dados.");
            callback(null,result);
        })
    },
    pesquisarAlunos(curso_uuid, callback){
        const sql = "SELECT alunos_inscritos FROM Cursos WHERE uuid = ?";
        db.query(sql, [curso_uuid], (err, result) => {
            if (err) {
                console.error("Erro ao pesquisar alunos do curso no banco de dados:", err);
                return callback(err,null);
            }
            console.log("Alunos do curso pesquisados com sucesso no banco de dados.");
            callback(null,result);
        })
    },
    sobre(curso_uuid, callback){
        const sql = "SELECT * FROM Cursos WHERE uuid = ?";
        db.query(sql, [curso_uuid], (err, result) => {
            if (err) {
                console.error("Erro ao pesquisar curso no banco de dados:", err);
                return callback(err,null);
            }
            console.log("Curso pesquisado com sucesso no banco de dados.");
            callback(null,result);
        })
    }
}

module.exports = Curso;