import { GroupFieldConfig } from '@shared/models/field.model';

// export interface Event {
//   _id: string;
//   disaster: string;
//   date: Date;
//   title: string;
//   description: string;
//   geometry?: {
//     type: 'Point' | 'Polygon';
//     coordinates: [number, number] | [[number, number][]];
//   };
//   type: Type;
//   severity: Severity;
//   affectedPeople?: {
//     dead?: number;
//     injured?: number;
//     displaced?: number;
//   };
//   images?: string[];
//   sources?: string[];
//   createdAt: Date;
//   createdBy: string;
// }

export const addSchema: GroupFieldConfig = {
  key: 'add',
  type: 'group',
  label: '',
  fields: [
    { key: 'date', type: 'date', label: 'Fecha en la que ocurrió', required: true },
    { key: 'title', type: 'text', label: 'Título', required: true },
    { key: 'description', type: 'textarea', label: 'Descripción', required: true },
    {
      key: 'type',
      type: 'select',
      label: 'Tipo de evento',
      required: true,
      options: [
        { value: 'UPDATE', label: 'Actualización' },
        { value: 'INCIDENT', label: 'Incidente' },
        { value: 'RESPONSE', label: 'Respuesta' },
        { value: 'INVESTIGATION', label: 'Investigación' },
        { value: 'AID_RECEIVED', label: 'Ayuda recibida' },
      ],
    },
    {
      key: 'severity',
      type: 'select',
      label: 'Gravedad',
      required: true,
      options: [
        { value: 'LOW', label: 'Baja' },
        { value: 'MEDIUM', label: 'Media' },
        { value: 'HIGH', label: 'Alta' },
        { value: 'CRITICAL', label: 'Crítica' },
      ],
    },
    {
      key: 'affectedPeople',
      type: 'group',
      label: 'Personas afectadas',
      fields: [
        { key: 'dead', type: 'number', label: 'Muertos' },
        { key: 'injured', type: 'number', label: 'Lesionados' },
        { key: 'displaced', type: 'number', label: 'Desplazados' },
      ],
    },
    {
      key: 'sources',
      type: 'array',
      label: 'Fuentes (enlaces)',
      itemConfig: { key: 'source', type: 'text', label: 'Fuente', required: true },
    },
    {
      key: 'geometry',
      type: 'geometry',
      label: 'Coordenadas',
    }
  ],
};
