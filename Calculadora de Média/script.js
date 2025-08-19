// Adiciona nova linha de nota/peso
document.getElementById('btn-adicionar').addEventListener('click', function() {
    const camposNotas = document.getElementById('campos-notas');
    const linhas = camposNotas.querySelectorAll('.linha-nota').length + 1;

    const div = document.createElement('div');
    div.className = 'linha-nota';

    const inputNota = document.createElement('input');
    inputNota.type = 'number';
    inputNota.placeholder = `Nota ${linhas}`;
    inputNota.className = 'nota';
    inputNota.min = 0.1;
    inputNota.max = 10;
    inputNota.step = 0.1;
    inputNota.required = true;

    const inputPeso = document.createElement('input');
    inputPeso.type = 'number';
    inputPeso.placeholder = `Peso ${linhas}`;
    inputPeso.className = 'peso';
    inputPeso.min = 0.1;
    inputPeso.step = 0.1;
    inputPeso.required = true;

    const btnRemover = document.createElement('button');
    btnRemover.type = 'button';
    btnRemover.className = 'remover-nota';
    btnRemover.title = 'Remover linha';
    btnRemover.textContent = '×';
    btnRemover.style.display = 'inline';

    btnRemover.addEventListener('click', function() {
        div.remove();
        atualizarRemover();
    });

    // Validação dinâmica
    inputNota.addEventListener('input', validarCampos);
    inputPeso.addEventListener('input', validarCampos);

    div.appendChild(inputNota);
    div.appendChild(inputPeso);
    div.appendChild(btnRemover);

    camposNotas.appendChild(div);

    atualizarRemover();
    validarCampos();
});

// Atualiza a visibilidade dos botões de remover
function atualizarRemover() {
    const linhas = document.querySelectorAll('.linha-nota');
    linhas.forEach((linha) => {
        const btn = linha.querySelector('.remover-nota');
        btn.style.display = (linhas.length > 1) ? 'inline' : 'none';
    });
}

// Validação dinâmica dos campos
function validarCampos() {
    const notas = document.querySelectorAll('.nota');
    const pesos = document.querySelectorAll('.peso');
    notas.forEach((nota) => {
        if (nota.value === "" || isNaN(nota.value) || nota.value < 0 || nota.value > 10) {
            nota.classList.add('input-erro');
        } else {
            nota.classList.remove('input-erro');
        }
    });
    pesos.forEach((peso) => {
        if (peso.value === "" || isNaN(peso.value) || peso.value <= 0) {
            peso.classList.add('input-erro');
        } else {
            peso.classList.remove('input-erro');
        }
    });
}

// Calcula a média ponderada
document.getElementById('btn-calcular').addEventListener('click', function() {
    const notas = document.querySelectorAll('.nota');
    const pesos = document.querySelectorAll('.peso');
    let somaNotas = 0;
    let somaPesos = 0;
    let camposValidos = true;

    for (let i = 0; i < notas.length; i++) {
        const nota = parseFloat(notas[i].value);
        const peso = parseFloat(pesos[i].value);

        if (
            isNaN(nota) || isNaN(peso) ||
            nota < 0 || nota > 10 ||
            peso <= 0
        ) {
            camposValidos = false;
            break;
        }

        somaNotas += nota * peso;
        somaPesos += peso;
    }

    const resultadoArea = document.getElementById('resultado-area');
    const resultadoFinal = document.getElementById('resultado-final').querySelector('span');
    const statusAluno = document.getElementById('status-aluno');

    if (!camposValidos || somaPesos === 0) {
        resultadoFinal.textContent = '--';
        statusAluno.textContent = 'Preencha todas as notas e pesos corretamente!';
        statusAluno.className = 'erro';
        resultadoArea.classList.remove('hidden');
        validarCampos();
        return;
    }

    const media = somaNotas / somaPesos;
    resultadoFinal.textContent = media.toFixed(2);

    // Status do aluno
    if (media >= 7) {
        statusAluno.textContent = 'Aprovado!';
        statusAluno.className = 'aprovado';
    } else if (media >= 5) {
        statusAluno.textContent = 'Recuperação!';
        statusAluno.className = 'recuperacao';
    } else {
        statusAluno.textContent = 'Reprovado!';
        statusAluno.className = 'reprovado';
    }

    resultadoArea.classList.remove('hidden');
});

// Inicializa a visibilidade do botão remover e validação
document.querySelectorAll('.nota, .peso').forEach(input => {
    input.addEventListener('input', validarCampos);
});
atualizarRemover();
validarCampos();

// Mostrar/ocultar instruções
const instrucoes = document.getElementById('instrucoes');
if (instrucoes) {
    const btnToggle = document.createElement('button');
    btnToggle.textContent = 'Mostrar/Ocultar Instruções';
    btnToggle.type = 'button';
    btnToggle.style.marginBottom = '10px';
    btnToggle.onclick = () => {
        instrucoes.style.display = instrucoes.style.display === 'none' ? 'block' : 'none';
    };
    instrucoes.parentNode.insertBefore(btnToggle, instrucoes);
}