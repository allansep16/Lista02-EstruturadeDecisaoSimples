let idade = Number(prompt("Digite sua idade:"));
let sexo = prompt("Digite seu sexo (M ou F):").toUpperCase();
if ((sexo === "M" && idade >= 65) || (sexo === "F" && idade >= 60)) {
    console.log("Você pode se aposentar.");
} else {
    console.log("Você ainda não pode se aposentar.");
}