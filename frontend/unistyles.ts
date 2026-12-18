import { StyleSheet } from 'react-native-unistyles'
import { colors } from './src/theme/colors'
import { space } from './src/theme/space'
import { radius } from './src/theme/radius'
import { type } from './src/theme/type'
import { size } from './src/theme/size'
import { border } from './src/theme/border'
import { elevation } from './src/theme/elevation'
import { motion } from './src/theme/motion'

const appTheme = {
  colors,
  space,
  radius,
  type,
  size,
  border,
  elevation,
  motion,
}

const breakpoints = {
  xs: 0,
  sm: 300,
  md: 500,
  lg: 800,
  xl: 1200
}

type AppBreakpoints = typeof breakpoints
type AppThemes = { app: typeof appTheme }

declare module 'react-native-unistyles' {
  export interface UnistylesThemes extends AppThemes { }
  export interface UnistylesBreakpoints extends AppBreakpoints { }
}

StyleSheet.configure({
  settings: { adaptiveThemes: false },
  breakpoints,
  themes: { app: appTheme }
})
