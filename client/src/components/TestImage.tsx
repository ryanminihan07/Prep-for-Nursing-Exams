import React from 'react';

export default function TestImage() {
  return (
    <div className="p-8 bg-gray-100">
      <h2 className="text-2xl font-bold mb-4">Image Test Component</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-semibold mb-2">Direct SVG Path</h3>
          <img 
            src="/nursing-hero.svg" 
            alt="Nursing Hero" 
            className="w-full h-32 object-contain border border-red-500"
            onError={(e) => {
              console.error('Image failed to load:', e);
              e.currentTarget.style.backgroundColor = 'red';
            }}
            onLoad={() => console.log('Image loaded successfully')}
          />
        </div>
        
        <div className="p-4 bg-white rounded shadow">
          <h3 className="font-semibold mb-2">Math Icon</h3>
          <img 
            src="/math-icon.svg" 
            alt="Math Icon" 
            className="w-16 h-16 object-contain border border-blue-500"
            onError={(e) => {
              console.error('Math icon failed to load:', e);
              e.currentTarget.style.backgroundColor = 'blue';
            }}
            onLoad={() => console.log('Math icon loaded successfully')}
          />
        </div>
      </div>
    </div>
  );
}