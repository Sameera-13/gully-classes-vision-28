import React, { useState } from 'react';
import { Scanner } from '@yudiel/react-qr-scanner';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QrCode, X } from 'lucide-react';

export default function QRScannerComponent() {
  const [isScanning, setIsScanning] = useState(false);
  const navigate = useNavigate();

  const handleScan = (result: any) => {
    if (result && result.length > 0) {
      const qrData = result[0].rawValue;
      // Assuming qrData is the UUID string of the donor
      setIsScanning(false);
      navigate(`/donor-profile/${qrData}`);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-md border-primary/20">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2">
          <QrCode className="h-6 w-6 text-primary" />
          Donor QR Scanner
        </CardTitle>
        <CardDescription>Scan a donor's QR code to view their profile.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center">
        {isScanning ? (
          <div className="w-full relative">
            <Button 
              variant="destructive" 
              size="icon" 
              className="absolute top-2 right-2 z-10"
              onClick={() => setIsScanning(false)}
            >
              <X className="h-4 w-4" />
            </Button>
            <div className="overflow-hidden rounded-lg">
              <Scanner
                onScan={handleScan}
                onError={(error) => console.log(error?.message)}
                formats={['qr_code']}
              />
            </div>
          </div>
        ) : (
          <Button 
            onClick={() => setIsScanning(true)} 
            className="w-full py-8 text-lg flex flex-col gap-2 h-auto"
            variant="outline"
          >
            <QrCode className="h-10 w-10 text-primary" />
            Start Scanner
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
