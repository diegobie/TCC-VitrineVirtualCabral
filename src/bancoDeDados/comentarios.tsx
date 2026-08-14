// bancoDeDados/comentarios.tsx

import { supabase } from './supabaseClient';

export interface comentario {
  id: number;         
  comercioId: number;          
  rating: number;      
  data: string;        
  texto: string; 
  clienteId: number;      
}
function mapComentario(row: any): comentario {
  return {
    id: row.id,
    comercioId: row.comercio_id,
    rating: row.rating,
    data: row.data,
    texto: row.texto,
    clienteId: row.cliente_id,
  };
}

// Busca todos os comentários (substitui o antigo array COMENTARIOS)
export async function getComentarios(): Promise<comentario[]> {
  const { data, error } = await supabase.from('comentarios').select('*');
  if (error) throw error;
  return (data ?? []).map(mapComentario);
}

// Busca os comentários de um comércio específico, mais recentes primeiro
export async function getComentariosPorComercio(comercioId: string): Promise<comentario[]> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select('*')
    .eq('comercio_id', comercioId)
    .order('data', { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapComentario);
}
export async function salvarComentario({
  comercioId,
  rating,
  texto,
  clienteId,
}: {
  comercioId: string;
  rating: number;
  texto: string;
  clienteId?: number;
}): Promise<comentario> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .insert({
      comercio_id: Number(comercioId),
      rating: rating,
      texto: texto,
      cliente_id: clienteId,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as comentario;
}
