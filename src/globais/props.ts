

export type NavTab = "perfil" | "home" | "anuncios";

export type UserType = "cliente" | "comerciante";

export interface Props {
  restaurant?: RestaurantDetail;
  activeTab?: NavTab;
  onProfilePress?: () => void;
  onFilterPress?: () => void;
  onHelpPress?: () => void;
  onCommentsPress?: () => void;
  onTabChange?: (tab: NavTab) => void;
  onSearch?:(text:string)=>void;
  tipoUser?: UserType;
}
/**
 * types.ts
 *
 * Tipos, dados padrão e funções utilitárias usados pela TelaDetalhes.
 */

export interface RestaurantDetail {
  name: string;
  address: string;
  category?: string;
  subcategory?: string;
  /** Nota de 0 a maxRating (padrão 5) */
  rating: number;
  maxRating?: number;
  imageUrl: string;
  imageAlt?: string;
  /** Gasto médio por pessoa, em reais */
  averageSpend: number;
  commentPreviewImageUrl?: string;
  /** Quantidade de fotos extras nos comentários (mostrado como "N+") */
  extraPhotosCount?: number;
}



export const DEFAULT_RESTAURANT: RestaurantDetail = {
  name: "comida Boa restaurante",
  address: "alameda dos sabias 25",
  rating: 4,
  maxRating: 5,
  imageUrl:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=60",
  imageAlt: "Ambiente do restaurante com mesas ao ar livre e luzes decorativas",
  averageSpend: 35,
  commentPreviewImageUrl:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=160&q=60",
  extraPhotosCount: 3,
};

export function formatCurrencyBRL(value: number): string {
  return `R$ ${value.toFixed(2).replace(".", ",")}`;
}
