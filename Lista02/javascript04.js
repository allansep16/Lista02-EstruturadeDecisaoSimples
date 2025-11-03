let idade = Number(prompt("Digite sua idade:"));
if (idade >= 0 && idade <= 12) {
    console.log("Você é criança.");
} else if (idade >= 13 && idade <= 17) {
    console.log("Você é adolescente.");
} else if (idade >= 18 && idade <= 59) {
    console.log("Você é adulto.");
} else {
    console.log("Você é idoso.");
}