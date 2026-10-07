// bancoDeDados/avaliacoes.tsx

import { supabase } from './supabaseClient';

export interface comentario {
  id: number;
  comercioId: number;
  rating: number;
  texto: string;
  gasto: number | null;
  createdAt: string;
  clienteId: number | null;
  identificar: boolean;
}

export interface comentarioComComercio extends comentario {
  comercioNome: string;
}

function mapComentario(row: any): comentario {
  return {
    id: row.id,
    comercioId: row.comercio_id,
    rating: row.rating,
    texto: row.texto,
    gasto: row.gasto,
    createdAt: row.created_at,
    clienteId: row.cliente_id,
    identificar: row.identificar,
  };
}

function mapComentarioComComercio(row: any): comentarioComComercio {
  const comercio = Array.isArray(row.comercios) ? row.comercios[0] : row.comercios;
  return {
    ...mapComentario(row),
    comercioNome: comercio?.name ?? 'Comércio',
  };
}

// Busca todas as avaliações
export async function getComentarios(): Promise<comentario[]> {
  const { data, error } = await supabase.from('avaliacoes').select('*');
  if (error) throw error;
  return (data ?? []).map(mapComentario);
}

// Busca as avaliações de UM comércio específico (tela de detalhes)
export async function getComentariosPorComercio(comercioId: string): Promise<comentario[]> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select('*')
    .eq('comercio_id', comercioId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapComentario);
}

// Busca as avaliações feitas por UM cliente (tela "Meus comentários")
export async function getComentariosPorCliente(clienteId: number): Promise<comentario[]> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select('*')
    .eq('cliente_id', clienteId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapComentario);
}

// Mesma coisa, já trazendo o nome do comércio junto
export async function getComentariosComComercioPorCliente(
  clienteId: number
): Promise<comentarioComComercio[]> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select(`
      id,
      comercio_id,
      rating,
      texto,
      gasto,
      created_at,
      cliente_id,
      comercios ( name )
    `)
    .eq('cliente_id', clienteId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapComentarioComComercio);
}

// Salva uma nova avaliação
export async function salvarComentario({
  comercioId,
  rating,
  texto,
  gasto,
  clienteId,
}: {
  comercioId: string;
  rating: number;
  texto: string;
  gasto?: number;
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
      gasto: gasto ?? null,
      cliente_id: clienteId ?? null,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return mapComentario(data);
}

// Conta quantas avaliações UM comércio específico tem (tela de detalhes)
export async function getQuantidadeAvaliacoes(comercioId: number | string): Promise<number> {
  const { count, error } = await supabase
    .from('avaliacoes')
    .select('*', { count: 'exact', head: true })
    .eq('comercio_id', comercioId);

  if (error) throw error;
  return count ?? 0;
}

// Conta avaliações de TODOS os comércios de uma vez (tela inicial/lista)
export async function getQuantidadeAvaliacoesPorComercio(): Promise<Record<number, number>> {
  const { data, error } = await supabase
    .from('avaliacoes')
    .select('comercio_id');

  if (error) throw error;

  const contagem: Record<number, number> = {};
  (data ?? []).forEach((row: any) => {
    contagem[row.comercio_id] = (contagem[row.comercio_id] ?? 0) + 1;
  });

  return contagem;
}