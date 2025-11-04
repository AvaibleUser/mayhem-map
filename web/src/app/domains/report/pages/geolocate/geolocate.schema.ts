import { GroupFieldConfig } from '@shared/models/field.model';

export const geolocateSchema: GroupFieldConfig = {
  key: 'geolocate',
  type: 'group',
  label: '',
  fields: [
    { key: 'country', type: 'text', label: 'País', required: true },
    { key: 'region', type: 'text', label: 'Región' },
    { key: 'city', type: 'text', label: 'Ciudad' },
    {
      key: 'geometry',
      type: 'geometry',
      label: 'Coordenadas',
      required: true,
      geometryType: 'Polygon',
    },
  ],
};
