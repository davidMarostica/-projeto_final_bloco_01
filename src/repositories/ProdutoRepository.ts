import { Produto } from "../models/Produto";
import { RepositoryInterface } from "./RepositoryInterface";

export class ProdutoRepository<T extends Produto>
  implements RepositoryInterface<T>
{
  private produtos: T[] = [];
  private proximoId: number = 1;

  public criar(produto: T): T {
    const novoProduto = Object.create(produto);
    Object.assign(novoProduto, produto);
    (novoProduto as any).id = this.proximoId++;
    this.produtos.push(novoProduto);
    return novoProduto;
  }

  public listarTodos(): T[] {
    return [...this.produtos];
  }

  public buscarPorId(id: number): T | null {
    return this.produtos.find((produto) => produto.getId() === id) || null;
  }

  public atualizar(id: number, produtoAtualizado: T): boolean {
    const index = this.produtos.findIndex((produto) => produto.getId() === id);
    if (index !== -1) {
      this.produtos[index] = produtoAtualizado;
      return true;
    }
    return false;
  }

  public deletar(id: number): boolean {
    const index = this.produtos.findIndex((produto) => produto.getId() === id);
    if (index !== -1) {
      this.produtos.splice(index, 1);
      return true;
    }
    return false;
  }
}
