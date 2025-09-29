// Layout configuration types
export type HeaderVariant = 'default' | 'minimal' | 'centered'
export type FooterVariant = 'default' | 'minimal' | 'detailed'
export type SeparatorVariant = 'simple' | 'gradient' | 'dots' | 'wave'

export interface LayoutConfig {
  header: {
    variant: HeaderVariant
    sticky?: boolean
    transparent?: boolean
  }
  footer: {
    variant: FooterVariant
    showSeparator?: boolean
    separatorVariant?: SeparatorVariant
  }
  separator: {
    defaultVariant: SeparatorVariant
  }
}

// Default layout configuration
export const defaultLayoutConfig: LayoutConfig = {
  header: {
    variant: 'default',
    sticky: false,
    transparent: false,
  },
  footer: {
    variant: 'default',
    showSeparator: true,
    separatorVariant: 'simple',
  },
  separator: {
    defaultVariant: 'simple',
  },
}

// Available layout presets
export const layoutPresets = {
  classic: {
    header: { variant: 'default' as HeaderVariant, sticky: false, transparent: false },
    footer: { variant: 'default' as FooterVariant, showSeparator: true, separatorVariant: 'simple' as SeparatorVariant },
    separator: { defaultVariant: 'simple' as SeparatorVariant },
  },
  minimal: {
    header: { variant: 'minimal' as HeaderVariant, sticky: true, transparent: true },
    footer: { variant: 'minimal' as FooterVariant, showSeparator: true, separatorVariant: 'gradient' as SeparatorVariant },
    separator: { defaultVariant: 'gradient' as SeparatorVariant },
  },
  professional: {
    header: { variant: 'centered' as HeaderVariant, sticky: false, transparent: false },
    footer: { variant: 'detailed' as FooterVariant, showSeparator: true, separatorVariant: 'wave' as SeparatorVariant },
    separator: { defaultVariant: 'dots' as SeparatorVariant },
  },
  modern: {
    header: { variant: 'minimal' as HeaderVariant, sticky: true, transparent: false },
    footer: { variant: 'minimal' as FooterVariant, showSeparator: true, separatorVariant: 'dots' as SeparatorVariant },
    separator: { defaultVariant: 'gradient' as SeparatorVariant },
  },
} as const

export type LayoutPreset = keyof typeof layoutPresets