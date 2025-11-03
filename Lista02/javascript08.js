let salario = Number(prompt("Digite o salário do funcionário:"));
let bonus;
if (salario > 2000) {
    bonus = salario * 0.10;
} else {
    bonus = salario * 0.05;
}
console.log("Bônus: R$ " + bonus.toFixed(2));