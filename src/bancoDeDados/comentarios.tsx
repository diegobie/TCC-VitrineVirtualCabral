import { supabase } from './supabaseClient';

export interface comentario {
  id: number;
  comercioId: number;
  rating: number;
  texto: string;
  createdAt: string;
  clienteId: number | null;
}

function mapComentario(row: any): comentario {
  return {
    id: row.id,
    comercioId: row.comercio_id,
    rating: row.rating,
    texto: row.texto,
    createdAt: row.created_at,
    clienteId: row.cliente_id,
  };
}

export async function getComentarios(): Promise<comentario[]> {
  const { data, error } = await supabase.from('avaliacoes').select('*');
  if (error) throw error;
  return (data ?? []).map(mapComentario);
}

export async function getComentariosPorComercio(comercioId: string): Promise<comentario[]> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select('*')
    .eq('comercio_id', comercioId)
    .order('created_at', { ascending: false });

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
  clienteId?: number | null;
}): Promise<comentario> {
  const comercioIdNumero = Number(comercioId);
  if (Number.isNaN(comercioIdNumero)) {
    throw new Error('ID do comércio inválido.');
  }

  const { data, error } = await supabase
    .from('avaliacoes')
    .insert({
      comercio_id: comercioIdNumero,
      rating: rating,
      texto: texto,
      cliente_id: clienteId ?? null,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as comentario;
}