export abstract class Produto {
  constructor(
    protected id: number,
    protected nome: string,
    protected preco: number,
    protected quantidadeEstoque: number,
    protected categoria: string
  ) {}

  public getId(): number {
    return this.id;
  }
  public getNome(): string {
    return this.nome;
  }
  public setNome(nome: string): void {
    this.nome = nome;
  }
  public getPreco(): number {
    return this.preco;
  }
  public setPreco(preco: number): void {
    this.preco = preco;
  }
  public getQuantidadeEstoque(): number {
    return this.quantidadeEstoque;
  }
  public setQuantidadeEstoque(quantidade: number): void {
    this.quantidadeEstoque = quantidade;
  }
  public getCategoria(): string {
    return this.categoria;
  }
  public setCategoria(categoria: string): void {
    this.categoria = categoria;
  }

  public abstract calcularDesconto(): number;

  public exibirDetalhes(): string {
    return `ID: ${this.id} | ${this.nome} | R$ ${this.preco.toFixed(
      2
    )} | Estoque: ${this.quantidadeEstoque} | ${this.categoria}`;
  }
}
