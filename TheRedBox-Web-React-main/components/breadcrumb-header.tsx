interface BreadcrumbHeaderProps {
  title?: string
  subtitle?: string
}

export function BreadcrumbHeader({
  title,
  subtitle,
}: BreadcrumbHeaderProps) {
  return (
    <div className="w-full bg-gradient-to-r from-red-100 via-red-50 to-pink-50 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-10">
        {title && (
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 text-gray-900 text-balance leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 text-balance font-normal leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
