import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ImageTest() {
  const [testResults, setTestResults] = useState<{[key: string]: string}>({});
  
  const testImages = [
    { path: '/nursing-hero.svg', name: 'Nursing Hero' },
    { path: '/teas-hero.svg', name: 'TEAS Hero' },
    { path: '/math-icon.svg', name: 'Math Icon' },
    { path: '/register-welcome.svg', name: 'Register Welcome' },
    { path: '/login-illustration.svg', name: 'Login Illustration' },
    { path: '/images/nursing-hero.svg', name: 'Nursing Hero (images/)' },
  ];

  const testImageLoad = async (path: string, name: string) => {
    try {
      const response = await fetch(path);
      const result = response.ok ? `✓ ${response.status} ${response.statusText}` : `✗ ${response.status} ${response.statusText}`;
      setTestResults(prev => ({ ...prev, [name]: result }));
    } catch (error) {
      setTestResults(prev => ({ ...prev, [name]: `✗ Error: ${error}` }));
    }
  };

  const testAllImages = () => {
    testImages.forEach(({ path, name }) => testImageLoad(path, name));
  };

  return (
    <div className="container mx-auto p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Image Loading Test</h1>
        <Button onClick={testAllImages} className="mb-4">
          Test All Images
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testImages.map(({ path, name }) => (
          <Card key={name} className="overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg">{name}</CardTitle>
              <p className="text-sm text-gray-600">{path}</p>
              {testResults[name] && (
                <p className="text-sm font-mono">{testResults[name]}</p>
              )}
            </CardHeader>
            <CardContent>
              <div className="aspect-square bg-gray-100 rounded flex items-center justify-center relative">
                <img 
                  src={path} 
                  alt={name} 
                  className="max-w-full max-h-full object-contain"
                  onLoad={() => console.log(`✓ ${name} loaded successfully`)}
                  onError={(e) => {
                    console.error(`✗ ${name} failed to load from ${path}`);
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent && !parent.querySelector('.error-message')) {
                      const errorDiv = document.createElement('div');
                      errorDiv.className = 'error-message text-red-500 text-sm';
                      errorDiv.textContent = `Failed to load: ${path}`;
                      parent.appendChild(errorDiv);
                    }
                  }}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Direct HTML Test</h2>
        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-semibold mb-2">Raw HTML Image Tags:</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm mb-1">Root path:</p>
              <img src="/nursing-hero.svg" alt="Direct" width="100" height="75" style={{border: '1px solid red'}} />
            </div>
            <div>
              <p className="text-sm mb-1">Images folder:</p>
              <img src="/images/nursing-hero.svg" alt="Images folder" width="100" height="75" style={{border: '1px solid blue'}} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}