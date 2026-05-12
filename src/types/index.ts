export type RightCategory =
  | 'remuneration'
  | 'safety'
  | 'wellbeing'
  | 'equality';

export interface LaborRight {
  id: string;
  title: string;
  description: string;
  category: RightCategory;
  details: string;
}

export type ReportType =
  | 'Jornada Excessiva'
  | 'Ambiente Inseguro'
  | 'Assédio Moral/Sexual'
  | 'Salário Atrasado'
  | 'Outros';

export interface ReportForm {
  name: string;
  type: ReportType;
  description: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}