// src/app/comerciante/novo-anuncio.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

import { Cores } from '../../globais/cores';
import { getComercios, uploadImagemComercio, comercio } from '../../bancoDeDados/lojas';
import { criarAnuncio } from '../../bancoDeDados/anuncios';
import DateTimePicker from '@react-native-community/datetimepicker';
import { styles } from '../../globais/styles';

/* ---------- helpers de data e número ---------- */

// Vai formatando enquanto digita: 25072026 -> 25/07/2026
function mascaraData(texto: string): string {
  const d = texto.replace(/\D/g, '').slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

// "25/07/2026" -> Date local; null se o formato ou a data não existirem
function dataBRparaDate(texto: string): Date | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texto);
  if (!m) return null;

  const dia = Number(m[1]);
  const mes = Number(m[2]);
  const ano = Number(m[3]);
  const data = new Date(ano, mes - 1, dia);

  const existe =
    data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia;
  return existe ? data : null;
}

function dateParaISO(d: Date): string {
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}

function hojeBR(): string {
  const h = new Date();
  const dd = String(h.getDate()).padStart(2, '0');
  const mm = String(h.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${h.getFullYear()}`;
}

function paraNumero(texto: string): number {
  return Number(texto.trim().replace(',', '.'));
}

function avisar(titulo: string, mensagem: string) {
  Alert.alert(titulo, mensagem);
}
function formatarDataBR(data: Date | null): string {
  if (!data) return 'Selecionar data';

  const dia = String(data.getDate()).padStart(2, '0');
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = data.getFullYear();

  return `${dia}/${mes}/${ano}`;
}

/* ---------- tela ---------- */

export default function NovoAnuncioScreen() {
  const [comercios, setComercios] = useState<comercio[]>([]);
  const [carregandoComercios, setCarregandoComercios] = useState(true);

  const [comercioId, setComercioId] = useState<string | null>(null);
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [precoPromo, setPrecoPromo] = useState('');
  const [precoAntigo, setPrecoAntigo] = useState('');
  const [dataInicio, setDataInicio] = useState(new Date());
  const [dataFim, setDataFim] = useState<Date | null>(null);

  const [calendarioInicioVisivel, setCalendarioInicioVisivel] = useState(false);
  const [calendarioFimVisivel, setCalendarioFimVisivel] = useState(false);
  const [imagemUrl, setImagemUrl] = useState('');

  const [enviandoImagem, setEnviandoImagem] = useState(false);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    let ativo = true;

    getComercios()
      .then((lista) => {
        if (ativo) setComercios(lista);
      })
      .catch((err) => {
        console.error('Erro ao carregar comércios:', err);
        avisar('Erro', 'Não foi possível carregar a lista de comércios.');
      })
      .finally(() => {
        if (ativo) setCarregandoComercios(false);
      });

    return () => {
      ativo = false;
    };
  }, []);

  const handleEscolherImagem = async () => {
    const permissao = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissao.granted) {
      avisar('Permissão necessária', 'Libere o acesso à galeria para escolher a foto do anúncio.');
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.7,
    });

    if (resultado.canceled) return;

    setEnviandoImagem(true);
    try {
      const url = await uploadImagemComercio(resultado.assets[0].uri);
      setImagemUrl(url);
    } catch (error) {
      console.error('Erro ao enviar imagem do anúncio:', error);
      avisar('Erro', 'Não foi possível enviar a foto. Tente de novo.');
    } finally {
      setEnviandoImagem(false);
    }
  };

  const handlePublicar = async () => {
    if (!comercioId) return avisar('Comércio obrigatório', 'Escolha o comércio que vai divulgar o anúncio.');
    if (!titulo.trim()) return avisar('Título obrigatório', 'Dê um título ao anúncio.');

    const promo = paraNumero(precoPromo);
    const antigo = paraNumero(precoAntigo);

    if (!precoPromo.trim() || Number.isNaN(promo) || promo <= 0) {
      return avisar('Preço promocional inválido', 'Informe um valor maior que zero. Ex: 32,00');
    }
    if (!precoAntigo.trim() || Number.isNaN(antigo) || antigo <= 0) {
      return avisar('Preço antigo inválido', 'Informe o preço de antes da promoção. Ex: 45,90');
    }
    if (antigo <= promo) {
      return avisar('Preços incorretos', 'O preço antigo precisa ser maior que o preço promocional.');
    }

    const inicio = dataInicio;
    const fim = dataFim;

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (inicio < hoje) {
      return avisar(
        'Data de início inválida',
        'Escolha hoje ou uma data futura.'
      );
    }

    if (!fim) {
      return avisar(
        'Data final obrigatória',
        'Escolha a data em que o anúncio termina.'
      );
    }

    if (fim < inicio) {
      return avisar(
        'Datas incorretas',
        'O anúncio não pode terminar antes de começar.'
      );
    }
    //const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    if (!inicio) return avisar('Data de início inválida', 'Use o formato DD/MM/AAAA.');
    if (!fim) return avisar('Data final inválida', 'Use o formato DD/MM/AAAA.');
    if (fim.getTime() < inicio.getTime()) {
      return avisar('Datas incorretas', 'O anúncio não pode terminar antes de começar.');
    }
    if (fim.getTime() < hoje.getTime()) {
      return avisar('Data final já passou', 'Escolha uma data de hoje em diante.');
    }

    if (!imagemUrl) return avisar('Foto obrigatória', 'Escolha uma foto para o anúncio.');

    setEnviando(true);
    try {
      await criarAnuncio({
        comercioId,
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        preco_promo: promo,
        preco_antigo: antigo,
        data_inicio: dateParaISO(inicio),
        data_fim: dateParaISO(fim),
        imagem: imagemUrl,
      });

      Alert.alert('Anúncio publicado', 'Ele já aparece na lista de anúncios.');
      router.back();
    } catch (error) {
      console.error('Erro ao publicar anúncio:', error);
      avisar('Erro', 'Não foi possível publicar o anúncio. Tente de novo.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <SafeAreaView style={estilos.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={estilos.header}>
          <Pressable onPress={() => router.back()} accessibilityLabel="Voltar">
            <Feather name="arrow-left" size={24} color={Cores.Principal} />
          </Pressable>
          <Text style={estilos.headerTitulo}>Novo anúncio</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView
          contentContainerStyle={estilos.conteudo}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={estilos.labelPrimeiro}>Comércio</Text>
          {carregandoComercios ? (
            <ActivityIndicator color={Cores.Principal} style={{ alignSelf: 'flex-start' }} />
          ) : (
            <View style={estilos.chips}>
              {comercios.map((c) => {
                const selecionado = comercioId === String(c.id);
                return (
                  <Pressable
                    key={c.id}
                    onPress={() => setComercioId(String(c.id))}
                    style={[estilos.chip, selecionado && estilos.chipAtivo]}
                  >
                    <Text style={[estilos.chipTexto, selecionado && estilos.chipTextoAtivo]}>
                      {c.name}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}

          <Text style={estilos.label}>Título</Text>
          <TextInput
            style={estilos.input}
            value={titulo}
            onChangeText={setTitulo}
            placeholder="Ex: Bolo de cenoura com vulcão de chocolate"
            placeholderTextColor="#999"
          />

          <Text style={estilos.label}>Descrição (opcional)</Text>
          <TextInput
            style={[estilos.input, estilos.inputMultilinha]}
            value={descricao}
            onChangeText={setDescricao}
            placeholder="Conte o que está incluso na oferta"
            placeholderTextColor="#999"
            multiline
          />

          <View style={estilos.linha}>
            <View style={estilos.coluna}>
              <Text style={estilos.label}>Preço promocional (R$)</Text>
              <TextInput
                style={estilos.input}
                value={precoPromo}
                onChangeText={setPrecoPromo}
                placeholder="32,00"
                placeholderTextColor="#999"
                keyboardType="decimal-pad"
              />
            </View>
            <View style={estilos.coluna}>
              <Text style={estilos.label}>Preço antigo (R$)</Text>
              <TextInput
                style={estilos.input}
                value={precoAntigo}
                onChangeText={setPrecoAntigo}
                placeholder="45,90"
                placeholderTextColor="#999"
                keyboardType="decimal-pad"
              />
            </View>
          </View>

          <View style={estilos.linha}>
            <View style={estilos.coluna}>
              <Text style={estilos.label}>Começa em</Text>

              <Pressable
                style={estilos.input}
                onPress={() => setCalendarioInicioVisivel(true)}
              >
                <View style={styles.dataBotao}>
                  <Feather name="calendar" size={18} color={Cores.Principal} />
                  <Text style={styles.dataTexto}>
                    {formatarDataBR(dataInicio)}
                  </Text>
                </View>
              </Pressable>

              {calendarioInicioVisivel && (
                <DateTimePicker
                  value={dataInicio}
                  mode="date"
                  display="default"
                  minimumDate={new Date(new Date().setHours(0, 0, 0, 0))}
                  onValueChange={(event, dataSelecionada) => {
                    setCalendarioInicioVisivel(false);

                    if (event.type === 'set' && dataSelecionada) {
                      setDataInicio(dataSelecionada);

                      if (dataFim && dataFim < dataSelecionada) {
                        setDataFim(dataSelecionada);
                      }
                    }
                  }}
                />
              )}
            </View>

            <View style={estilos.coluna}>
              <Text style={estilos.label}>Termina em</Text>

              <Pressable
                style={estilos.input}
                onPress={() => setCalendarioFimVisivel(true)}
              >
                <View style={styles.dataBotao}>
                  <Feather name="calendar" size={18} color={Cores.Principal} />
                  <Text style={styles.dataTexto}>
                    {formatarDataBR(dataFim)}
                  </Text>
                </View>
              </Pressable>

              {calendarioFimVisivel && (
                <DateTimePicker
                  value={dataFim ?? dataInicio}
                  mode="date"
                  display="default"
                  minimumDate={dataInicio}
                  onChange={(event, dataSelecionada) => {
                    setCalendarioFimVisivel(false);

                    if (event.type === 'set' && dataSelecionada) {
                      setDataFim(dataSelecionada);
                    }
                  }}
                />
              )}
            </View>
          </View>

          <Text style={estilos.label}>Foto</Text>
          {imagemUrl ? (
            <Image source={{ uri: imagemUrl }} style={estilos.previa} resizeMode="cover" />
          ) : null}

          <TouchableOpacity
            style={estilos.botaoFoto}
            onPress={handleEscolherImagem}
            disabled={enviandoImagem}
          >
            {enviandoImagem ? (
              <ActivityIndicator color={Cores.Principal} />
            ) : (
              <Text style={estilos.botaoFotoTexto}>
                {imagemUrl ? 'Trocar foto' : 'Escolher foto da galeria'}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[estilos.botaoPublicar, (enviando || enviandoImagem) && estilos.botaoDesabilitado]}
            onPress={handlePublicar}
            disabled={enviando || enviandoImagem}
          >
            {enviando ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={estilos.botaoPublicarTexto}>Publicar anúncio</Text>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  headerTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#241713',
  },
  conteudo: {
    padding: 20,
    paddingBottom: 40,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    marginTop: 16,
    marginBottom: 6,
  },
  labelPrimeiro: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#fff',
  },
  inputMultilinha: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  linha: {
    flexDirection: 'row',
    gap: 12,
  },
  coluna: {
    flex: 1,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Cores.Principal,
    backgroundColor: 'transparent',
  },
  chipAtivo: {
    backgroundColor: Cores.Principal,
  },
  chipTexto: {
    fontSize: 13,
    color: Cores.Principal,
  },
  chipTextoAtivo: {
    color: '#fff',
    fontWeight: '600',
  },
  previa: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: '#F0F0F0',
  },
  botaoFoto: {
    borderWidth: 1,
    borderColor: Cores.Principal,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  botaoFotoTexto: {
    color: Cores.Principal,
    fontWeight: '700',
  },
  botaoPublicar: {
    backgroundColor: Cores.Principal,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 28,
  },
  botaoDesabilitado: {
    opacity: 0.5,
  },
  botaoPublicarTexto: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
