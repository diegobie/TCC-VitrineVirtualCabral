// bancoDeDados/produtos.ts

import { supabase } from './supabaseClient';

export interface produto {
  id: number;
  categoria: string;
  preco: number;
  estoque: number;
  descricao: string;
  estabelecimentoId: number;
  imagem: string;
}

function mapProduto(row: any): produto {
  return {
    id: row['id'],
    categoria: row['Categoria'],
    preco: row['Preço'],
    estoque: row['Estoque'],
    descricao: row['Descrição'],
    estabelecimentoId: row['Estabelecimento_FK'],
    imagem: row['Imagem'],
  };
}

// Busca todos os produtos/serviços de um comércio específico
export async function getProdutosPorComercio(comercioId: number | string): Promise<produto[]> {
  const { data, error } = await supabase
    .from('produtos')
    .select('*')
    .eq('Estabelecimento_FK', comercioId);

  if (error) throw error;
  return (data ?? []).map(mapProduto);
}