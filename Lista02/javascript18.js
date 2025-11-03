let nomeAl = prompt("Digite o nome do aluno:");
let turno = prompt("Digite o turno (M ou V):").toUpperCase();
if (turno === "M") {
    console.log("Bom dia, " + nomeAl + "!");
} else if (turno === "V") {
    console.log("Boa tarde, " + nomeAl + "!");
} else {
    console.log("Turno inválido.");
}