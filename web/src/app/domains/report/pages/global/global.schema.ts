import { GroupFieldConfig } from '@shared/models/field.model';

export const filterSchema: GroupFieldConfig = {
  key: 'filter',
  type: 'group',
  label: 'Filtrar',
  fields: [
    {
      key: 'type',
      type: 'select',
      label: 'Tipo en general',
      placeholder: 'Seleccione un tipo de desastre',
      options: [
        { value: 'NATURAL', label: 'Desastre natural' },
        { value: 'HUMAN', label: 'Desastre humano' },
      ],
    },
    {
      key: 'subtype',
      type: 'select',
      label: 'Tipo específico',
      placeholder: 'Seleccione un subtipo',
      options: [
        { value: 'EARTHQUAKE', label: 'Terremoto' },
        { value: 'FLOOD', label: 'Inundación' },
        { value: 'FOREST_FIRE', label: 'Incendio forestal' },
        { value: 'WAR', label: 'Guerra' },
        { value: 'GENOCIDE', label: 'Genocidio' },
        { value: 'HUMAN_RIGHTS_VIOLATION', label: 'Violación de derechos humanos' },
        { value: 'FAMINE', label: 'Desnutrición' },
      ],
    },
    { key: 'startDate', type: 'date', label: 'Fecha de inicio' },
    { key: 'endDate', type: 'date', label: 'Fecha de finalización' },
    { key: 'radius', type: 'number', label: 'Radio', min: 0, unit: 'metros' },
  ],
};
