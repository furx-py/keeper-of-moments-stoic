
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Camera, FileText, Mic, Calendar, Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuickAddMenuProps {
  onAddMemory: (type: 'photo' | 'note' | 'voice' | 'event') => void;
}

const QuickAddMenu = ({ onAddMemory }: QuickAddMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { type: 'note' as const, icon: FileText, label: 'Note', color: 'bg-green-500' },
    { type: 'photo' as const, icon: Camera, label: 'Photo', color: 'bg-blue-500' },
    { type: 'voice' as const, icon: Mic, label: 'Voice', color: 'bg-red-500' },
    { type: 'event' as const, icon: Calendar, label: 'Event', color: 'bg-purple-500' },
  ];

  const handleItemClick = (type: 'photo' | 'note' | 'voice' | 'event') => {
    onAddMemory(type);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Menu Items */}
      <div className={cn(
        "absolute bottom-20 right-0 z-50 transition-all duration-300 ease-out",
        isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      )}>
        <div className="flex flex-col space-y-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.type}
                className={cn(
                  "transition-all duration-300 ease-out",
                  isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                )}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <Button
                  onClick={() => handleItemClick(item.type)}
                  className={cn(
                    "w-14 h-14 rounded-full text-white shadow-lg hover:scale-110 transition-transform",
                    item.color
                  )}
                >
                  <Icon className="w-6 h-6" />
                </Button>
                <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-white px-3 py-1 rounded-full text-sm font-medium shadow-md whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Add Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-16 h-16 rounded-full bg-black text-white shadow-lg hover:bg-gray-800 transition-all duration-300",
          isOpen && "rotate-45"
        )}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
      </Button>
    </div>
  );
};

export default QuickAddMenu;
