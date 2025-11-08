import { FieldConfig, GroupFieldConfig } from '@shared/models/field.model';

const generalFields: FieldConfig[] = [
  { key: 'name', type: 'text', label: 'Nombre', required: true },
  { key: 'description', type: 'text', label: 'Descripción', required: true },
  { key: 'startDate', type: 'date', label: 'Fecha de inicio', required: true },
  { key: 'endDate', type: 'date', label: 'Fecha de finalización' },
];

const types: FieldConfig = {
  key: 'type',
  type: 'select',
  label: 'Tipo en general',
  placeholder: 'Seleccione un tipo de desastre',
  required: true,
  options: [
    { value: 'NATURAL', label: 'Desastre natural' },
    { value: 'HUMAN', label: 'Desastre humano' },
  ],
};

const naturalSubtypes: FieldConfig = {
  key: 'subtype',
  type: 'select',
  label: 'Tipo específico',
  placeholder: 'Seleccione un subtipo',
  required: true,
  dependsOn: { key: 'type', value: 'NATURAL' },
  options: [
    { value: 'EARTHQUAKE', label: 'Terremoto' },
    { value: 'FLOOD', label: 'Inundación' },
    { value: 'FOREST_FIRE', label: 'Incendio forestal' },
  ],
};

const humanSubtypes: FieldConfig = {
  key: 'subtype',
  type: 'select',
  label: 'Tipo específico',
  placeholder: 'Seleccione un subtipo',
  required: true,
  dependsOn: { key: 'type', value: 'HUMAN' },
  options: [
    { value: 'WAR', label: 'Guerra' },
    { value: 'GENOCIDE', label: 'Genocidio' },
    { value: 'HUMAN_RIGHTS_VIOLATION', label: 'Violación de derechos humanos' },
    { value: 'FAMINE', label: 'Desnutrición' },
  ],
};

const earthquakeSchema: GroupFieldConfig = {
  key: 'details',
  type: 'group',
  label: 'Detalles del Terremoto',
  dependsOn: { key: 'subtype', value: 'EARTHQUAKE' },
  fields: [
    {
      key: 'magnitude',
      type: 'number',
      label: 'Magnitud',
      unit: 'en escala de Richter',
      required: true,
      min: 0,
      max: 10,
      step: 0.1,
    },
    {
      key: 'perceivedIntensity',
      type: 'number',
      label: 'Intensidad percibida (Mercalli)',
      unit: '/XII',
      min: 0,
      max: 12,
      step: 1,
    },
    { key: 'depth', type: 'number', label: 'Profundidad', unit: 'kilómetros', min: 0 },
    {
      key: 'distanceToNearestTown',
      type: 'number',
      label: 'Distancia a la ciudad cercana',
      unit: 'kilómetros',
      min: 0,
    },
    { key: 'aftershockOf', type: 'select', label: 'Replica de', options: [] },
  ],
};

const damage: FieldConfig = {
  key: 'value',
  label: 'Daños',
  type: 'number',
  unit: 'quetzales',
  min: 0,
};

const floodSchema: GroupFieldConfig = {
  key: 'details',
  type: 'group',
  label: 'Detalles de la inundación',
  dependsOn: { key: 'subtype', value: 'FLOOD' },
  fields: [
    { key: 'waterLevel', type: 'number', label: 'Nivel del agua', unit: 'metros', min: 0 },
    { key: 'affectedArea', type: 'textarea', label: 'Área afectada', required: true },
    { key: 'estimatedDuration', type: 'number', label: 'Duración estimada', unit: 'días', min: 0 },
    {
      key: 'damages',
      type: 'group',
      label: 'Daños estimados',
      fields: [
        { ...damage, key: 'crops', label: 'Cultivos' },
        { ...damage, key: 'livestock', label: 'Ganado' },
        { ...damage, key: 'infrastructure', label: 'Infraestructura' },
        { ...damage, key: 'houses', label: 'Hogares' },
      ],
    },
  ],
};

const forestFireSchema: GroupFieldConfig = {
  key: 'details',
  type: 'group',
  label: 'Detalles del incendio forestal',
  dependsOn: { key: 'subtype', value: 'FOREST_FIRE' },
  fields: [
    { key: 'affectedArea', type: 'number', label: 'Área afectada', unit: 'hectáreas', min: 0 },
    {
      key: 'cause',
      type: 'select',
      label: 'Causa',
      options: [
        { value: 'NATURAL', label: 'Natural' },
        { value: 'HUMAN', label: 'Humano' },
        { value: 'UNDETERMINED', label: 'Por determinar' },
      ],
    },
    {
      key: 'levelOfSpread',
      type: 'number',
      label: 'Nivel de propagación',
      min: 0,
      unit: 'metros por minuto',
    },
    {
      key: 'resourcesDeployed',
      type: 'array',
      label: 'Recursos desplegados',
      itemConfig: { key: 'resource', type: 'text', label: 'Recurso', required: true },
    },
    {
      key: 'weatherConditions',
      type: 'group',
      label: 'Condiciones meteorológicas',
      fields: [
        { key: 'temperature', type: 'number', label: 'Temperatura', unit: '°C' },
        { key: 'humidity', type: 'number', label: 'Humedad', unit: '%' },
        {
          key: 'windSpeed',
          type: 'number',
          label: 'Velocidad del viento',
          unit: 'kilómetros por hora',
        },
      ],
    },
  ],
};

const warSchema: GroupFieldConfig = {
  key: 'details',
  type: 'group',
  label: 'Detalles de la guerra',
  dependsOn: { key: 'subtype', value: 'WAR' },
  fields: [
    {
      key: 'actorsInvolved',
      type: 'array',
      label: '',
      minItems: 2,
      required: true,
      itemConfig: {
        key: 'actor',
        type: 'group',
        label: 'Actor involucrado',
        fields: [
          { key: 'name', type: 'text', label: 'Nombre', required: true },
          { key: 'date', type: 'date', label: 'Fecha en la que se involucró', required: true },
        ],
      },
    },
    {
      key: 'armamentUsed',
      type: 'array',
      label: 'Armamento utilizado',
      required: true,
      itemConfig: { key: 'armament', type: 'text', label: 'Arma utilizada', required: true },
    },
  ],
};

const genocideSchema: GroupFieldConfig = {
  key: 'details',
  type: 'group',
  label: 'Detalles de la genocide',
  dependsOn: { key: 'subtype', value: 'GENOCIDE' },
  fields: [
    {
      key: 'incidents',
      type: 'array',
      label: '',
      required: true,
      itemConfig: {
        key: 'incident',
        type: 'group',
        label: 'Incidente',
        fields: [
          { key: 'date', type: 'date', label: 'Fecha', required: true },
          { key: 'details', type: 'text', label: 'Detalles', required: true },
        ],
      },
    },
  ],
};

const humanRightsViolationSchema: GroupFieldConfig = {
  key: 'details',
  type: 'group',
  label: 'Detalles de la violación de derechos humanos',
  dependsOn: { key: 'subtype', value: 'HUMAN_RIGHTS_VIOLATION' },
  fields: [
    {
      key: 'type',
      type: 'select',
      label: 'Tipo de violación',
      required: true,
      options: [
        { value: 'ASSASSINATION', label: 'Asesinato' },
        { value: 'DISAPPEARANCE', label: 'Desaparición' },
        { value: 'DETENTION', label: 'Detención' },
      ],
    },
    {
      key: 'lastSeen',
      type: 'date',
      label: 'Ultima fecha en la que se vió',
      dependsOn: { key: 'type', value: 'DISAPPEARANCE' },
    },
    { key: 'details', type: 'textarea', label: 'Detalles de lo que se vió', required: true },
    {
      key: 'personalItems',
      type: 'array',
      label: 'Objetos personales',
      dependsOn: { key: 'type', value: 'DISAPPEARANCE' },
      itemConfig: { key: 'item', type: 'text', label: '', required: true },
    },
    {
      key: 'person',
      type: 'group',
      label: 'Descripción de la persona',
      fields: [
        { key: 'name', type: 'text', label: 'Nombre', required: true },
        { key: 'age', type: 'number', label: 'Edad', required: true },
        { key: 'nationality', type: 'text', label: 'Nacionalidad', required: true },
        { key: 'gender', type: 'text', label: 'Genero', required: true },
        {
          key: 'race',
          type: 'text',
          label: 'Raza',
          dependsOn: { key: 'type', value: 'DISAPPEARANCE' },
        },
        {
          key: 'height',
          type: 'number',
          label: 'Altura',
          unit: 'metros',
          dependsOn: { key: 'type', value: 'DISAPPEARANCE' },
        },
        {
          key: 'weight',
          type: 'number',
          label: 'Peso',
          unit: 'kilos',
          dependsOn: { key: 'type', value: 'DISAPPEARANCE' },
        },
        {
          key: 'hairColor',
          type: 'text',
          label: 'Color de cabello',
          dependsOn: { key: 'type', value: 'DISAPPEARANCE' },
        },
        {
          key: 'eyeColor',
          type: 'text',
          label: 'Color de ojos',
          dependsOn: { key: 'type', value: 'DISAPPEARANCE' },
        },
        {
          key: 'physicalDisabilities',
          type: 'array',
          label: 'Discapacidades físicas',
          dependsOn: { key: 'type', value: 'DISAPPEARANCE' },
          itemConfig: { key: 'disability', type: 'text', label: '', required: true },
        },
        {
          key: 'mentalDisabilities',
          type: 'array',
          label: 'Discapacidades mentales',
          dependsOn: { key: 'type', value: 'DISAPPEARANCE' },
          itemConfig: { key: 'disability', type: 'text', label: '', required: true },
        },
        {
          key: 'additionalInfo',
          type: 'textarea',
          label: 'Información adicional',
          dependsOn: { key: 'type', value: 'DISAPPEARANCE' },
        },
      ],
    },
  ],
};

const famineSchema: GroupFieldConfig = {
  key: 'details',
  type: 'group',
  label: 'Detalles de la hambruna',
  dependsOn: { key: 'subtype', value: 'FAMINE' },
  fields: [
    {
      key: 'indexOfMalnutrition',
      type: 'number',
      label: 'Indice de desnutrición',
      unit: '%',
      required: true,
    },
    {
      key: 'infantMortality',
      type: 'number',
      label: 'Mortalidad infantil',
      unit: 'por cada 10,000 niños al dia',
    },
    {
      key: 'generalMortality',
      type: 'number',
      label: 'Mortalidad general',
      unit: 'por cada 10,000 personas al dia',
    },
    {
      key: 'potentialCauses',
      type: 'array',
      label: 'Causas potenciales',
      required: true,
      itemConfig: { key: 'cause', type: 'text', label: '', required: true },
    },
  ],
};

export const addSchema: GroupFieldConfig = {
  key: 'add',
  type: 'group',
  label: '',
  fields: [
    ...generalFields,
    types,
    naturalSubtypes,
    humanSubtypes,
    earthquakeSchema,
    floodSchema,
    forestFireSchema,
    warSchema,
    genocideSchema,
    humanRightsViolationSchema,
    famineSchema,
  ],
};
