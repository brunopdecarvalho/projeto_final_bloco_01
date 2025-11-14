import readline from "readline-sync";

const precoCamiseta = 60;
const precoCalca = 100;
const precoBermuda = 80;
const precoTenis = 150;

let carrinho: string[] = [];

function mostrarMenu() {
  console.log("\n----- Bruno Store -----");
  console.log("\n1 - Camisetas (R$ "+ precoCamiseta+")");
  console.log("\n2 - Calças (R$ "+precoCalca+")");
  console.log("\n3 - Bermudas (R$ "+precoBermuda+")");
  console.log("\n4 - Tênis (R$ "+precoTenis +")");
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

export interface ProdutoRepository {
adicionar(produto: Produto): void;
listar(): Produto[];
}

abstract class Produto {
protected nome: string;
protected preco: number;

constructor(nome: string, preco: number) {
this.nome = nome;
this.preco = preco;
}

public getNome(): string {
return this.nome;
}

public getPreco(): number {
return this.preco;
}

public abstract descricao(): string;
}

class Camiseta extends Produto {
public descricao(): string {
return `Camiseta - R$ ${this.preco}`;
}
}

class Calca extends Produto {
public descricao(): string {
return `Calça - R$ ${this.preco}`;
}
}

class Bermuda extends Produto {
public descricao(): string {
return `Bermuda - R$ ${this.preco}`;
}
}

class Tenis extends Produto {
public descricao(): string {
return `Tênis - R$ ${this.preco}`;
}
}

class CalculadoraTotal {}