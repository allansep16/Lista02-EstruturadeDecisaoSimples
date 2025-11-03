let codigo = Number(prompt("Digite o código do produto (1, 2 ou 3):"));
let quantidade = Number(prompt("Digite a quantidade comprada:"));
let preco;
if (codigo === 1) {
    preco = 10.00;
} else if (codigo === 2) {
    preco = 15.00;
} else if (codigo === 3) {
    preco = 20.00;
} else {
    preco = 0;
    console.log("Código inválido.");
}
let total = preco * quantidade;
console.log("Valor total: R$ " + total.toFixed(2));