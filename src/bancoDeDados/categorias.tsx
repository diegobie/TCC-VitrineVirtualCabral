import { supabase } from './supabaseClient';

export interface categoria {
  id: string;
  nome: string;
  categoriaPaiId: string;
  descricao: string;
}

function mapCategoria(row: any): categoria {
  return {
    id: row.id,
    nome: row.nome,
    categoriaPaiId: row.categoriaPaiId,
    descricao: row.descricao,
  };
}
export async function getCategoria(
  categoryId: string
): Promise<string> {
  const { data, error } = await supabase
    .from('categorias')
    .select('nome')
    .eq('id', categoryId)
    .single();

  if (error) {
    console.error('Erro ao buscar categoria:', error);
    return '';
  }

  return data?.nome ?? '';
}