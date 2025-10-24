const { render } = require('ejs')
const Aluno = require('../model/alunos')
const Curso = require('../model/cursos')
const Inscricao = require('../model/inscricoes')
const controler = {
    renderHome: (req, res) => {
        res.render('index')
    },
    renderHomeAluno: (req, res) => {
        res.render('createUser')
    },
    renderHomeCurso: (req, res) => {
        res.render('createCourse')
    }
    ,
    renderHomeInscricao: (req, res) => {
        res.render('inscricao')
    },
    renderHomeSobreCursos: (req, res) => {
        res.render('aboutUser')
    },
    renderHomeSobreAlunos: (req, res) => {
        res.render('aboutCourse')
    },

    createAluno: (req, res) => {
        //Criar um aluno com as informações que vem do send do form e inserir no banco
        let { nome, mail } = req.body
        let normalizando_nome = nome.trim().replaceAll(" ", "_").toUpperCase()
        Aluno.pesquisar(normalizando_nome, (err, results) => {
            if (results.length > 0) return res.render('message', { message: "Aluno já cadastrado", caminho: "/homeAluno" });
            Aluno.criar(normalizando_nome, mail, (err, result) => {
                if (err) { return res.status(500).send('Erro ao cadastrar aluno.') };
                res.redirect('/homeAluno');
            })
        })
    },
    createCourse: (req, res) => {
        let { nome_curso, descricao_curso } = req.body
        let normalizando_curso = nome_curso.trim().replaceAll(" ", "_").toUpperCase()
        let normalizando_descricao = descricao_curso.trim().replaceAll(" ", "_").toUpperCase()
        Curso.pesquisar(normalizando_curso, normalizando_descricao, (err, results) => {
            if (results.length > 0) return res.render('message', { message: "Curso já cadastrado", caminho: "/homeCurso" });
            Curso.criar(normalizando_curso, normalizando_descricao, (err, result) => {
                if (err) return res.status(500).send('Erro ao cadastrar curso.');
                res.redirect('/homeCurso');
            })
        }
        )

    }, inscreverUsuario: (req, res) => {
        let { aluno_uuid, curso_uuid } = req.body
        console.log(aluno_uuid, curso_uuid)
        Inscricao.pesquisar(aluno_uuid, curso_uuid, (err, results) => {
            if (results.length > 0 ) return res.render('message', { message: "Aluno já inscrito nesse curso", caminho: "/homeInscricao" });
            Inscricao.criar(aluno_uuid, curso_uuid, (err, result) => {
                //Aqui o aluno deve conter o uuid do curso
                Aluno.modificar(curso_uuid,aluno_uuid, (err, resultsAluno) => {
                    if (err) return res.status(500).send('Erro ao pesquisar aluno.');
                })
                Curso.modificar(aluno_uuid,curso_uuid, (err, resultsCurso) => {
                    if (err) return res.status(500).send('Erro ao pesquisar curso.');
    
                })
                if (err) return res.status(500).send('Erro ao inscrever aluno no curso.');
                res.redirect('/homeInscricao');
            })
        })
       
    },
    exibirInfoCursoAluno: (req, res) => {
        // id do curso
        // pesquisar no array de cursos se o curso existe, caso ele exista vou solicitar as informações dos alunos inscritos nele e enviar para o meu template
        let idAluno = req.params.codigoCurso
        Aluno.pesquisarCurso(idAluno, (err, ValuesAlunos) => {
            if (err) return res.status(500).send('Erro ao pesquisar alunos.');
            let idAluno = JSON.parse(ValuesAlunos[0].cursos_inscritos)
            Curso.sobre(idAluno, (err, ValuesCursos)=>{
                if (err) return res.status(500).send('Erro ao pesquisar curso.');
                return res.json(ValuesCursos);
            })
        })


    },
    exibirInfoAluno: (req, res) => {
        let idCurso = req.params.registroAluno
        console.log(idCurso)
        Curso.pesquisarAlunos(idCurso, (err, ValuesCursos) => {
            let idCurso = JSON.parse(ValuesCursos[0].alunos_inscritos)
            Aluno.pesquisarCurso(idCurso, (err, ValuesAlunos)=>{
                if (err) return res.status(500).send('Erro ao pesquisar alunos.');
                return res.json(ValuesAlunos);
            })
        })

    }

}
module.exports = controler