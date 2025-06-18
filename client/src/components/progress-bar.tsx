interface ProgressBarProps {
  progress: number;
  className?: string;
  showLabel?: boolean;
}

export default function ProgressBar({ progress, className = "", showLabel = false }: ProgressBarProps) {
  return (
    <div className={`w-full ${className}`}>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-medical-blue h-2 rounded-full transition-all duration-300" 
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-sm font-medium text-gray-600 mt-1 block">
          {Math.round(progress)}% Complete
        </span>
      )}
    </div>
  );
}
