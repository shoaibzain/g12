interface LPSeparatorProps {
  variant?: 'simple' | 'gradient' | 'dots' | 'wave'
  className?: string
}

export default function LPSeparator({ variant = 'simple', className = '' }: LPSeparatorProps) {
  const baseClasses = "w-full flex items-center justify-center py-4"
  
  const separators = {
    simple: (
      <div className="w-full max-w-4xl border-t border-gray-200"></div>
    ),
    gradient: (
      <div className="w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
    ),
    dots: (
      <div className="flex space-x-2">
        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
      </div>
    ),
    wave: (
      <svg className="w-full max-w-4xl h-4" viewBox="0 0 400 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path 
          d="M0 10C50 5 100 15 150 10C200 5 250 15 300 10C350 5 400 15 400 10" 
          stroke="currentColor" 
          strokeWidth="2" 
          className="text-gray-400"
        />
      </svg>
    )
  }

  return (
    <div className={`${baseClasses} ${className}`}>
      {separators[variant]}
    </div>
  )
}