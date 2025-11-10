import { GroupFieldConfig } from '@shared/models/field.model';

export const addSchema: GroupFieldConfig = {
  key: 'add',
  type: 'group',
  label: '',
  fields: [
    {
      key: 'content',
      type: 'group',
      label: '',
      fields: [
        {
          key: 'text',
          type: 'textarea',
          label: 'Contenido (comentario, testimonio, información sensible)',
          required: true,
        },
        { key: 'geometry', type: 'geometry', label: 'Coordenadas' },
        {
          key: 'media',
          type: 'array',
          label: 'Archivos',
          itemConfig: {
            key: 'media',
            type: 'group',
            label: 'Archivo',
            fields: [
              { key: 'file', type: 'file', label: 'Archivo' },
              { key: 'caption', type: 'text', label: 'Descripción' },
            ],
          },
        },
      ],
    },
  ],
};
