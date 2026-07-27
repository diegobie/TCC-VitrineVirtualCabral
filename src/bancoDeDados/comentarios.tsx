// bancoDeDados/comentarios.tsx

import { supabase } from './supabaseClient';

export interface comentario {
  id: string;         
  comercioId: string; 
  autor: string;       
  fotoAutor?: string;  
  rating: number;      
  data: string;        
  texto: string;       
}
function mapComentario(row: any): comentario {
  return {
    id: row.id,
    comercioId: row.comercio_id,
    autor: row.autor,
    fotoAutor: row.foto_autor,
    rating: row.rating,
    data: row.data,
    texto: row.texto,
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
    .from('comentarios')
    .select('*')
    .eq('comercio_id', comercioId)
    .order('data', { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapComentario);
}
