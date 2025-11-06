import { Enum } from '@shared/models/util.model';

export type LongLat = [number, number];

export const GeoType = {
  POINT: 'Point',
  POLYGON: 'Polygon',
} as const;

export type GeoType = Enum<typeof GeoType>;

export interface GeoJSON<T extends GeoType, C> {
  type: T;
  coordinates: C;
}

export type GeoPoint = GeoJSON<'Point', LongLat>;
export type GeoPolygon = GeoJSON<'Polygon', [LongLat[]]>;
export type GeoEmpty = GeoJSON<GeoType, []>;

export type Geo = GeoPoint | GeoPolygon | GeoEmpty;
