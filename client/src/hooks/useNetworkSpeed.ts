import { useEffect, useState } from 'react';

interface NetworkSpeed {
  effectiveType: '2g' | '3g' | '4g' | 'slow-2g' | 'unknown';
  downlink: number;
  rtt: number;
  saveData: boolean;
}

export const useNetworkSpeed = () => {
  const [networkSpeed, setNetworkSpeed] = useState<NetworkSpeed>({
    effectiveType: 'unknown',
    downlink: 0,
    rtt: 0,
    saveData: false
  });

  useEffect(() => {
    const updateNetworkInfo = () => {
      if ('connection' in navigator) {
        const connection = (navigator as any).connection;
        setNetworkSpeed({
          effectiveType: connection.effectiveType || 'unknown',
          downlink: connection.downlink || 0,
          rtt: connection.rtt || 0,
          saveData: connection.saveData || false
        });
      }
    };

    updateNetworkInfo();

    // Listen for connection changes
    if ('connection' in navigator) {
      const connection = (navigator as any).connection;
      connection.addEventListener('change', updateNetworkInfo);
      
      return () => {
        connection.removeEventListener('change', updateNetworkInfo);
      };
    }
  }, []);

  const isSlowConnection = networkSpeed.effectiveType === '2g' || 
                          networkSpeed.effectiveType === 'slow-2g' || 
                          networkSpeed.effectiveType === '3g';

  const isFastConnection = networkSpeed.effectiveType === '4g';

  return {
    ...networkSpeed,
    isSlowConnection,
    isFastConnection
  };
};