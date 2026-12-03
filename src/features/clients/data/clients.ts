import type { Client } from '../types';
import elRosado from '@assets/images/clients/el-rosado.png';
import elRosadoColor from '@assets/images/clients/el-rosado-color.png';
import puertoAzul from '@assets/images/clients/puerto-azul.png';
import puertoAzulColor from '@assets/images/clients/puerto-azul-color.png';
import ulvr from '@assets/images/clients/ulvr.png';
import ulvrColor from '@assets/images/clients/ulvr-color.png';
import eddysBbq from '@assets/images/clients/eddys-bbq.png';
import eddysBbqColor from '@assets/images/clients/eddys-bbq-color.png';
import extasis from '@assets/images/clients/extasis.png';
import extasisColor from '@assets/images/clients/extasis-color.png';

export const clients: Client[] = [
  { name: 'Corporación El Rosado', logo: elRosado, logoColor: elRosadoColor },
  { name: 'Puerto Azul', logo: puertoAzul, logoColor: puertoAzulColor },
  { name: 'Universidad Laica Vicente Rocafuerte', logo: ulvr, logoColor: ulvrColor },
  { name: "Eddy's BBQ", logo: eddysBbq, logoColor: eddysBbqColor },
  { name: 'Extasis Motel', logo: extasis, logoColor: extasisColor },
];
