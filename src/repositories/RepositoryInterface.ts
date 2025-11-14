import { Produto } from "../models/Produto";

export interface RepositoryInterface<T extends Produto> {
  criar(produto: T): T;
  listarTodos(): T[];
  buscarPorId(id: number): T | null;
  atualizar(id: number, produtoAtualizado: T): boolean;
  deletar(id: number): boolean;
}
