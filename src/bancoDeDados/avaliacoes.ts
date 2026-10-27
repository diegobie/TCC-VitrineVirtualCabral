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
  nomeCliente: string | null;
}

export interface comentarioComComercio extends comentario {
  comercioNome: string;
}

function mapComentario(row: any): comentario {
  const usuario = Array.isArray(row.usuarios)
    ? row.usuarios[0]
    : row.usuarios;
  return {
    id: row.id,
    comercioId: row.comercio_id,
    rating: row.rating,
    texto: row.texto,
    gasto: row.gasto,
    createdAt: row.created_at,
    clienteId: row.user_id,
    identificar: row.identificar,
    nomeCliente: usuario?.nome ?? null,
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
    .select('*, usuarios(nome)')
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
    .eq('user_id', clienteId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []).map(mapComentario);
}

// Mesma coisa, já trazendo o nome do comércio junto
export async function getComentariosComComercioPorCliente(
  clienteId: string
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
      user_id,
      comercios ( name )
    `)
    .eq('user_id', clienteId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data ?? []).map(mapComentarioComComercio);
}

// Salva uma nova avaliação

type DadosComentario = {
  comercioId: string;
  usuarioId: string;
  rating: number;
  texto: string;
  gasto?: number;
  identificar: boolean;
};

export async function salvarComentario({
  comercioId,
  usuarioId,
  rating,
  texto,
  gasto,
  identificar,
}: DadosComentario) {
  const { error } = await supabase
    .from('avaliacoes')
    .insert({
      comercio_id: comercioId,
      user_id: usuarioId,
      rating: rating,
      texto: texto,
      gasto: gasto ?? null,
      identificar: identificar,
    });

  if (error) {
    throw error;
  }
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