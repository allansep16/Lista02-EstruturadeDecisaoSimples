let nomeAluno = prompt("Digite o nome do aluno:");
let notaAluno = Number(prompt("Digite a nota do aluno:"));
if (notaAluno >= 7) {
    console.log(nomeAluno + " está aprovado.");
} else {
    console.log(nomeAluno + " está em recuperação.");
}