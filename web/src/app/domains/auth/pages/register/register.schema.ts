import { GroupFieldConfig } from '@shared/models/field.model';

export const registerSchema: GroupFieldConfig = {
  key: 'register',
  type: 'group',
  label: '',
  fields: [
    { key: 'email', type: 'text', label: 'Correo', textType: 'email', required: true },
    { key: 'name', type: 'text', label: 'Nombre', required: true },
    { key: 'password', type: 'text', label: 'Contraseña', textType: 'password', required: true },
    {
      key: 'confirmPassword',
      type: 'text',
      label: 'Confirmar Contraseña',
      textType: 'password',
      required: true,
    },
    {
      key: 'profile',
      type: 'group',
      label: 'Perfil',
      fields: [
        { key: 'profession', type: 'text', label: 'Profesión' },
        { key: 'bloodType', type: 'text', label: 'Tipo de Sangre' },
        {
          key: 'residence',
          type: 'group',
          label: 'Residencia',
          fields: [
            { key: 'country', type: 'text', label: 'País' },
            { key: 'city', type: 'text', label: 'Ciudad' },
          ],
        },
        {
          key: 'languages',
          type: 'array',
          label: 'Idiomas',
          required: true,
          itemConfig: { key: 'language', type: 'text', label: 'Idioma' },
        },
        {
          key: 'skills',
          type: 'array',
          label: 'Habilidades',
          itemConfig: { key: 'skill', type: 'text', label: 'Habilidad' },
        },
      ],
    },
  ],
};
