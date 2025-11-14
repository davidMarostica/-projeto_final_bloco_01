import * as readline from "readline-sync";

interface Produto {
  id: number;
  nome: string;
  preco: number;
  quantidade: number;
  categoria: string;
  autor: string;
}

let produtos: Produto[] = [];
let proximoId: number = 1;
let executando: boolean = true;

function exibirMenu(): void {
  console.log("\n==========================================");
  console.log("          SISTEMA BOOKSTORE");
  console.log("==========================================");
  console.log("1 - Cadastrar Produto");
  console.log("2 - Listar Produtos");
  console.log("3 - Buscar Produto");
  console.log("4 - Atualizar Produto");
  console.log("5 - Deletar Produto");
  console.log("6 - Sair");
  console.log("==========================================");
}

function cadastrarProduto(): void {
  console.log("\n--- CADASTRAR PRODUTO ---");

  const nome: string = readline.question("Nome do livro: ");
  const preco: number = parseFloat(readline.question("Preço: R$ "));
  const quantidade: number = parseInt(
    readline.question("Quantidade em estoque: ")
  );
  const categoria: string = readline.question("Categoria: ");
  const autor: string = readline.question("Autor: ");

  if (nome && !isNaN(preco) && !isNaN(quantidade) && categoria && autor) {
    const produto: Produto = {
      id: proximoId,
      nome: nome,
      preco: preco,
      quantidade: quantidade,
      categoria: categoria,
      autor: autor,
    };

    produtos.push(produto);
    console.log(`Produto cadastrado! ID: ${proximoId}`);
    proximoId++;
  } else {
    console.log("Erro: Preencha todos os campos corretamente!");
  }
}

function listarProdutos(): void {
  console.log("\n--- LISTA DE PRODUTOS ---");

  if (produtos.length === 0) {
    console.log("Nenhum produto cadastrado.");
  } else {
    produtos.forEach((produto: Produto) => {
      console.log(
        `ID: ${produto.id} | ${produto.nome} | R$ ${produto.preco.toFixed(
          2
        )} | Estoque: ${produto.quantidade}`
      );
    });
  }
}

function buscarProduto(): void {
  console.log("\n--- BUSCAR PRODUTO ---");
  const idInput: string = readline.question("ID do produto: ");
  const id: number = parseInt(idInput);

  if (!isNaN(id)) {
    const encontrado: Produto | undefined = produtos.find(
      (produto: Produto) => produto.id === id
    );

    if (encontrado) {
      console.log("Produto encontrado:");
      console.log(`ID: ${encontrado.id}`);
      console.log(`Nome: ${encontrado.nome}`);
      console.log(`Preço: R$ ${encontrado.preco.toFixed(2)}`);
      console.log(`Estoque: ${encontrado.quantidade}`);
      console.log(`Categoria: ${encontrado.categoria}`);
      console.log(`Autor: ${encontrado.autor}`);
    } else {
      console.log("Produto não encontrado!");
    }
  } else {
    console.log("ID inválido!");
  }
}

function atualizarProduto(): void {
  console.log("\n--- ATUALIZAR PRODUTO ---");
  const idInput: string = readline.question("ID do produto: ");
  const id: number = parseInt(idInput);

  if (!isNaN(id)) {
    const index: number = produtos.findIndex(
      (produto: Produto) => produto.id === id
    );

    if (index !== -1) {
      console.log(`Produto atual: ${produtos[index].nome}`);

      const nome: string =
        readline.question("Novo nome: ") || produtos[index].nome;
      const precoStr: string = readline.question("Novo preço: ");
      const preco: number = precoStr
        ? parseFloat(precoStr)
        : produtos[index].preco;
      const quantidadeStr: string = readline.question("Nova quantidade: ");
      const quantidade: number = quantidadeStr
        ? parseInt(quantidadeStr)
        : produtos[index].quantidade;
      const categoria: string =
        readline.question("Nova categoria: ") || produtos[index].categoria;
      const autor: string =
        readline.question("Novo autor: ") || produtos[index].autor;

      produtos[index] = {
        ...produtos[index],
        nome,
        preco,
        quantidade,
        categoria,
        autor,
      };

      console.log("Produto atualizado!");
    } else {
      console.log("Produto não encontrado!");
    }
  } else {
    console.log("ID inválido!");
  }
}

function deletarProduto(): void {
  console.log("\n--- DELETAR PRODUTO ---");
  const idInput: string = readline.question("ID do produto: ");
  const id: number = parseInt(idInput);

  if (!isNaN(id)) {
    const index: number = produtos.findIndex(
      (produto: Produto) => produto.id === id
    );

    if (index !== -1) {
      const confirmacao: string = readline.question(
        "Confirmar exclusão? (s/n): "
      );
      if (confirmacao.toLowerCase() === "s") {
        produtos.splice(index, 1);
        console.log("Produto deletado!");
      } else {
        console.log("Operação cancelada.");
      }
    } else {
      console.log("Produto não encontrado!");
    }
  } else {
    console.log("ID inválido!");
  }
}

function main(): void {
  console.log("BEM-VINDO AO BOOKSTORE");

  while (executando) {
    exibirMenu();
    const opcaoInput: string = readline.question("Opção: ");
    const opcao: number = parseInt(opcaoInput);

    switch (opcao) {
      case 1:
        cadastrarProduto();
        break;
      case 2:
        listarProdutos();
        break;
      case 3:
        buscarProduto();
        break;
      case 4:
        atualizarProduto();
        break;
      case 5:
        deletarProduto();
        break;
      case 6:
        executando = false;
        console.log("Saindo do sistema...");
        break;
      default:
        console.log("Opção inválida!");
    }

    if (opcao !== 6) {
      readline.question("Pressione Enter para continuar...");
    }
  }
}

main();
