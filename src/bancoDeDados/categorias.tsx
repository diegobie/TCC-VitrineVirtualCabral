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
export async function getCategoria(): Promise<categoria[]> {
  const { data, error } = await supabase.from('produtos').select('*');
  if (error) throw error;
  return (data ?? []).map(mapCategoria);
}