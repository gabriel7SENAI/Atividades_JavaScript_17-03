const prompt = require("prompt-sync")();
console.clear();

// let gasolinaPreco = 6.49;
// let etanolPreco = 4.50;

// let combustivelTipo = prompt("Digite o tipo de combustível do carro: ");
// if (combustivelTipo != "gasolina" && combustivelTipo != "etanol") {
//     console.log("Tipo de combustível inválido");
// }
// else {
//     let combustivelGasto = Number(prompt("Digite o gasto médio de combustível do carro: "));
//     let distancia = Number(prompt("Digite a distância da viagem: "));

//     let totalCombustivel = distancia / combustivelGasto;

//     if (combustivelTipo === "gasolina") {
//         let totalViagem = totalCombustivel * gasolinaPreco;
//         console.log(`Total gasto: R$${totalViagem.toFixed(2)}`);
//     }
//     else if (combustivelTipo === "etanol") {
//         let totalViagem = totalCombustivel * etanolPreco;
//         console.log(`Total gasto: R$${totalViagem.toFixed(2)}`);
//     }
// }


// let notaUm = Number(prompt("Digite a 1° nota: "));
// let notaDois = Number(prompt("Digite a 2° nota: "));
// let notaTres = Number(prompt("Digite a 3° nota: "));

// let media = (notaUm + notaDois + notaTres) / 3;
// console.log(`Sua média: ${media.toFixed(2)}`);

// if (media > 7) {
//     console.log("Passou de Semestre!");
// }
// else if (media >= 5) {
//     console.log("Recuperação!");
// }
// else {
//     console.log("Reprovado!")
// }


// let peso = Number(prompt("Digite seu peso: "));
// let altura = Number(prompt("Digite sua altura: "));

// let imc = peso / (altura * altura);
// console.log(`IMC = ${imc.toFixed(1)}`)

// if (imc > 40) {
//     console.log("Obesidade Grave.");
// }
// else if (imc >= 30) {
//     console.log("Obesidade.");
// }
// else if (imc >= 25) {
//     console.log("Acima do peso.");
// }
// else if (imc >= 18.5) {
//     console.log("Peso normal.");
// }
// else {
//     console.log("Abaixo do peso.");
// }


// let preco = Number(prompt("Qual o preço do produto: "));
// let pagar = 0;
// let parcelas = 0;

// console.log(`1 - Débito (10% desc.)
// 2 - Dinheiro/PIX (15% desc.)
// 3 - 2X sem juros
// 4 - + de 3X (10% juros)`);
// let opcao = Number(prompt("Digite a opção: "));

// switch (opcao) {
//     case 1:
//         pagar = preco * (1 - 0.10);
//         break;
//     case 2:
//         pagar = preco * (1 - 0.15);
//         break;
//     case 3:
//         parcelas = 2;
//         pagar = preco / parcelas;
//         break;
//     case 4:
//         parcelas = Number(prompt("Em quantas vezes deseja pagar: "));
//         pagar = (preco * (1 + 0.10)) / parcelas;
//         break;
// }

// if (parcelas == 2) {
//     console.log(`Valor a ser pago: 2X de R$${pagar.toFixed(2)}`);
// }
// else if (parcelas > 2) {
//     console.log(`Valor a ser pago: ${parcelas}X de R$${pagar.toFixed(2)}`);
// }
// else {
//     console.log(`Valor a ser pago: R$${pagar.toFixed(2)}`);
// }