// Centralized design system for retro wellness app

export const colors = {
  // Primary retro palette - muted warm tones
  cream: 'stone-50',
  beige: 'stone-100', 
  warmGray: 'stone-600',
  darkGray: 'stone-800',
  
  // Accent colors - faded and dusty
  fadedGreen: 'emerald-100',
  dustyBlue: 'slate-200',
  terracotta: 'orange-100',
  softAmber: 'amber-50',
  
  // Status colors - muted versions
  success: 'green-100',
  warning: 'yellow-100', 
  error: 'red-100',
  info: 'blue-100',
  
  // Text colors
  textPrimary: 'stone-800',
  textSecondary: 'stone-600', 
  textMuted: 'stone-500',
  textLight: 'stone-400'
}

export const typography = {
  fontMono: 'IBM Plex Mono, ui-monospace, monospace',
  fontSans: 'Space Grotesk, ui-sans-serif, sans-serif',
  
  // Size classes
  textXs: 'text-xs',
  textSm: 'text-sm', 
  textBase: 'text-base',
  textLg: 'text-lg',
  textXl: 'text-xl',
  text2xl: 'text-2xl',
  text3xl: 'text-3xl'
}

export const spacing = {
  // Slightly imperfect spacing for retro feel
  xs: 'p-1',
  sm: 'p-2', 
  md: 'p-3',
  lg: 'p-4',
  xl: 'p-5',
  
  // Margins with slight irregularity
  marginXs: 'm-1',
  marginSm: 'm-2',
  marginMd: 'm-3', 
  marginLg: 'm-4',
  marginXl: 'm-5'
}

export const borders = {
  // Dotted and dashed borders for retro feel
  dotted: 'border-dotted',
  dashed: 'border-dashed',
  solid: 'border-solid',
  
  // Border colors
  light: 'border-stone-200',
  medium: 'border-stone-300',
  dark: 'border-stone-400'
}

export const buttons = {
  // Primary retro button styles
  primary: `px-4 py-2 font-mono text-sm bg-stone-800 text-white rounded-sm 
           hover:bg-stone-700 transition-colors border border-stone-800`,
  
  secondary: `px-4 py-2 font-mono text-sm bg-stone-100 text-stone-800 rounded-sm
             hover:bg-stone-200 transition-colors border border-stone-300`,
             
  ghost: `px-4 py-2 font-mono text-sm text-stone-600 hover:text-stone-800 
         transition-colors underline decoration-dotted underline-offset-2`,
         
  disabled: 'opacity-50 cursor-not-allowed'
}

export const inputs = {
  base: `w-full p-3 font-mono text-sm bg-stone-50 border border-stone-300 
         rounded-sm focus:outline-none focus:ring-1 focus:ring-stone-400 
         focus:border-stone-400 placeholder:text-stone-500`,
         
  textarea: `resize-none font-mono text-sm bg-stone-50 border border-stone-300 
            rounded-sm focus:outline-none focus:ring-1 focus:ring-stone-400 
            focus:border-stone-400 placeholder:text-stone-500`
}

export const cards = {
  base: `bg-white border border-stone-200 border-dashed rounded-sm shadow-sm`,
  elevated: `bg-white border border-stone-300 rounded-sm shadow-md`,
  flat: `bg-stone-50 border border-stone-200 border-dotted rounded-sm`
}

export const layout = {
  container: 'max-w-2xl mx-auto px-4 py-8',
  containerWide: 'max-w-4xl mx-auto px-4 py-8', 
  section: 'mb-8',
  spacer: 'w-16 h-px bg-stone-300 mx-auto mt-3'
}
