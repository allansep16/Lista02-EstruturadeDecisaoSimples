let peso = Number(prompt("Digite seu peso (kg):"));
let altura = Number(prompt("Digite sua altura (m):"));
let imc = peso / (altura * altura);
console.log("IMC: " + imc.toFixed(2));
if (imc < 18.5) {
    console.log("Classificação: Abaixo do peso");
} else if (imc >= 18.5 && imc < 25) {
    console.log("Classificação: Peso normal");
} else if (imc >= 25 && imc < 30) {
    console.log("Classificação: Sobrepeso");
} else {
    console.log("Classificação: Obesidade");
}