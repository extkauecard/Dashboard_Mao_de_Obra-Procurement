export interface RegionCosts {
  segSab: number;
  sab: number;
  domFer: number;
}

export interface AgencyEntry {
  agency: string;
  position: string;
  shift: number;
  status: string;
  sapCode?: string;
  contractLink?: string;
  costs: Record<string, RegionCosts>;
}

export const LOGISTICS_DATA: AgencyEntry[] = [
  {
    agency: 'FENIX',
    position: '1ª',
    shift: 1,
    status: 'Total',
    sapCode: '9500134818',
    contractLink: 'https://drive.google.com/drive/folders/1JpIzDBrFwNxp2sokq4Tfp2sig9DwA8g8?usp=sharing',
    costs: {
      'Sudeste': { segSab: 191.20, sab: 0, domFer: 321.20 }
    }
  },
  {
    agency: 'POLLY',
    position: '2ª',
    shift: 1,
    status: 'Total',
    sapCode: '9600026665',
    contractLink: 'https://drive.google.com/drive/folders/10-JkHROag4Y0NmTVWrSUk3nPRsUcA_C4?usp=sharing',
    costs: {
      'Sul': { segSab: 219.08, sab: 0, domFer: 329.63 },
      'Sudeste': { segSab: 229.19, sab: 0, domFer: 343.32 },
      'Norte': { segSab: 202.47, sab: 0, domFer: 301.40 },
      'Nordeste': { segSab: 202.47, sab: 0, domFer: 301.40 },
      'Centro-Oeste': { segSab: 202.47, sab: 0, domFer: 301.40 }
    }
  },
  {
    agency: 'LED',
    position: '3ª',
    shift: 1,
    status: 'Total',
    sapCode: '9500064804',
    contractLink: 'https://drive.google.com/drive/folders/1y_OgL1c4DI2GNVLGP02T2e85ZcNiD-UC?usp=sharing',
    costs: {
      'Sudeste': { segSab: 216.20, sab: 0, domFer: 337.41 }
    }
  },
  {
    agency: 'TSI',
    position: '4ª',
    shift: 1,
    status: 'Total',
    sapCode: '9600026941',
    contractLink: 'https://drive.google.com/drive/folders/1Dq2HopJbKqXkil4jMZ-0J6WwjMnqwBxt?usp=sharing',
    costs: {
      'Sul': { segSab: 290.02, sab: 290.02, domFer: 320.67 },
      'Sudeste': { segSab: 238.39, sab: 290.02, domFer: 320.67 },
      'Norte': { segSab: 238.39, sab: 290.02, domFer: 320.67 },
      'Nordeste': { segSab: 238.39, sab: 290.02, domFer: 320.67 },
      'Centro-Oeste': { segSab: 238.39, sab: 290.02, domFer: 320.67 }
    }
  },
  {
    agency: 'GRUPO SRM',
    position: '5ª',
    shift: 1,
    status: 'Total',
    sapCode: '9600023877',
    contractLink: 'https://drive.google.com/drive/folders/1Aacm-kPp9RR9bqR9sMhfys1EEYxfXIBO?usp=sharing',
    costs: {
      'Sul': { segSab: 249.71, sab: 0, domFer: 412.55 },
      'Sudeste': { segSab: 249.71, sab: 0, domFer: 412.55 },
      'Norte': { segSab: 249.71, sab: 0, domFer: 412.55 },
      'Nordeste': { segSab: 249.71, sab: 0, domFer: 412.55 },
      'Centro-Oeste': { segSab: 249.71, sab: 0, domFer: 412.55 }
    }
  },
  {
    agency: 'RT2 RH',
    position: '6ª',
    shift: 1,
    status: 'Total',
    sapCode: '9500134859',
    contractLink: 'https://drive.google.com/drive/folders/1t5TNzjvXaDw2zNNk7A4dRnYvrfgGC7lu?usp=sharing',
    costs: {
      'Sul': { segSab: 250.37, sab: 0, domFer: 403.43 },
      'Sudeste': { segSab: 250.37, sab: 0, domFer: 403.43 },
      'Norte': { segSab: 250.37, sab: 0, domFer: 403.43 },
      'Nordeste': { segSab: 250.37, sab: 0, domFer: 403.43 },
      'Centro-Oeste': { segSab: 250.37, sab: 0, domFer: 403.43 }
    }
  },
  {
    agency: 'BLITZ',
    position: '7ª',
    shift: 1,
    status: 'Total',
    sapCode: '9500065795',
    contractLink: 'https://drive.google.com/drive/folders/1H-EZGwOXmgLSqFwDp9AOcXpCbxzvSB5v?usp=sharing',
    costs: {
      'Sul': { segSab: 253.51, sab: 0, domFer: 464.71 },
      'Sudeste': { segSab: 253.51, sab: 0, domFer: 464.71 },
      'Norte': { segSab: 257.35, sab: 0, domFer: 472.39 },
      'Nordeste': { segSab: 257.35, sab: 0, domFer: 472.39 },
      'Centro-Oeste': { segSab: 253.51, sab: 0, domFer: 464.71 }
    }
  },
  {
    agency: 'GI GROUP',
    position: '11ª',
    shift: 1,
    status: 'Total',
    sapCode: '9699192966',
    contractLink: 'https://drive.google.com/drive/folders/1Jo7ldkBZ_uXMXU7jX34qi_Xa6GvhwHX6?usp=sharing',
    costs: {
      'Sul': { segSab: 276.88, sab: 0, domFer: 458.89 },
      'Sudeste': { segSab: 276.88, sab: 0, domFer: 458.89 },
      'Norte': { segSab: 276.88, sab: 0, domFer: 458.89 },
      'Nordeste': { segSab: 276.88, sab: 0, domFer: 458.89 },
      'Centro-Oeste': { segSab: 276.88, sab: 0, domFer: 458.89 }
    }
  },
  {
    agency: 'GRUPO SERVICE',
    position: '12ª',
    shift: 1,
    status: 'Total',
    sapCode: '9500140917',
    contractLink: 'https://drive.google.com/drive/folders/1K7UrTrCpuctPr2u602cK4-TF3VhCoB23?usp=sharing',
    costs: {
      'Sul': { segSab: 282.12, sab: 0, domFer: 505.92 },
      'Sudeste': { segSab: 284.82, sab: 0, domFer: 511.33 },
      'Norte': { segSab: 279.42, sab: 0, domFer: 500.53 },
      'Nordeste': { segSab: 288.06, sab: 0, domFer: 517.80 },
      'Centro-Oeste': { segSab: 289.67, sab: 0, domFer: 521.04 }
    }
  },
  {
    agency: 'FENIX',
    position: '1ª',
    shift: 2,
    status: 'Atualizado',
    sapCode: '9500134818',
    contractLink: 'https://drive.google.com/drive/folders/1JpIzDBrFwNxp2sokq4Tfp2sig9DwA8g8?usp=sharing',
    costs: {
      'Sudeste': { segSab: 191.20, sab: 0, domFer: 321.20 }
    }
  },
  {
    agency: 'FENIX',
    position: '1ª',
    shift: 3,
    status: 'Atualizado',
    sapCode: '9500134818',
    contractLink: 'https://drive.google.com/drive/folders/1JpIzDBrFwNxp2sokq4Tfp2sig9DwA8g8?usp=sharing',
    costs: {
      'Sudeste': { segSab: 217.20, sab: 0, domFer: 373.20 }
    }
  },
  {
    agency: 'POLLY',
    position: '2ª',
    shift: 2,
    status: 'Atualizado',
    sapCode: '9600026665',
    contractLink: 'https://drive.google.com/drive/folders/10-JkHROag4Y0NmTVWrSUk3nPRsUcA_C4?usp=sharing',
    costs: {
      'Sul': { segSab: 231.76, sab: 0, domFer: 351.19 },
      'Sudeste': { segSab: 242.28, sab: 0, domFer: 365.57 },
      'Norte': { segSab: 213.82, sab: 0, domFer: 320.68 },
      'Nordeste': { segSab: 213.82, sab: 0, domFer: 320.68 },
      'Centro-Oeste': { segSab: 213.82, sab: 0, domFer: 320.68 }
    }
  },
  {
    agency: 'POLLY',
    position: '2ª',
    shift: 3,
    status: 'Atualizado',
    sapCode: '9600026665',
    contractLink: 'https://drive.google.com/drive/folders/10-JkHROag4Y0NmTVWrSUk3nPRsUcA_C4?usp=sharing',
    costs: {
      'Sul': { segSab: 250.67, sab: 0, domFer: 383.33 },
      'Sudeste': { segSab: 261.81, sab: 0, domFer: 398.77 },
      'Norte': { segSab: 230.74, sab: 0, domFer: 349.45 },
      'Nordeste': { segSab: 230.74, sab: 0, domFer: 349.45 },
      'Centro-Oeste': { segSab: 230.74, sab: 0, domFer: 349.45 }
    }
  },
  {
    agency: 'ALLIS LUANDRE',
    position: '9ª',
    shift: 1,
    status: 'Total',
    sapCode: '9600021885',
    contractLink: 'https://drive.google.com/drive/folders/1qbbRv84vtJsNw2sHXAaiAR7nHnCPwXcD?usp=sharing',
    costs: {
      'Sul': { segSab: 259.10, sab: 0, domFer: 449.32 },
      'Sudeste': { segSab: 259.10, sab: 0, domFer: 449.32 },
      'Norte': { segSab: 259.10, sab: 0, domFer: 449.32 },
      'Nordeste': { segSab: 259.10, sab: 0, domFer: 449.32 },
      'Centro-Oeste': { segSab: 259.10, sab: 0, domFer: 449.32 }
    }
  },
  {
    agency: 'ADILIS',
    position: '10ª',
    shift: 1,
    status: 'Total',
    sapCode: '9500124823',
    costs: {
      'Sul': { segSab: 262.31, sab: 0, domFer: 445.82 },
      'Sudeste': { segSab: 262.31, sab: 0, domFer: 445.82 },
      'Norte': { segSab: 262.31, sab: 0, domFer: 445.82 },
      'Nordeste': { segSab: 262.31, sab: 0, domFer: 445.82 },
      'Centro-Oeste': { segSab: 262.31, sab: 0, domFer: 445.82 }
    }
  },
  {
    agency: 'CARPEDIEM',
    position: '13ª',
    shift: 1,
    status: 'Total',
    sapCode: '9500169832',
    contractLink: 'https://drive.google.com/drive/folders/1TF7yB-GY4aL1PXdP0GVcRX3d_V9UWQ5t?usp=sharing',
    costs: {
      'Sul': { segSab: 288.66, sab: 0, domFer: 443.34 },
      'Sudeste': { segSab: 280.31, sab: 0, domFer: 434.99 },
      'Norte': { segSab: 283.12, sab: 0, domFer: 440.62 },
      'Nordeste': { segSab: 283.12, sab: 0, domFer: 440.62 },
      'Centro-Oeste': { segSab: 280.31, sab: 0, domFer: 434.99 }
    }
  },
  {
    agency: 'CUSTOMIZA',
    position: '15ª',
    shift: 1,
    status: 'Total',
    sapCode: '9600023178',
    contractLink: 'https://drive.google.com/drive/folders/1sOW9EoBPCTJQyNJs-Fn1ZLmEGeAoM6v-?usp=sharing',
    costs: {
      'Sul': { segSab: 360.44, sab: 0, domFer: 599.19 },
      'Sudeste': { segSab: 360.44, sab: 0, domFer: 599.19 },
      'Norte': { segSab: 364.78, sab: 0, domFer: 607.87 },
      'Nordeste': { segSab: 364.78, sab: 0, domFer: 607.87 },
      'Centro-Oeste': { segSab: 360.44, sab: 0, domFer: 599.19 }
    }
  },
  {
    agency: 'FORMA',
    position: '17ª',
    shift: 1,
    status: 'Pendente recebimento',
    sapCode: '9500134810',
    contractLink: 'https://drive.google.com/drive/folders/12nohBz0Ivt2XrKusnTgxY2G_S6tFKeKy?usp=sharing',
    costs: {
      'Sudeste': { segSab: 1000.00, sab: 0, domFer: 2000.00 }
    }
  },
  {
    agency: 'A SENHORINHA',
    position: '18ª',
    shift: 1,
    status: 'Total',
    sapCode: '9500130797',
    contractLink: 'https://drive.google.com/drive/folders/1EzTLlMlGUAVkXRN9ph_qnoeHULhKMFqM?usp=drive_link',
    costs: {
      'Sudeste': { segSab: 1100.00, sab: 0, domFer: 2200.00 }
    }
  },
  {
    agency: 'PERSONA PRO',
    position: '19ª',
    shift: 1,
    status: 'Total',
    sapCode: '9600023060',
    contractLink: 'https://drive.google.com/drive/folders/1WtL9_9f1xTGD11Us8uEcZ9CTzxvocNCi?usp=sharing',
    costs: {
      'Sudeste': { segSab: 1200.00, sab: 0, domFer: 2400.00 }
    }
  },
  // Shift 2 Data
  {
    agency: 'LED',
    position: '3ª',
    shift: 2,
    status: 'Total',
    sapCode: '9500064804',
    contractLink: 'https://drive.google.com/drive/folders/1y_OgL1c4DI2GNVLGP02T2e85ZcNiD-UC?usp=sharing',
    costs: { 'Sudeste': { segSab: 237.82, sab: 0, domFer: 371.15 } }
  },
  {
    agency: 'TSI',
    position: '4ª',
    shift: 2,
    status: 'Total',
    sapCode: '9600026941',
    contractLink: 'https://drive.google.com/drive/folders/1Dq2HopJbKqXkil4jMZ-0J6WwjMnqwBxt?usp=sharing',
    costs: {
      'Sul': { segSab: 319.02, sab: 319.02, domFer: 352.74 },
      'Sudeste': { segSab: 262.23, sab: 319.02, domFer: 352.74 }
    }
  },
  {
    agency: 'GRUPO SRM',
    position: '5ª',
    shift: 2,
    status: 'Total',
    sapCode: '9600023877',
    contractLink: 'https://drive.google.com/drive/folders/1Aacm-kPp9RR9bqR9sMhfys1EEYxfXIBO?usp=sharing',
    costs: { 'Sudeste': { segSab: 274.68, sab: 0, domFer: 453.81 } }
  },
  {
    agency: 'BLITZ',
    position: '7ª',
    shift: 2,
    status: 'Total',
    sapCode: '9500065795',
    contractLink: 'https://drive.google.com/drive/folders/1H-EZGwOXmgLSqFwDp9AOcXpCbxzvSB5v?usp=sharing',
    costs: { 'Sudeste': { segSab: 278.86, sab: 0, domFer: 511.18 } }
  },
  {
    agency: 'GI GROUP',
    position: '11ª',
    shift: 2,
    status: 'Total',
    sapCode: '9699192966',
    contractLink: 'https://drive.google.com/drive/folders/1Jo7ldkBZ_uXMXU7jX34qi_Xa6GvhwHX6?usp=sharing',
    costs: { 'Sudeste': { segSab: 304.57, sab: 0, domFer: 504.78 } }
  },
  // Shift 3 Data
  {
    agency: 'LED',
    position: '3ª',
    shift: 3,
    status: 'Total',
    sapCode: '9500064804',
    contractLink: 'https://drive.google.com/drive/folders/1y_OgL1c4DI2GNVLGP02T2e85ZcNiD-UC?usp=sharing',
    costs: { 'Sudeste': { segSab: 259.44, sab: 0, domFer: 404.89 } }
  },
  {
    agency: 'TSI',
    position: '4ª',
    shift: 3,
    status: 'Total',
    sapCode: '9600026941',
    contractLink: 'https://drive.google.com/drive/folders/1Dq2HopJbKqXkil4jMZ-0J6WwjMnqwBxt?usp=sharing',
    costs: { 'Sudeste': { segSab: 286.07, sab: 348.02, domFer: 384.80 } }
  },
  {
    agency: 'GRUPO SRM',
    position: '5ª',
    shift: 3,
    status: 'Total',
    sapCode: '9600023877',
    contractLink: 'https://drive.google.com/drive/folders/1Aacm-kPp9RR9bqR9sMhfys1EEYxfXIBO?usp=sharing',
    costs: { 'Sudeste': { segSab: 299.65, sab: 0, domFer: 495.06 } }
  },
  {
    agency: 'BLITZ',
    position: '7ª',
    shift: 3,
    status: 'Total',
    sapCode: '9500065795',
    contractLink: 'https://drive.google.com/drive/folders/1H-EZGwOXmgLSqFwDp9AOcXpCbxzvSB5v?usp=sharing',
    costs: { 'Sudeste': { segSab: 304.21, sab: 0, domFer: 557.65 } }
  },
  {
    agency: 'GRUPO VISÃO',
    position: '-',
    shift: 1,
    status: 'Ativo',
    sapCode: '9600024717',
    costs: {}
  },
  {
    agency: 'SEVEN LOGÍSTICA',
    position: '-',
    shift: 1,
    status: 'Ativo',
    sapCode: '9500123963',
    costs: {}
  }
];
