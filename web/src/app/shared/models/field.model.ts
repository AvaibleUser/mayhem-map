import { Observable } from 'rxjs';

export type FieldType =
  | 'text'
  | 'number'
  | 'textarea'
  | 'select'
  | 'date'
  | 'file'
  | 'array'
  | 'group'
  | 'geometry';

export interface BaseFieldConfig {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  description?: string;
  dependsOn?: {
    key: string;
    value: any;
  };
}

export interface SelectOption<T> {
  value: T;
  label: string;
  disabled?: boolean;
}

export interface SelectFieldConfig<T = any> extends BaseFieldConfig {
  type: 'select';
  options: SelectOption<T>[] | Observable<SelectOption<T>[]>;
  multiple?: boolean;
}

export interface ArrayFieldConfig extends BaseFieldConfig {
  type: 'array';
  itemConfig: FieldConfig;
  minItems?: number;
  maxItems?: number;
  addButtonText?: string;
}

export interface GroupFieldConfig extends BaseFieldConfig {
  type: 'group';
  fields: FieldConfig[];
}

export interface TextFieldConfig extends BaseFieldConfig {
  type: 'text';
  textType?: 'email' | 'password';
  min?: number;
  max?: number;
}

export interface TextareaFieldConfig extends BaseFieldConfig {
  type: 'textarea';
  min?: number;
  max?: number;
}

export interface NumberFieldConfig extends BaseFieldConfig {
  type: 'number';
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  unitPosition?: 'before' | 'after';
}

export interface DateFieldConfig extends BaseFieldConfig {
  type: 'date';
  min?: Date;
  max?: Date;
  unit?: 'date' | 'datetime-local' | 'time';
}

export interface GeometryFieldConfig extends BaseFieldConfig {
  type: 'geometry';
  geometryType?: 'Point' | 'Polygon';
}

export interface FileFieldConfig extends BaseFieldConfig {
  type: 'file';
  accept?: string;
}

export type FieldConfig =
  | SelectFieldConfig
  | ArrayFieldConfig
  | GroupFieldConfig
  | NumberFieldConfig
  | TextFieldConfig
  | TextareaFieldConfig
  | DateFieldConfig
  | GeometryFieldConfig
  | FileFieldConfig;
