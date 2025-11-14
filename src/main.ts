import * as readline from "readline-sync";
import { Livro } from "./models/Livro";
import { ProdutoRepository } from "./repositories/ProdutoRepository";

const repository = new ProdutoRepository<Livro>();
let executando: boolean = true;

function exibirMenu(): void {
  console.log("\n==========================================");
  console.log("          SISTEMA BOOKSTORE POO");
  console.log("==========================================");
  console.log("1 - Cadastrar Livro");
  console.log("2 - Listar Livros");
  console.log("3 - Buscar Livro por ID");
  console.log("4 - Atualizar Livro");
  console.log("5 - Deletar Livro");
  console.log("6 - Ver Descontos");
  console.log("7 - Sair");
  console.log("==========================================");
}

function cadastrarLivro(): void {
  console.log("\n--- CADASTRAR LIVRO ---");

  const nome: string = readline.question("Nome do livro: ");
  const preco: number = parseFloat(readline.question("Preco: R$ "));
  const quantidade: number = parseInt(
    readline.question("Quantidade em estoque: ")
  );
  const categoria: string = readline.question("Categoria: ");
  const autor: string = readline.question("Autor: ");
  const editora: string = readline.question("Editora: ");
  const paginas: number = parseInt(readline.question("Numero de paginas: "));
  const isbn: string = readline.question("ISBN: ");

  if (
    nome &&
    !isNaN(preco) &&
    !isNaN(quantidade) &&
    categoria &&
    autor &&
    editora &&
    !isNaN(paginas) &&
    isbn
  ) {
    const livro = new Livro(
      0,
      nome,
      preco,
      quantidade,
      categoria,
      autor,
      editora,
      paginas,
      isbn
    );
    const livroCriado = repository.criar(livro);
    console.log("Livro cadastrado com sucesso! ID: " + livroCriado.getId());
  } else {
    console.log("Erro: Preencha todos os campos corretamente!");
  }
}

function listarLivros(): void {
  console.log("\n--- LISTA DE LIVROS ---");

  const livros = repository.listarTodos();

  if (livros.length === 0) {
    console.log("Nenhum livro cadastrado.");
  } else {
    livros.forEach((livro) => {
      console.log(livro.exibirDetalhes());
      console.log(
        "   Disponivel: " + (livro.verificarDisponibilidade() ? "Sim" : "Nao")
      );
      console.log("---");
    });
  }
}

function buscarLivro(): void {
  console.log("\n--- BUSCAR LIVRO ---");
  const idInput: string = readline.question("ID do livro: ");
  const id: number = parseInt(idInput);

  if (!isNaN(id)) {
    const encontrado = repository.buscarPorId(id);

    if (encontrado) {
      console.log("Livro encontrado:");
      console.log(encontrado.exibirDetalhes());
      console.log("Autor: " + encontrado.getAutor());
      console.log("Editora: " + encontrado.getEditora());
      console.log("Paginas: " + encontrado.getNumeroPaginas());
      console.log("ISBN: " + encontrado.getIsbn());
      console.log(
        "Disponivel: " + (encontrado.verificarDisponibilidade() ? "Sim" : "Nao")
      );
    } else {
      console.log("Livro nao encontrado!");
    }
  } else {
    console.log("ID invalido!");
  }
}

function atualizarLivro(): void {
  console.log("\n--- ATUALIZAR LIVRO ---");
  const idInput: string = readline.question("ID do livro: ");
  const id: number = parseInt(idInput);

  if (!isNaN(id)) {
    const existente = repository.buscarPorId(id);

    if (existente) {
      console.log("Livro atual: " + existente.getNome());
      console.log("Deixe em branco para manter o valor atual:");

      const nome: string =
        readline.question("Nome [" + existente.getNome() + "]: ") ||
        existente.getNome();
      const precoStr: string = readline.question(
        "Preco [R$ " + existente.getPreco() + "]: "
      );
      const preco: number = precoStr
        ? parseFloat(precoStr)
        : existente.getPreco();
      const quantidadeStr: string = readline.question(
        "Estoque [" + existente.getQuantidadeEstoque() + "]: "
      );
      const quantidade: number = quantidadeStr
        ? parseInt(quantidadeStr)
        : existente.getQuantidadeEstoque();
      const categoria: string =
        readline.question("Categoria [" + existente.getCategoria() + "]: ") ||
        existente.getCategoria();
      const autor: string =
        readline.question("Autor [" + existente.getAutor() + "]: ") ||
        existente.getAutor();
      const editora: string =
        readline.question("Editora [" + existente.getEditora() + "]: ") ||
        existente.getEditora();
      const paginasStr: string = readline.question(
        "Paginas [" + existente.getNumeroPaginas() + "]: "
      );
      const paginas: number = paginasStr
        ? parseInt(paginasStr)
        : existente.getNumeroPaginas();
      const isbn: string =
        readline.question("ISBN [" + existente.getIsbn() + "]: ") ||
        existente.getIsbn();

      const livroAtualizado = new Livro(
        id,
        nome,
        preco,
        quantidade,
        categoria,
        autor,
        editora,
        paginas,
        isbn
      );
      const sucesso = repository.atualizar(id, livroAtualizado);

      console.log(
        sucesso ? "Livro atualizado com sucesso!" : "Erro ao atualizar livro!"
      );
    } else {
      console.log("Livro nao encontrado!");
    }
  } else {
    console.log("ID invalido!");
  }
}

function deletarLivro(): void {
  console.log("\n--- DELETAR LIVRO ---");
  const idInput: string = readline.question("ID do livro: ");
  const id: number = parseInt(idInput);

  if (!isNaN(id)) {
    const existente = repository.buscarPorId(id);

    if (existente) {
      console.log("Livro a ser deletado:");
      console.log(existente.exibirDetalhes());

      const confirmacao: string = readline.question(
        "Confirmar exclusao? (s/n): "
      );
      if (confirmacao.toLowerCase() === "s") {
        const sucesso = repository.deletar(id);
        console.log(
          sucesso ? "Livro deletado com sucesso!" : "Erro ao deletar livro!"
        );
      } else {
        console.log("Operacao cancelada.");
      }
    } else {
      console.log("Livro nao encontrado!");
    }
  } else {
    console.log("ID invalido!");
  }
}

function verDescontos(): void {
  console.log("\n--- DESCONTOS DISPONIVEIS ---");

  const livros = repository.listarTodos();

  if (livros.length === 0) {
    console.log("Nenhum livro cadastrado.");
  } else {
    livros.forEach((livro) => {
      const desconto = livro.calcularDesconto();
      const precoComDesconto = livro.getPreco() - desconto;
      console.log(livro.getNome() + ":");
      console.log("   Preco original: R$ " + livro.getPreco().toFixed(2));
      console.log("   Desconto: R$ " + desconto.toFixed(2));
      console.log("   Preco com desconto: R$ " + precoComDesconto.toFixed(2));
      console.log("---");
    });
  }
}

function main(): void {
  console.log("BEM-VINDO AO BOOKSTORE - SISTEMA POO");

  while (executando) {
    exibirMenu();
    const opcaoInput: string = readline.question("Opcao: ");
    const opcao: number = parseInt(opcaoInput);

    switch (opcao) {
      case 1:
        cadastrarLivro();
        break;
      case 2:
        listarLivros();
        break;
      case 3:
        buscarLivro();
        break;
      case 4:
        atualizarLivro();
        break;
      case 5:
        deletarLivro();
        break;
      case 6:
        verDescontos();
        break;
      case 7:
        executando = false;
        console.log("Saindo do sistema... Obrigado!");
        break;
      default:
        console.log("Opcao invalida!");
    }

    if (opcao !== 7) {
      readline.question("Pressione Enter para continuar...");
    }
  }
}

main();
