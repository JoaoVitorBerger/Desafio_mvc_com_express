const { pesquisar } = require("./alunos");
const db = require('../db');
const Inscricao = {
    criar(aluno, curso,callback){
        const inscricao = {
            aluno: aluno,
            curso: curso,
            dataInscricao: new Date()
        }
        const sql = "INSERT INTO inscricao (aluno_uuid, curso_uuid, data_criacao) VALUES (?, ?, ?)";
        const values = [inscricao.aluno, inscricao.curso, inscricao.dataInscricao];
        db.query(sql, values, (err, result) => {
            if(err){
                console.error("Erro ao inserir inscrição no banco de dados:", err);
                return callback(err,null); 
            }else{
                console.log("Inscrição inserida com sucesso no banco de dados.");
                callback(null,result);
            }
        })
    },
 
}
module.exports = Inscricao;