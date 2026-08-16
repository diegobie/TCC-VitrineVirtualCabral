// bancoDeDados/anuncios.tsx

import { supabase } from './supabaseClient';

export interface avaliacao {
  id: Number;         
  comercio_id: Number;  
  rating: Number;     
  texto: String;   
  dataCriacao: Date; 
  cliente_id: Number;    
}

// Avaliação já com o nome do comércio junto (usado na tela "Meus comentários")
export interface avaliacaoComComercio extends avaliacao {
  comercio_nome: string;
}

function mapAvaliacao(row: any): avaliacao {
  return {
    id: row.id,
    comercio_id: row.comercio_id,
    rating: row.rating,
    texto: row.texto,
    dataCriacao: new Date(row.created_at),
    cliente_id: row.cliente_id,
  };
}

// Mapeia o resultado do select com join em comercios(nome)
function mapAvaliacaoComComercio(row: any): avaliacaoComComercio {
  // dependendo da versão do supabase-js, o relacionamento pode vir
  // como objeto único ou como array com um item
  const comercio = Array.isArray(row.comercios) ? row.comercios[0] : row.comercios;

  return {
    ...mapAvaliacao(row),
    comercio_nome: comercio?.name ?? 'Comércio',
  };
}

export async function getAvaliacoes(): Promise<avaliacao[]> {
  const { data, error } = await supabase.from('avaliacoes').select('*');
  if (error) throw error;
  return (data ?? []).map(mapAvaliacao);
}

export async function getAvaliacoesPorCliente(cliente_id: Number): Promise<avaliacao[]> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select('*')
    .eq('cliente_id', cliente_id)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapAvaliacao);
}

// Usado na tela "Meus comentários": traz a avaliação já com o nome do comércio
export async function getAvaliacoesComComercioPorCliente(
  cliente_id: Number
): Promise<avaliacaoComComercio[]> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select(`
      id,
      comercio_id,
      rating,
      texto,
      created_at,
      cliente_id,
      comercios ( name )
    `)
    .eq('cliente_id', cliente_id)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapAvaliacaoComComercio);
}

