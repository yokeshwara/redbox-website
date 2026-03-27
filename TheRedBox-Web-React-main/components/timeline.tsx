'use client';

interface TimelineItem {
  id: string;
  year?: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
}

interface TimelineProps {
  items: TimelineItem[];
  variant?: 'horizontal' | 'vertical';
}

export function Timeline({ items, variant = 'vertical' }: TimelineProps) {
  if (variant === 'horizontal') {
    return (
      <div className="w-full">
        <div className="relative flex items-center justify-between">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-red-600 to-red-400 transform -translate-y-1/2" />

          {/* Timeline Items */}
          <div className="relative flex items-center justify-between w-full z-10">
            {items.map((item, idx) => (
              <div key={item.id} className="flex flex-col items-center">
                {/* Timeline Dot */}
                <div className="w-12 h-12 bg-red-600 rounded-full border-4 border-white shadow-elegant-lg flex items-center justify-center text-white mb-4">
                  {item.icon || (idx + 1)}
                </div>

                {/* Timeline Content */}
                <div className="text-center max-w-xs">
                  {item.year && (
                    <p className="text-red-600 font-bold text-lg mb-1">{item.year}</p>
                  )}
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Vertical Timeline
  return (
    <div className="relative">
      {/* Timeline Line */}
      <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-red-600 to-red-400" />

      {/* Timeline Items */}
      <div className="space-y-8">
        {items.map((item) => (
          <div key={item.id} className="timeline-item ml-8">
            <div className="bg-white rounded-xl p-6 shadow-elegant-md hover-shadow-lg transition-smooth">
              {item.year && (
                <p className="text-red-600 font-bold text-sm mb-2">{item.year}</p>
              )}
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-700">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
