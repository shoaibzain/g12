'use client'

import React, { createContext, useContext, useState } from 'react'
import { LayoutConfig, defaultLayoutConfig, layoutPresets, LayoutPreset } from '@/lib/layout-config'

interface LayoutContextType {
  config: LayoutConfig
  setConfig: (config: LayoutConfig) => void
  applyPreset: (preset: LayoutPreset) => void
  currentPreset: LayoutPreset | 'custom'
}

const LayoutContext = createContext<LayoutContextType | undefined>(undefined)

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<LayoutConfig>(defaultLayoutConfig)
  const [currentPreset, setCurrentPreset] = useState<LayoutPreset | 'custom'>('classic')

  const applyPreset = (preset: LayoutPreset) => {
    setConfig(layoutPresets[preset])
    setCurrentPreset(preset)
  }

  const handleSetConfig = (newConfig: LayoutConfig) => {
    setConfig(newConfig)
    setCurrentPreset('custom')
  }

  return (
    <LayoutContext.Provider 
      value={{ 
        config, 
        setConfig: handleSetConfig, 
        applyPreset, 
        currentPreset 
      }}
    >
      {children}
    </LayoutContext.Provider>
  )
}

export function useLayout() {
  const context = useContext(LayoutContext)
  if (context === undefined) {
    throw new Error('useLayout must be used within a LayoutProvider')
  }
  return context
}