export interface Access {
  id: number;
  title: string;
  category: 'Academico' | 'Servicios';
  iconColor: string;
  iconName: string;
  isFavorite: boolean;
  route: string;
  externalUrl?: string;
}

export type AccessFilter = 'all' | 'Academico' | 'Servicios' | 'favorites';
export type AccessOrder = 'default' | 'favorites' | 'az';

