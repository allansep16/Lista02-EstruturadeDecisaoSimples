let macas = Number(prompt("Digite o número de maçãs compradas:"));
let precoMaca;
if (macas < 12) {
    precoMaca = 0.50;
} else {
    precoMaca = 0.40;
}
let valorTotal = macas * precoMaca;
console.log("Valor total: R$ " + valorTotal.toFixed(2));