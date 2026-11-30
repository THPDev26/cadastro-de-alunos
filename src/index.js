const express = require('express');

const app = express();
const path = require('path');

let alunos = [];
let proximoId = 1;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (request, response) => {
    return response.json({ 
        message: "Api alunos funcionando..." 
    });
});

app.post('/alunos', (request, response) => {
    const { nome, matricula, nota1, nota2 } = request.body;

    const aluno = {
        id: proximoId,
        nome,
        matricula,
        nota1,
        nota2,
    }

    alunos.push(aluno);
    proximoId++;
    
    return response.status(201).json(aluno);
});

app.get('/alunos', (request, response) => {
    const { matricula } = request.query;

    if (matricula) {
        const resultado = alunos.filter((aluno) => {
            return aluno.matricula == matricula;
        })

        return response.status(200).json(resultado);
    }

    return response.status(200).json(alunos);
})

app.put('/alunos/:id', (request, response) => {
    const id = Number(request.params.id);
    const { nome, matricula, nota1, nota2 } = request.body;

    const alunoEncontrado = alunos.find((aluno) => {
        return aluno.id === id;
    });

    if (!alunoEncontrado) {
        return response.json({
            message: 'Aluno não encontrado.'
        });
    }

 const alunoAtualizado = {
        id,
        nome,
        matricula,
        nota1,
        nota2
    };

    alunos = alunos.map((aluno) => {
        if (aluno.id === id) {
            return alunoAtualizado;
        }

        return aluno;
    });

    return response.json(alunoAtualizado);
});

app.delete('/alunos/:id', (request, response) => {
    const id = Number(request.params.id);

    const alunoEncontrado = alunos.find((aluno) => {
        return aluno.id === id;
    });

    if (!alunoEncontrado) {
        return response.json({
            message: 'Aluno não encontrado.'
        });
    }

    alunos = alunos.filter((aluno) => {
        return aluno.id !== id;
    });

    return response.json({
        message: 'Aluno excluído com sucesso.'
    });
});


app.listen(3333, () => {
    console.log("Api executando na porta 3333");
});