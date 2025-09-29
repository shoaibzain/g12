import LPSeparator from '@/components/ui/LPSeparator'

export default function Demo() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Layout & Separator Demo
          </h2>
          <p className="mt-2 text-lg leading-8 text-gray-600">
            Explore different header/footer styles and LP separator variants
          </p>
        </div>

        {/* Layout Options Info */}
        <div className="mx-auto mt-16 max-w-3xl">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-12">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">
              🎨 Layout Options Available
            </h3>
            <p className="text-blue-800 mb-4">
              Click the settings button (⚙️) in the bottom-right corner to switch between layout presets:
            </p>
            <ul className="space-y-2 text-blue-700">
              <li><strong>Classic:</strong> Traditional header and footer with clean design</li>
              <li><strong>Minimal:</strong> Clean, minimal design with sticky header</li>
              <li><strong>Professional:</strong> Centered logo with detailed footer</li>
              <li><strong>Modern:</strong> Modern sticky header with clean footer</li>
            </ul>
          </div>
        </div>

        {/* Separator Showcase */}
        <div className="mx-auto mt-16 max-w-3xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            LP Separator Variants
          </h3>
          
          <div className="space-y-12">
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Simple Separator</h4>
              <p className="text-gray-600 mb-4">A clean horizontal line separator</p>
              <LPSeparator variant="simple" />
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Gradient Separator</h4>
              <p className="text-gray-600 mb-4">Gradient line that fades from center to edges</p>
              <LPSeparator variant="gradient" />
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Dots Separator</h4>
              <p className="text-gray-600 mb-4">Three dots for a minimal separation</p>
              <LPSeparator variant="dots" />
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">Wave Separator</h4>
              <p className="text-gray-600 mb-4">Stylized wave pattern</p>
              <LPSeparator variant="wave" />
            </div>
          </div>
        </div>

        {/* Usage Instructions */}
        <div className="mx-auto mt-16 max-w-3xl">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-900 mb-3">
              🚀 How to Use
            </h3>
            <div className="text-green-800 space-y-3">
              <p><strong>1. LP Separators:</strong></p>
              <code className="block bg-green-100 p-2 rounded text-sm mt-1">
                {`<LPSeparator variant="gradient" className="my-8" />`}
              </code>
              
              <p><strong>2. Layout Switching:</strong></p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Click the settings button in bottom-right corner</li>
                <li>Choose from preset layouts (Classic, Minimal, Professional, Modern)</li>
                <li>Changes apply instantly across the entire site</li>
              </ul>
              
              <p><strong>3. Customization:</strong></p>
              <ul className="list-disc list-inside ml-4 space-y-1">
                <li>Modify layout presets in <code>src/lib/layout-config.ts</code></li>
                <li>Create custom header/footer components</li>
                <li>Add new separator variants</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Demo separator at bottom */}
        <LPSeparator variant="wave" className="mt-16" />
      </div>
    </div>
  )
}