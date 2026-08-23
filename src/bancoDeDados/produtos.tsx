import { supabase } from './supabaseClient';

export interface produto {
  id: number;
  categoria: string;
  preco: number;
  estoque: number;
  descricao: string;
  comercioId: number;
  imagem: string;
}

function mapProduto(row: any): produto {
  return {
    id: row.ID,
    categoria: row.Categoria,
    preco: row.Preço,
    estoque: row.Estoque,
    descricao: row.Descrição,
    comercioId: row.Estabelecimento_FK,
    imagem: row.Imagem,
  };
}

// Busca todos os produtos
export async function getProdutos(): Promise<produto[]> {
  const { data, error } = await supabase.from('produtos').select('*');
  if (error) throw error;
  return (data ?? []).map(mapProduto);
}

// Busca só os produtos de um comércio específico
export async function getProdutosPorComercio(comercioId: number | string): Promise<produto[]> {
  const { data, error } = await supabase
    .from('produtos')
    .select('*')
    .eq('Estabelecimento_FK', comercioId);

  if (error) throw error;
  return (data ?? []).map(mapProduto);
}

// Busca um produto específico pelo id
export async function getProdutoPorId(id: number | string): Promise<produto | null> {
  const { data, error } = await supabase
    .from('produtos')
    .select('*')
    .eq('ID', id)
    .maybeSingle();

  if (error) throw error;
  return data ? mapProduto(data) : null;
}