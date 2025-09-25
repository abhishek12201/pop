export interface AppStats {
  totalDonatedUSD: number;
  totalDistributedUSD: number;
  recipientsHelped: number;
  ngosOnboarded: number;
}

export interface Donation {
  id: string;
  date: string;
  amountUSD: number;
  currency: 'BTC' | 'USDC';
  status: 'Distributed' | 'Pending';
  tx: string;
  recipients: number;
  proof: string | null;
}

export interface NGO {
  id: string;
  name: string;
  country: string;
  verified: boolean;
  fundsReceivedUSD: number;
}

export interface RecipientSample {
  uid: string;
  hashed: string;
  group: string;
  credentialId: string;
}

export interface Proof {
  id: string;
  hash: string;
  distributionTx: string;
  amountUSD: number;
  recipients: number;
}

export interface MockData {
  stats: AppStats;
  donations: Donation[];
  ngos: NGO[];
  recipients_sample: RecipientSample[];
  proofs: Proof[];
}
