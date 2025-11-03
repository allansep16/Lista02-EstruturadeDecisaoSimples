let nome1 = prompt("Digite o nome da primeira pessoa:");
let idade1 = Number(prompt("Digite a idade da primeira pessoa:"));
let nome2 = prompt("Digite o nome da segunda pessoa:");
let idade2 = Number(prompt("Digite a idade da segunda pessoa:"));
if (idade1 > idade2) {
    console.log(nome1 + " é mais velho(a).");
} else if (idade2 > idade1) {
    console.log(nome2 + " é mais velho(a).");
} else {
    console.log("Ambos têm a mesma idade.");
}