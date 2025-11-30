import React, { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

interface ScanQRProps {
  onScanSuccess: (decodedText: string) => void;
  onScanError?: (error: string) => void;
}

const ScanQR: React.FC<ScanQRProps> = ({ onScanSuccess, onScanError }) => {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    scannerRef.current = new Html5QrcodeScanner(
      'reader',
      { fps: 10, qrbox: { width: 250, height: 250 } },
      false
    );

    scannerRef.current.render(
      (decodedText) => {
        onScanSuccess(decodedText);
        scannerRef.current?.clear();
      },
      (error) => {
        if (onScanError) onScanError(error);
      }
    );

    return () => {
      scannerRef.current?.clear();
    };
  }, [onScanSuccess, onScanError]);

  return <div id="reader" className="w-full h-64"></div>;
};

export default ScanQR;