//Para a criação dos alunos devemos ter o nome, e-mail e data de cadastro
const { v4: uuidv4 } = require('uuid');
const db = require('../db');
const { modificar } = require('./cursos');
const Aluno = {
    criar(nome, email, callback) {
        const aluno = {
            nome: nome,
            email: email,
            registroAcademico: uuidv4(),
            dataCadastro: new Date(),
            cursosInscritos:[]
        }
        const sql = "INSERT INTO Alunos (nome, email,uuid,data_cadastro,cursos_inscritos) VALUES (?, ?, ?, ?,?)";
        const values = [aluno.nome, aluno.email, aluno.registroAcademico, aluno.dataCadastro, JSON.stringify(aluno.cursosInscritos)];

        db.query(sql, values, (err, result) => {
            if(err){
                console.error("Erro ao inserir aluno no banco de dados:", err);
                return callback(err,null); 
            }else{
                console.log("Aluno inserido com sucesso no banco de dados.");
                callback(null,result);
            }
        })
    },
    pesquisar(nome, callback) {
        const sql = "SELECT * FROM Alunos WHERE nome = ?";
        db.query(sql, nome, (err, result) => {
            if (err) {
                console.error("Erro ao pesquisar aluno no banco de dados:", err);
                return callback(err,null);
            }
            console.log(result,"Encontrado no banco")
            callback(null, result);
        })
    },
    modificar(curso_uuid, aluno_uuid, callback){
        const sql = "UPDATE Alunos SET cursos_inscritos = JSON_ARRAY_APPEND(cursos_inscritos, '$', ?) WHERE uuid = ?";
        db.query(sql, [curso_uuid, aluno_uuid], (err, result) => {
            if (err) {
                console.error("Erro ao modificar aluno no banco de dados:", err);
                return callback(err,null);
            }
            console.log("Aluno modificado com sucesso no banco de dados.");
            callback(null,result);
        })
    },
    pesquisarCurso(aluno_uuid,callback){
        const sql = "SELECT * FROM Alunos WHERE uuid = ? ";
        db.query(sql, [aluno_uuid], (err, result) => {
            if (err) {
                console.error("Erro ao pesquisar inscrição no banco de dados:", err);
                return callback(err,null);
            }
            console.log(result,"Encontrado no banco")
            callback(null, result);
        })
    }

}

module.exports = Aluno;