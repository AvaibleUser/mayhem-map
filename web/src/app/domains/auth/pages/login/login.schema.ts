import { GroupFieldConfig } from '@shared/models/field.model';

export const loginSchema: GroupFieldConfig = {
  key: 'login',
  type: 'group',
  label: '',
  fields: [
    { key: 'email', type: 'text', label: 'Correo', textType: 'email', required: true },
    { key: 'password', type: 'text', label: 'Contraseña', textType: 'password', required: true },
  ],
};
