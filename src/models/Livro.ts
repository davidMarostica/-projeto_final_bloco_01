import { Produto } from "./Produto";

export class Livro extends Produto {
  constructor(
    id: number,
    nome: string,
    preco: number,
    quantidadeEstoque: number,
    categoria: string,
    private autor: string,
    private editora: string,
    private numeroPaginas: number,
    private isbn: string
  ) {
    super(id, nome, preco, quantidadeEstoque, categoria);
  }

  public getAutor(): string {
    return this.autor;
  }
  public setAutor(autor: string): void {
    this.autor = autor;
  }
  public getEditora(): string {
    return this.editora;
  }
  public setEditora(editora: string): void {
    this.editora = editora;
  }
  public getNumeroPaginas(): number {
    return this.numeroPaginas;
  }
  public setNumeroPaginas(numeroPaginas: number): void {
    this.numeroPaginas = numeroPaginas;
  }
  public getIsbn(): string {
    return this.isbn;
  }

  public calcularDesconto(): number {
    const preco = this.getPreco();
    if (preco > 100) return preco * 0.15;
    if (preco > 50) return preco * 0.1;
    return preco * 0.05;
  }

  public exibirDetalhes(): string {
    return `${super.exibirDetalhes()} | Autor: ${this.autor} | Editora: ${
      this.editora
    } | Páginas: ${this.numeroPaginas}`;
  }

  public verificarDisponibilidade(): boolean {
    return this.getQuantidadeEstoque() > 0;
  }
}
