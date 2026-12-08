type Palette = {
  brand: string;
  brandStrong: string;
  accent: string;

  canvas: string;
  surface: string;
  raised: string;
  /** Navigation header bar — distinct from canvas so it can sit above the content. */
  header: string;

  border: string;
  borderStrong: string;

  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textDisabled: string;
  onAccent: string;
  /** Fixed white for the FAB icon on brand; content inside brand fills (tab pill) uses onAccent's adaptive value. */
  onBrand: string;

  success: string;
  successWash: string;
  warning: string;
  warningWash: string;
  danger: string;
  dangerWash: string;
  info: string;
  infoWash: string;

  scrim: string;
  pressedOverlay: string;
  disabledOverlay: string;
  focusRing: string;
}

export const lightColors: Palette = {
  brand: '#4F46E5',
  brandStrong: '#4338CA',
  accent: '#DB2777',

  canvas: '#F7F7F8',
  surface: '#EFEFF2',
  raised: '#FFFFFF',
  header: '#FFFFFF',

  border: '#E3E3E8',
  borderStrong: '#CFCFD6',

  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textDisabled: 'rgba(17,24,39,0.35)',
  onAccent: '#FFFFFF',
  onBrand: '#FFFFFF',

  success: '#059669',
  successWash: '#ECFDF5',
  warning: '#B45309',
  warningWash: '#FFF7ED',
  danger: '#DC2626',
  dangerWash: '#FEF2F2',
  info: '#2563EB',
  infoWash: '#EFF6FF',

  scrim: 'rgba(0,0,0,0.5)',
  pressedOverlay: 'rgba(0,0,0,0.06)',
  disabledOverlay: 'rgba(120,120,128,0.12)',
  focusRing: 'rgba(79,70,229,0.35)',
}

export const darkColors: Palette = {
  brand: '#8B84FF',
  brandStrong: '#A29BFE',
  accent: '#FB94D4',

  canvas: '#121212',
  surface: '#242428',
  raised: '#1C1C1E',
  header: '#1C1C1E',

  border: '#38383D',
  borderStrong: '#4A4A50',

  textPrimary: '#ECEFF3',
  textSecondary: '#A1A1AA',
  textTertiary: '#7C7C85',
  textDisabled: 'rgba(236,239,243,0.35)',
  onAccent: '#111114',
  onBrand: '#FFFFFF',

  success: '#34D399',
  successWash: 'rgba(52,211,153,0.14)',
  warning: '#FBBF24',
  warningWash: 'rgba(251,191,36,0.14)',
  danger: '#F87171',
  dangerWash: 'rgba(248,113,113,0.14)',
  info: '#60A5FA',
  infoWash: 'rgba(96,165,250,0.14)',

  scrim: 'rgba(0,0,0,0.6)',
  pressedOverlay: 'rgba(255,255,255,0.08)',
  disabledOverlay: 'rgba(255,255,255,0.06)',
  focusRing: 'rgba(139,132,255,0.45)',
}
