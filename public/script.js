const API_URL = '/alunos';

const form = document.getElementById('form-aluno');
const inputId = document.getElementById('aluno-id');
const inputNome = document.getElementById('nome');
const inputMatricula = document.getElementById('matricula');
const inputNota1 = document.getElementById('nota1');
const inputNota2 = document.getElementById('nota2');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelar = document.getElementById('btn-cancelar');
const formTitulo = document.getElementById('form-titulo');
const tabela = document.getElementById('tabela-alunos');

// Carrega os alunos assim que a página abre
document.addEventListener('DOMContentLoaded', carregarAlunos);

// Listar todos os alunos (GET /alunos)
async function carregarAlunos() {
    document.getElementById('busca-matricula').value = '';
    const resposta = await fetch(API_URL);
    const alunos = await resposta.json();
    renderizarTabela(alunos);
}

// Filtrar por matrícula (GET /alunos?matricula=...)
async function buscarPorMatricula() {
    const matricula = document.getElementById('busca-matricula').value.trim();
    if (!matricula) return carregarAlunos();

    const resposta = await fetch(`${API_URL}?matricula=${encodeURIComponent(matricula)}`);
    const alunos = await resposta.json();
    renderizarTabela(alunos);
}

// Desenha os dados na tabela
function renderizarTabela(alunos) {
    tabela.innerHTML = '';

    if (alunos.length === 0) {
        tabela.innerHTML = '<tr><td colspan="7" style="text-align:center;">Nenhum aluno encontrado.</td></tr>';
        return;
    }

    alunos.forEach(aluno => {
        const media = ((Number(aluno.nota1) + Number(aluno.nota2)) / 2).toFixed(1);
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td>${aluno.id}</td>
            <td>${aluno.nome}</td>
            <td>${aluno.matricula}</td>
            <td>${aluno.nota1}</td>
            <td>${aluno.nota2}</td>
            <td><strong>${media}</strong></td>
            <td>
                <button class="btn-editar" onclick='prepararEdicao(${JSON.stringify(aluno)})'>Editar</button>
                <button class="btn-excluir" onclick="excluirAluno(${aluno.id})">Excluir</button>
            </td>
        `;
        tabela.appendChild(tr);
    });
}

// Cadastrar (POST) ou Atualizar (PUT)
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = inputId.value;
    const dados = {
        nome: inputNome.value,
        matricula: inputMatricula.value,
        nota1: Number(inputNota1.value),
        nota2: Number(inputNota2.value)
    };

    if (id) {
        // Atualizar existente
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });
    } else {
        // Criar novo
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });
    }

    resetarFormulario();
    carregarAlunos();
});

// Preenche o formulário para edição
function prepararEdicao(aluno) {
    inputId.value = aluno.id;
    inputNome.value = aluno.nome;
    inputMatricula.value = aluno.matricula;
    inputNota1.value = aluno.nota1;
    inputNota2.value = aluno.nota2;

    formTitulo.innerText = `Editando Aluno #${aluno.id}`;
    btnSalvar.innerText = 'Atualizar Aluno';
    btnCancelar.classList.remove('oculto');
}

// Excluir aluno (DELETE /alunos/:id)
async function excluirAluno(id) {
    if (!confirm('Tem certeza que deseja excluir este aluno?')) return;

    await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    carregarAlunos();
}

// Limpa o formulário e volta ao modo de cadastro
btnCancelar.addEventListener('click', resetarFormulario);

function resetarFormulario() {
    form.reset();
    inputId.value = '';
    formTitulo.innerText = 'Cadastrar Novo Aluno';
    btnSalvar.innerText = 'Salvar Aluno';
    btnCancelar.classList.add('oculto');
}