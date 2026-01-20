interface NativeName {
  common: string;
  official: string;
}

interface CountryName {
  common: string;
  official: string;
  nativeName?: {
    [key: string]: NativeName;
  };
}

export interface Country {
  cca2: string;
  name: CountryName;
}