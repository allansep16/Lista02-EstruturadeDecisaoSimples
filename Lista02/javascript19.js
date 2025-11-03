let idade = Number(prompt("Digite sua idade:"));
if (idade >= 18 && idade <= 70) {
    console.log("Voto obrigatório.");
} else if ((idade >= 16 && idade < 18) || idade > 70) {
    console.log("Voto facultativo.");
} else {
    console.log("Não pode votar.");
}