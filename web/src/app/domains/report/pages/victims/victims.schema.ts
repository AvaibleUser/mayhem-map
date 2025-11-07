import { GroupFieldConfig } from '@shared/models/field.model';

export const victimsSchema: GroupFieldConfig = {
  key: 'victims',
  type: 'group',
  label: '',
  fields: [
    { key: 'dead', type: 'number', label: 'Fallidos', required: true },
    { key: 'injured', type: 'number', label: 'Heridos', required: true },
    { key: 'displaced', type: 'number', label: 'Desplazados', required: true },
    { key: 'missing', type: 'number', label: 'Desaparecidos', required: true },
    { key: 'description', type: 'textarea', label: 'Descripción' },
  ],
};
