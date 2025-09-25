'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud, FileText, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from './ui/progress';

type Recipient = { uid: string; hashed: string; group: string };
type UploadStep = 'idle' | 'uploading' | 'preview' | 'hashing' | 'done';

const mockRecipients: Recipient[] = [
    { "uid": "r_1001", "hashed": "2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae", "group": "refugee"},
    { "uid": "r_1002", "hashed": "2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d2d", "group": "women"},
    { "uid": "r_1003", "hashed": "2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e2e", "group": "displaced"},
];

export function RecipientUploader() {
  const [step, setStep] = useState<UploadStep>('idle');
  const [fileName, setFileName] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setStep('uploading');
      // Simulate upload progress
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setStep('preview');
            return 100;
          }
          return prev + 20;
        });
      }, 300);
    }
  };

  const handleHashing = () => {
    setStep('hashing');
    setProgress(0);
     const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setStep('done');
            toast({
                title: 'Credentials Issued!',
                description: 'Simulated ZK credentials have been generated for 3 recipients.'
            });
            return 100;
          }
          return prev + 25;
        });
      }, 500);
  }

  const handleReset = () => {
    setStep('idle');
    setFileName(null);
    setProgress(0);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Recipient List</CardTitle>
        <CardDescription>
          Upload a CSV file with recipient data. We'll hash their IDs
          client-side to protect privacy.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {step === 'idle' && (
          <div className="relative flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-12 text-center">
            <UploadCloud className="mb-4 h-12 w-12 text-muted-foreground" />
            <p className="mb-2 font-semibold">
              Drag & drop your CSV here
            </p>
            <p className="text-sm text-muted-foreground">or</p>
            <Button variant="outline" className="mt-4">
                Select File
            </Button>
            <input
              type="file"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              accept=".csv"
              onChange={handleFileSelect}
            />
          </div>
        )}

        {(step === 'uploading' || step === 'hashing') && (
            <div className="flex flex-col items-center justify-center p-12 text-center">
                <Loader2 className="mb-4 h-12 w-12 animate-spin text-primary" />
                <p className="font-semibold">{step === 'uploading' ? 'Uploading file...' : 'Generating Credentials...'}</p>
                <p className="text-sm text-muted-foreground mb-4">{fileName}</p>
                <Progress value={progress} className="w-full" />
            </div>
        )}

        {step === 'preview' && (
          <div>
            <div className="mb-4 flex items-center justify-between rounded-md bg-secondary p-3">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                <span className="font-medium">{fileName}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={handleReset}>
                Cancel
              </Button>
            </div>
             <div className="rounded-lg border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>UID</TableHead>
                            <TableHead>Group</TableHead>
                            <TableHead>Hashed ID (Simulated)</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {mockRecipients.map(r => (
                            <TableRow key={r.uid}>
                                <TableCell className="font-mono">{r.uid}</TableCell>
                                <TableCell>{r.group}</TableCell>
                                <TableCell className="font-mono truncate max-w-[100px]">{r.hashed}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
             </div>
          </div>
        )}

        {step === 'done' && (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-success/50 bg-success/5 p-12 text-center">
                <CheckCircle className="mb-4 h-12 w-12 text-success" />
                <p className="text-lg font-semibold">Credentials Generated</p>
                <p className="text-sm text-muted-foreground mb-4">A downloadable JSON file has been created with the simulated credentials.</p>
                <div className="flex gap-4">
                    <Button variant="secondary" onClick={handleReset}>Upload Another</Button>
                    <Button>Download Credentials.json</Button>
                </div>
            </div>
        )}

      </CardContent>
      {step === 'preview' && (
        <CardFooter>
            <Button className="w-full" onClick={handleHashing}>
                Issue ZK Credentials
            </Button>
        </CardFooter>
      )}
    </Card>
  );
}
