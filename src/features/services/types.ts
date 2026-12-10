import type { IsoIllustrationName } from '@shared/illustrations/iso';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: IsoIllustrationName;
  soon?: boolean;
}
