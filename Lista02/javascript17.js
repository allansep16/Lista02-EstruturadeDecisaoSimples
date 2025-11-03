let salarioMinimo = Number(prompt("Digite o valor do salário mínimo:"));
let salarioFunc = Number(prompt("Digite o salário do funcionário:"));
let qtdSalarios = salarioFunc / salarioMinimo;
console.log("O funcionário recebe " + qtdSalarios.toFixed(2) + " salários mínimos.");