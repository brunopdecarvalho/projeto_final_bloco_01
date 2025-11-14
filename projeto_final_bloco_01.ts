import readline from "readline-sync";

const precoCamiseta = 60;
const precoCalca = 100;
const precoBermuda = 80;
const precoTenis = 150;

let carrinho: string[] = [];

function mostrarMenu() {
  console.log("\n----- Bruno Store -----");
  console.log("\n1 - Camisetas (R$ "+ precoCamiseta+")");
  console.log("2 - Calças (R$ "+precoCalca+")");
  console.log("3 - Bermudas (R$ "+precoBermuda+")");
  console.log("4 - Tênis (R$ "+precoTenis +")");
  console.log("\n0 - Finalizar compra");
}

let opcao = -1;

while (opcao !== 0) {
  mostrarMenu();
  opcao = Number(readline.question("\nEscolha uma opcao: "));

  if (opcao === 1) {
    console.log("Você escolheu Camisetas – preço: R$ " + precoCamiseta + "\n");
    carrinho.push("Camiseta - R$ " + precoCamiseta);
  } else if (opcao === 2) {
    console.log("Você escolheu Calças – preço: R$ " + precoCalca + "\n");
    carrinho.push("Calça - R$ " + precoCalca);
  } else if (opcao === 3) {
    console.log("Você escolheu Bermudas – preço: R$ " + precoBermuda + "\n");
    carrinho.push("Bermuda - R$ " + precoBermuda);
  } else if (opcao === 4) {
    console.log("Você escolheu Tênis – preço: R$ " + precoTenis + "\n");
    carrinho.push("Tênis - R$ " + precoTenis);
  } else if (opcao === 0) {
    console.log("Finalizando compra...\n");
  } else {
    console.log("Opção inválida!\n");
  }
}

console.log("----- SEU CARRINHO -----");

if (carrinho.length === 0) {
  console.log("Carrinho vazio.");
} else {
  for (let item of carrinho) {
    console.log(item);
  }
}

let total = 0;

for (let item of carrinho) {
}

console.log("Muito obrigado por comprar conosco!")