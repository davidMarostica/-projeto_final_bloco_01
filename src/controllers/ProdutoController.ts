import { Livro } from "../models/Livro";
import { ProdutoRepository } from "../repositories/ProdutoRepository";

export class ProdutoController {
  private repository: ProdutoRepository<Livro>;
  private categorias: Set<string>;

  constructor() {
    this.repository = new ProdutoRepository<Livro>();
    this.categorias = new Set<string>();
    this.inicializarDados();
  }

  private inicializarDados(): void {
    const livrosIniciais = [
      new Livro(
        0,
        "Dom Casmurro",
        29.9,
        10,
        "Romance",
        "Machado de Assis",
        "Companhia das Letras",
        256,
        "978-8535930000"
      ),
      new Livro(
        0,
        "1984",
        120.5,
        5,
        "Ficção Científica",
        "George Orwell",
        "Editora B",
        328,
        "978-8535930001"
      ),
      new Livro(
        0,
        "O Pequeno Príncipe",
        35.0,
        15,
        "Infantil",
        "Antoine de Saint-Exupéry",
        "Editora C",
        96,
        "978-8535930002"
      ),
    ];

    livrosIniciais.forEach((livro) => {
      this.cadastrar(livro);
    });
  }

  public cadastrar(livro: Livro): Livro {
    const livroCriado = this.repository.criar(livro);
    this.categorias.add(livro.getCategoria());
    return livroCriado;
  }

  public listarTodos(): Map<number, Livro> {
    const livrosArray = this.repository.listarTodos();
    const livrosMap = new Map<number, Livro>();

    livrosArray.forEach((livro) => {
      livrosMap.set(livro.getId(), livro);
    });

    return livrosMap;
  }

  public buscarPorId(id: number): Livro | null {
    return this.repository.buscarPorId(id);
  }

  public buscarPorNome(nome: string): Livro[] {
    const livros = this.repository.listarTodos();
    return livros.filter((livro) =>
      livro.getNome().toLowerCase().includes(nome.toLowerCase())
    );
  }

  public buscarPorCategoria(categoria: string): Livro[] {
    const livros = this.repository.listarTodos();
    return livros.filter((livro) =>
      livro.getCategoria().toLowerCase().includes(categoria.toLowerCase())
    );
  }

  public buscarPorAutor(autor: string): Livro[] {
    const livros = this.repository.listarTodos();
    return livros.filter((livro) =>
      livro.getAutor().toLowerCase().includes(autor.toLowerCase())
    );
  }

  public atualizar(id: number, livroAtualizado: Livro): boolean {
    const sucesso = this.repository.atualizar(id, livroAtualizado);
    if (sucesso) {
      this.categorias.add(livroAtualizado.getCategoria());
    }
    return sucesso;
  }

  public deletar(id: number): boolean {
    return this.repository.deletar(id);
  }

  public getCategorias(): string[] {
    return Array.from(this.categorias).sort();
  }

  public getEstatisticas(): Map<string, number> {
    const estatisticas = new Map<string, number>();
    const livros = this.repository.listarTodos();

    estatisticas.set("total_livros", livros.length);

    const totalEstoque = livros.reduce(
      (total, livro) => total + livro.getQuantidadeEstoque(),
      0
    );
    estatisticas.set("total_estoque", totalEstoque);

    const valorTotalEstoque = livros.reduce(
      (total, livro) => total + livro.getPreco() * livro.getQuantidadeEstoque(),
      0
    );
    estatisticas.set("valor_total_estoque", valorTotalEstoque);

    const livrosDisponiveis = livros.filter((livro) =>
      livro.verificarDisponibilidade()
    ).length;
    estatisticas.set("livros_disponiveis", livrosDisponiveis);

    return estatisticas;
  }

  public getLivrosOrdenadosPorPreco(ascendente: boolean = true): Livro[] {
    const livros = this.repository.listarTodos();
    return livros.sort((a, b) => {
      return ascendente
        ? a.getPreco() - b.getPreco()
        : b.getPreco() - a.getPreco();
    });
  }

  public getLivrosOrdenadosPorNome(ascendente: boolean = true): Livro[] {
    const livros = this.repository.listarTodos();
    return livros.sort((a, b) => {
      const nomeA = a.getNome().toLowerCase();
      const nomeB = b.getNome().toLowerCase();
      return ascendente
        ? nomeA.localeCompare(nomeB)
        : nomeB.localeCompare(nomeA);
    });
  }

  public getLivrosComDesconto(): Map<number, number> {
    const livros = this.repository.listarTodos();
    const descontos = new Map<number, number>();

    livros.forEach((livro) => {
      descontos.set(livro.getId(), livro.calcularDesconto());
    });

    return descontos;
  }

  public getLivrosPorCategoria(): Map<string, Livro[]> {
    const livrosPorCategoria = new Map<string, Livro[]>();
    const livros = this.repository.listarTodos();

    livros.forEach((livro) => {
      const categoria = livro.getCategoria();
      if (!livrosPorCategoria.has(categoria)) {
        livrosPorCategoria.set(categoria, []);
      }
      livrosPorCategoria.get(categoria)!.push(livro);
    });

    return livrosPorCategoria;
  }
}
