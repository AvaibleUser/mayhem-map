import { GroupFieldConfig } from '@shared/models/field.model';

export const demonstrateSchema: GroupFieldConfig = {
  key: 'demonstrate',
  type: 'group',
  label: 'Demonstrar',
  fields: [
    { key: 'caption', type: 'text', label: 'Descripción', required: true },
    {
      key: 'file',
      type: 'file',
      label: 'Imagen',
      accept: 'image/*',
      required: true,
    },
  ],
};
