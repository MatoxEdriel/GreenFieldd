export type ServiceIconName = 'interior' | 'exterior' | 'asesoria';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconName;
}
