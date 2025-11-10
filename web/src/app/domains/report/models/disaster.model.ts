import { Enum } from '@shared/models/util.model';

export const types = { NATURAL: 'NATURAL', HUMAN: 'HUMAN' } as const;

export type Type = Enum<typeof types>;

export const naturalSubtypes = {
  EARTHQUAKE: 'EARTHQUAKE',
  FLOOD: 'FLOOD',
  FOREST_FIRE: 'FOREST_FIRE',
} as const;

export const humanSubtypes = {
  WAR: 'WAR',
  GENOCIDE: 'GENOCIDE',
  HUMAN_RIGHTS_VIOLATION: 'HUMAN_RIGHTS_VIOLATION',
  FAMINE: 'FAMINE',
} as const;

export const subtypes = { ...naturalSubtypes, ...humanSubtypes } as const;

export type NaturalSubtype = Enum<typeof naturalSubtypes>;
export type HumanSubtype = Enum<typeof humanSubtypes>;
export type Subtype = NaturalSubtype | HumanSubtype;
export type { Type as DisasterType, Subtype as DisasterSubtype };

export interface Location {
  country: string;
  region: string;
  city: string;
  geometry: {
    type: 'Point' | 'Polygon';
    coordinates: [number, number] | [[number, number][]];
  };
}

export const status = {
  ACTIVE: 'ACTIVE',
  MONITORING: 'MONITORING',
  FINISHED: 'FINISHED',
} as const;

export type Status = Enum<typeof status>;

export interface BaseDisaster<T extends Type = Type, ST extends Subtype = Subtype, D = unknown> {
  _id: string;
  name?: string;
  type: T;
  subtype: ST;
  details: D;
  startDate: Date;
  endDate?: Date;
  location?: Location;
  description: string;
  status: Status;
  affectedPeople?: {
    dead: number;
    injured: number;
    displaced: number;
    missing: number;
    total: number;
    percentage?: number;
    updatedAt?: Date;
    updatedBy?: string;
    description?: string;
  }[];
  images: {
    caption: string;
    url: string;
    sensible: boolean;
    labels: string[];
  }[];
  createdBy: string;
  createdAt: Date;
}

export type AddDisaster<T extends Type = Type, ST extends Subtype = Subtype, D = unknown> = Omit<
  BaseDisaster<T, ST, D>,
  '_id' | 'createdBy' | 'createdAt' | 'location' | 'status' | 'affectedPeople' | 'images'
>;

export interface Filter {
  type?: Type | '';
  subtype?: Subtype | '';
  status?: Status;
  startDate?: Date | '';
  endDate?: Date | '';
  point?: [number, number];
  radius?: number;
}

export type NaturalDisaster<
  NST extends NaturalSubtype = NaturalSubtype,
  D = unknown,
> = BaseDisaster<'NATURAL', NST, D>;

export type Earthquake = NaturalDisaster<
  'EARTHQUAKE',
  {
    magnitude: number;
    depth: number;
    distanceToNearestTown: number;
    perceivedIntensity: number;
    aftershockOf?: string;
  }
>;

export type Flood = NaturalDisaster<
  'FLOOD',
  {
    waterLevel: number;
    affectedArea: string;
    estimatedDuration: number;
    damages: {
      crops: number;
      livestock: number;
      infrastructure: number;
      houses: number;
    };
  }
>;

export const causes = {
  NATURAL: 'NATURAL',
  HUMAN: 'HUMAN',
  UNDETERMINED: 'UNDETERMINED',
} as const;

export type Cause = Enum<typeof causes>;

export type ForestFire = NaturalDisaster<
  'FOREST_FIRE',
  {
    affectedArea: number;
    cause: Cause;
    levelOfSpread: number;
    resourcesDeployed: string[];
    weatherConditions: {
      temperature: number;
      humidity: number;
      windSpeed: number;
    };
  }
>;

export type HumanDisaster<HST extends HumanSubtype = HumanSubtype, D = unknown> = BaseDisaster<
  'HUMAN',
  HST,
  D
>;

export type War = HumanDisaster<
  'WAR',
  { actorsInvolved: { name: string; date: Date }[]; armamentUsed: string[] }
>;

export type Genocide = HumanDisaster<
  'GENOCIDE',
  {
    incidents: {
      date: Date;
      details: string;
    }[];
  }
>;

export const humanRightsViolations = {
  ASSASSINATION: 'ASSASSINATION',
  DISAPPEARANCE: 'DISAPPEARANCE',
  DETENTION: 'DETENTION',
} as const;

export type HumanRightsViolationSubtype = Enum<typeof humanRightsViolations>;

export type HumanRightsViolation = HumanDisaster<
  'HUMAN_RIGHTS_VIOLATION',
  {
    type: HumanRightsViolationSubtype;
    person: {
      name: string;
      age: number;
      nationality: string;
      gender: string;
      race: string;
      height: number;
      weight: number;
      hairColor: string;
      eyeColor: string;
      physicalDisabilities: string[];
      mentalDisabilities: string[];
      additionalInformation: string;
    };
    lastSeen: Date;
    details: string;
    personalItems: string[];
    comments: string[];
  }
>;

export type Famine = HumanDisaster<
  'FAMINE',
  {
    indexOfMalnutrition: number;
    infantMortality: number;
    generalMortality: number;
    potentialCauses: string[];
  }
>;

export type GeneralDisaster<T extends Type = Type, ST extends Subtype = Subtype> = Omit<
  BaseDisaster<T, ST>,
  'details' | 'affectedPeople'
> & {
  affectedPeople?: [Required<BaseDisaster<T, ST>>['affectedPeople'][0]];
};

export type Disaster =
  | Earthquake
  | Flood
  | ForestFire
  | War
  | Genocide
  | HumanRightsViolation
  | Famine;

export type AddAffectedPeople = {
  dead: number;
  injured: number;
  displaced: number;
  missing: number;
  total: number;
  description: string;
};

export type AddImage = {
  caption: string;
  file: File;
};
