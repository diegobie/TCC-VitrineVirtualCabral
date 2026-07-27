// bancoDeDados/anuncios.tsx

import { supabase } from './supabaseClient';

export interface anuncio {
  id: string;         
  dataInicio: string;  
  dataFim: string;     
  comercioId: string;  
  precoPromo: number;  
  precoAntigo: number; 
  titulo: string;      
  descricao: string;   
  imagem: string;       
}

function mapAnuncio(row: any): anuncio {
  return {
    id: row.id,
    comercioId: row.comercio_id,
    titulo: row.titulo,
    descricao: row.descricao,
    precoPromo: row.preco_promo,
    precoAntigo: row.preco_antigo,
    dataInicio: row.data_inicio,
    dataFim: row.data_fim,
    imagem: row.imagem,
  };
}

// Busca todos os anúncios (substitui o antigo array ANUNCIOS)
export async function getAnuncios(): Promise<anuncio[]> {
  const { data, error } = await supabase.from('anuncios').select('*');
  if (error) throw error;
  return (data ?? []).map(mapAnuncio);
}

// Busca os anúncios de um comércio específico
export async function getAnunciosPorComercio(comercioId: string): Promise<anuncio[]> {
  const { data, error } = await supabase
    .from('anuncios')
    .select('*')
    .eq('comercio_id', comercioId);

  if (error) throw error;
  return (data ?? []).map(mapAnuncio);
}
