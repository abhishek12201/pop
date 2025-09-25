
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Copy, Compass } from 'lucide-react';
import mockData from '@/lib/mock-data.json';
import type { Proof } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function TransparencyExplorerPage() {
  const proofs: Proof[] = mockData.proofs;
  const { toast } = useToast();

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Transparency Explorer</h1>
        <p className="text-muted-foreground">
          Browse public, privacy-preserving proofs of distribution.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filter Distributions</CardTitle>
          <CardDescription>
            Search for distributions by NGO or date range. (Filters are for
            demonstration only).
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Input placeholder="Search by transaction or proof hash..." />
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Filter by NGO..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ngo-1">SafeHarbor</SelectItem>
                <SelectItem value="ngo-2">AidFoundation</SelectItem>
              </SelectContent>
            </Select>
            <Input type="text" placeholder="Select a date range..." disabled />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Compass className="h-8 w-8 text-primary" />
            <div>
              <CardTitle>Recent Distributions</CardTitle>
              <CardDescription>
                Showing all simulated distribution proofs.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Proof Hash</TableHead>
                  <TableHead>Amount (USD)</TableHead>
                  <TableHead>Recipients</TableHead>
                  <TableHead>Distribution Tx</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {proofs.map(proof => (
                  <TableRow key={proof.id}>
                    <TableCell>
                      <Badge variant="secondary" className="font-mono">
                        {proof.hash}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      ${proof.amountUSD.toLocaleString()}
                    </TableCell>
                    <TableCell>{proof.recipients}</TableCell>
                    <TableCell className="font-mono text-xs">
                      {proof.distributionTx}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleCopy(proof.hash)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
