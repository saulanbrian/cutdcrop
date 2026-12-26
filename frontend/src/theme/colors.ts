type Palette = {
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  secondary: string;
  onSecondary: string;
  secondaryContainer: string;
  onSecondaryContainer: string;
  tertiary: string;
  onTertiary: string;
  tertiaryContainer: string;
  onTertiaryContainer: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;

  success: string;
  onSuccess: string;
  successContainer: string;
  onSuccessContainer: string;
  warning: string;
  warningContainer: string;
  info: string;
  infoContainer: string;

  background: string;
  onBackground: string;
  surface: string;
  surfaceDim: string;
  surfaceBright: string;
  surfaceContainerLowest: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  surfaceContainerHighest: string;
  onSurface: string;
  surfaceVariant: string;
  onSurfaceVariant: string;
  outline: string;
  outlineVariant: string;
  inverseSurface: string;
  inverseOnSurface: string;
  inversePrimary: string;

  textDisabled: string;
  scrim: string;
  pressedOverlay: string;
  disabledOverlay: string;
  focusRing: string;
  errorContainerSoft: string;
  primarySoft: string;
  primaryTint: string;
}

export const colors: Palette = {
  primary: '#433371',
  onPrimary: '#FFFFFF',
  primaryContainer: '#5B4B8A',
  onPrimaryContainer: '#D2C1FF',
  secondary: '#A92F61',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#FD71A4',
  onSecondaryContainer: '#710039',
  tertiary: '#695F0A',
  onTertiary: '#FFFFFF',
  tertiaryContainer: '#BAAD54',
  onTertiaryContainer: '#484000',
  error: '#BA1A1A',
  onError: '#FFFFFF',
  errorContainer: '#FFDAD6',
  onErrorContainer: '#93000A',

  success: '#15803D',
  onSuccess: '#FFFFFF',
  successContainer: '#DCFCE7',
  onSuccessContainer: '#14532D',
  warning: '#B45309',
  warningContainer: '#FFF7ED',
  info: '#2563EB',
  infoContainer: '#EFF6FF',

  background: '#FAF9FE',
  onBackground: '#1A1C1F',
  surface: '#FAF9FE',
  surfaceDim: '#DAD9DE',
  surfaceBright: '#FAF9FE',
  surfaceContainerLowest: '#FFFFFF',
  surfaceContainerLow: '#F4F3F8',
  surfaceContainer: '#EEEDF2',
  surfaceContainerHigh: '#E8E7EC',
  surfaceContainerHighest: '#E3E2E7',
  onSurface: '#1A1C1F',
  surfaceVariant: '#E7E0ED',
  onSurfaceVariant: '#49454F',
  outline: '#7A7580',
  outlineVariant: '#CAC4D1',
  inverseSurface: '#2F3034',
  inverseOnSurface: '#F1F0F5',
  inversePrimary: '#CEBDFF',

  textDisabled: 'rgba(26,28,31,0.38)',
  scrim: 'rgba(0,0,0,0.5)',
  pressedOverlay: 'rgba(0,0,0,0.06)',
  disabledOverlay: 'rgba(120,120,128,0.12)',
  errorContainerSoft: '#FFDAD666',
  primarySoft: '#4333711A',
  primaryTint: '#4333710D',
  focusRing: 'rgba(67,51,113,0.35)',
}
