import * as readline from "readline-sync";
import { Livro } from "./models/Livro";
import { ProdutoController } from "./controllers/ProdutoController";

const controller = new ProdutoController();
let executando: boolean = true;

function exibirMenu(): void {
  console.log("\n==========================================");
  console.log("     SISTEMA BOOKSTORE - CONTROLLER");
  console.log("==========================================");
  console.log("1 - Cadastrar Livro");
  console.log("2 - Listar Todos os Livros");
  console.log("3 - Buscar Livro por ID");
  console.log("4 - Buscar por Nome");
  console.log("5 - Buscar por Categoria");
  console.log("6 - Buscar por Autor");
  console.log("7 - Atualizar Livro");
  console.log("8 - Deletar Livro");
  console.log("9 - Estatisticas");
  console.log("10 - Ordenar Livros");
  console.log("11 - Categorias");
  console.log("12 - Sair");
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
    const livroCriado = controller.cadastrar(livro);
    console.log("Livro cadastrado com sucesso! ID: " + livroCriado.getId());
  } else {
    console.log("Erro: Preencha todos os campos corretamente!");
  }
}

function listarLivros(): void {
  console.log("\n--- LISTA DE LIVROS ---");

  const livrosMap = controller.listarTodos();

  if (livrosMap.size === 0) {
    console.log("Nenhum livro cadastrado.");
  } else {
    livrosMap.forEach((livro, id) => {
      console.log(livro.exibirDetalhes());
      console.log("---");
    });
  }
}

function buscarPorId(): void {
  console.log("\n--- BUSCAR POR ID ---");
  const id: number = parseInt(readline.question("ID do livro: "));

  if (!isNaN(id)) {
    const encontrado = controller.buscarPorId(id);

    if (encontrado) {
      console.log("Livro encontrado:");
      console.log(encontrado.exibirDetalhes());
    } else {
      console.log("Livro nao encontrado!");
    }
  } else {
    console.log("ID invalido!");
  }
}

function buscarPorNome(): void {
  console.log("\n--- BUSCAR POR NOME ---");
  const nome: string = readline.question("Nome do livro: ");

  const resultados = controller.buscarPorNome(nome);

  if (resultados.length === 0) {
    console.log("Nenhum livro encontrado!");
  } else {
    console.log("Livros encontrados (" + resultados.length + "):");
    resultados.forEach((livro) => {
      console.log(livro.exibirDetalhes());
      console.log("---");
    });
  }
}

function buscarPorCategoria(): void {
  console.log("\n--- BUSCAR POR CATEGORIA ---");
  const categoria: string = readline.question("Categoria: ");

  const resultados = controller.buscarPorCategoria(categoria);

  if (resultados.length === 0) {
    console.log("Nenhum livro encontrado!");
  } else {
    console.log("Livros encontrados (" + resultados.length + "):");
    resultados.forEach((livro) => {
      console.log(livro.exibirDetalhes());
      console.log("---");
    });
  }
}

function buscarPorAutor(): void {
  console.log("\n--- BUSCAR POR AUTOR ---");
  const autor: string = readline.question("Autor: ");

  const resultados = controller.buscarPorAutor(autor);

  if (resultados.length === 0) {
    console.log("Nenhum livro encontrado!");
  } else {
    console.log("Livros encontrados (" + resultados.length + "):");
    resultados.forEach((livro) => {
      console.log(livro.exibirDetalhes());
      console.log("---");
    });
  }
}

function atualizarLivro(): void {
  console.log("\n--- ATUALIZAR LIVRO ---");
  const id: number = parseInt(readline.question("ID do livro: "));

  if (!isNaN(id)) {
    const existente = controller.buscarPorId(id);

    if (existente) {
      console.log("Livro atual: " + existente.getNome());

      const nome: string =
        readline.question("Nome [" + existente.getNome() + "]: ") ||
        existente.getNome();
      const preco: number =
        parseFloat(
          readline.question("Preco [R$ " + existente.getPreco() + "]: ")
        ) || existente.getPreco();
      const quantidade: number =
        parseInt(
          readline.question(
            "Estoque [" + existente.getQuantidadeEstoque() + "]: "
          )
        ) || existente.getQuantidadeEstoque();
      const categoria: string =
        readline.question("Categoria [" + existente.getCategoria() + "]: ") ||
        existente.getCategoria();
      const autor: string =
        readline.question("Autor [" + existente.getAutor() + "]: ") ||
        existente.getAutor();
      const editora: string =
        readline.question("Editora [" + existente.getEditora() + "]: ") ||
        existente.getEditora();
      const paginas: number =
        parseInt(
          readline.question("Paginas [" + existente.getNumeroPaginas() + "]: ")
        ) || existente.getNumeroPaginas();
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
      const sucesso = controller.atualizar(id, livroAtualizado);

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
  const id: number = parseInt(readline.question("ID do livro: "));

  if (!isNaN(id)) {
    const existente = controller.buscarPorId(id);

    if (existente) {
      console.log("Livro a ser deletado:");
      console.log(existente.exibirDetalhes());

      const confirmacao: string = readline.question(
        "Confirmar exclusao? (s/n): "
      );
      if (confirmacao.toLowerCase() === "s") {
        const sucesso = controller.deletar(id);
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

function exibirEstatisticas(): void {
  console.log("\n--- ESTATISTICAS ---");

  const estatisticas = controller.getEstatisticas();
  const descontos = controller.getLivrosComDesconto();
  const livrosPorCategoria = controller.getLivrosPorCategoria();

  console.log("Estatisticas Gerais:");
  estatisticas.forEach((valor, chave) => {
    console.log(
      chave +
        ": " +
        (chave.includes("valor") ? "R$ " + valor.toFixed(2) : valor)
    );
  });

  console.log("\nDescontos Disponiveis:");
  descontos.forEach((desconto, id) => {
    const livro = controller.buscarPorId(id);
    if (livro) {
      console.log(livro.getNome() + ": R$ " + desconto.toFixed(2));
    }
  });

  console.log("\nLivros por Categoria:");
  livrosPorCategoria.forEach((livros, categoria) => {
    console.log(categoria + ": " + livros.length + " livros");
  });
}

function ordenarLivros(): void {
  console.log("\n--- ORDENAR LIVROS ---");
  console.log("1 - Por Preco (Crescente)");
  console.log("2 - Por Preco (Decrescente)");
  console.log("3 - Por Nome (A-Z)");
  console.log("4 - Por Nome (Z-A)");

  const opcao: number = parseInt(readline.question("Opcao: "));

  let livrosOrdenados: Livro[] = [];
  let titulo: string = "";

  switch (opcao) {
    case 1:
      livrosOrdenados = controller.getLivrosOrdenadosPorPreco(true);
      titulo = "Livros Ordenados por Preco (Crescente)";
      break;
    case 2:
      livrosOrdenados = controller.getLivrosOrdenadosPorPreco(false);
      titulo = "Livros Ordenados por Preco (Decrescente)";
      break;
    case 3:
      livrosOrdenados = controller.getLivrosOrdenadosPorNome(true);
      titulo = "Livros Ordenados por Nome (A-Z)";
      break;
    case 4:
      livrosOrdenados = controller.getLivrosOrdenadosPorNome(false);
      titulo = "Livros Ordenados por Nome (Z-A)";
      break;
    default:
      console.log("Opcao invalida!");
      return;
  }

  console.log("\n" + titulo + ":");
  if (livrosOrdenados.length === 0) {
    console.log("Nenhum livro cadastrado.");
  } else {
    livrosOrdenados.forEach((livro) => {
      console.log(livro.exibirDetalhes());
      console.log("---");
    });
  }
}

function exibirCategorias(): void {
  console.log("\n--- CATEGORIAS ---");

  const categorias = controller.getCategorias();

  if (categorias.length === 0) {
    console.log("Nenhuma categoria cadastrada.");
  } else {
    console.log("Categorias disponiveis (" + categorias.length + "):");
    categorias.forEach((categoria) => {
      console.log("- " + categoria);
    });
  }
}

function main(): void {
  console.log("BEM-VINDO AO BOOKSTORE - CONTROLLER");

  while (executando) {
    exibirMenu();
    const opcao: number = parseInt(readline.question("Opcao: "));

    switch (opcao) {
      case 1:
        cadastrarLivro();
        break;
      case 2:
        listarLivros();
        break;
      case 3:
        buscarPorId();
        break;
      case 4:
        buscarPorNome();
        break;
      case 5:
        buscarPorCategoria();
        break;
      case 6:
        buscarPorAutor();
        break;
      case 7:
        atualizarLivro();
        break;
      case 8:
        deletarLivro();
        break;
      case 9:
        exibirEstatisticas();
        break;
      case 10:
        ordenarLivros();
        break;
      case 11:
        exibirCategorias();
        break;
      case 12:
        executando = false;
        console.log("Saindo do sistema... Obrigado!");
        break;
      default:
        console.log("Opcao invalida!");
    }

    if (opcao !== 12) {
      readline.question("Pressione Enter para continuar...");
    }
  }
}

main();
