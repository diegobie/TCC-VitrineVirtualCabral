// bancoDeDados/produtos.tsx

import { supabase } from './supabaseClient';

export interface produto {
  id: number;
  categoria: string;
  preco: number;
  //estoque: number;
  descricao: string;
  estabelecimentoId: number;
  imagem: string;
}
export async function getProdutos(): Promise<produto[]> {
  const { data, error } = await supabase.from('produtos').select('*');
  if (error) throw error;
  return (data ?? []).map(mapProduto);
}
function mapProduto(row: any): produto {
  return {
    id: row['ID'],                    // ← corrigido: era row['id']
    categoria: row['Categoria'],
    preco: row['Preço'],
    //estoque: row['Estoque'],
    descricao: row['Descrição'],
    estabelecimentoId: row['Estabelecimento_FK'],
    imagem: row['Imagem'],
  };
}

export async function getProdutosPorComercio(comercioId: number | string): Promise<produto[]> {
  const { data, error } = await supabase
    .from('produtos')
    .select('*')
    .eq('Estabelecimento_FK', comercioId);

  if (error) throw error;
  return (data ?? []).map(mapProduto);
}

export async function criarProduto(dados: {
  categoria: string;
  preco: number;
  //estoque: number;
  descricao: string;
  estabelecimentoId: number | string;
  imagem?: string;
}): Promise<produto> {
  const { data, error } = await supabase
    .from('produtos')
    .insert({
      Categoria: dados.categoria,
      'Preço': dados.preco,
      //Estoque: dados.estoque,
      'Descrição': dados.descricao,
      Estabelecimento_FK: dados.estabelecimentoId,
      Imagem: dados.imagem ?? '',
    })
    .select()
    .single();

  if (error) throw error;
  return mapProduto(data);
}

export async function atualizarProduto(
  id: number,
  dados: {
    categoria?: string;
    preco?: number;
    //estoque?: number;
    descricao?: string;
    imagem?: string;
  }
): Promise<void> {
  const update: any = {};
  if (dados.categoria !== undefined) update['Categoria'] = dados.categoria;
  if (dados.preco !== undefined) update['Preço'] = dados.preco;
  //if (dados.estoque !== undefined) update['Estoque'] = dados.estoque;
  if (dados.descricao !== undefined) update['Descrição'] = dados.descricao;
  if (dados.imagem !== undefined) update['Imagem'] = dados.imagem;

  const { error } = await supabase.from('produtos').update(update).eq('ID', id); // ← corrigido
  if (error) throw error;
}

export async function deletarProduto(id: number): Promise<void> {
  const { error } = await supabase.from('produtos').delete().eq('ID', id); // ← corrigido
  if (error) throw error;
}