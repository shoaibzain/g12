'use client'

import { useState } from 'react'
import { useLayout } from './LayoutProvider'
import { layoutPresets, LayoutPreset } from '@/lib/layout-config'
import { Settings, X } from 'lucide-react'

export default function LayoutSelector() {
  const { applyPreset, currentPreset } = useLayout()
  const [isOpen, setIsOpen] = useState(false)

  const presetDescriptions = {
    classic: 'Traditional header and footer with clean design',
    minimal: 'Clean, minimal design with sticky header',
    professional: 'Centered logo with detailed footer',
    modern: 'Modern sticky header with clean footer',
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition-colors z-40"
        title="Layout Options"
      >
        <Settings className="h-6 w-6" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Layout Options</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-gray-600 mb-4">
                Choose a layout preset to change the header and footer style:
              </p>
              
              {Object.entries(layoutPresets).map(([preset, _]) => (
                <button
                  key={preset}
                  onClick={() => {
                    applyPreset(preset as LayoutPreset)
                    setIsOpen(false)
                  }}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    currentPreset === preset
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-medium capitalize">{preset}</div>
                  <div className="text-sm text-gray-500 mt-1">
                    {presetDescriptions[preset as LayoutPreset]}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Current: <span className="font-medium capitalize">{currentPreset}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}