export enum EnumConfigKey {
  ApplicationName = "ApplicationName",
  ApplicationVersion = "ApplicationVersion",
}

export interface Configs {
  [EnumConfigKey.ApplicationName]: string;
  [EnumConfigKey.ApplicationVersion]: string;
}
