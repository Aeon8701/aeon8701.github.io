export type StripeList<T> = {
  object: "list";
  data: T[];
  has_more: boolean;
};

export type StripeBalanceAmount = {
  amount: number;
  currency: string;
};

export type StripeBalance = {
  available: StripeBalanceAmount[];
  pending: StripeBalanceAmount[];
};

export type StripeCharge = {
  id: string;
  object?: string;
  amount?: number;
  amount_captured?: number;
  amount_refunded?: number;
  currency?: string;
  paid?: boolean;
  refunded?: boolean;
  status?: string;
  billing_details?: unknown;
  receipt_email?: unknown;
  customer?: unknown;
  payment_method_details?: unknown;
};

export type StripeBalanceTransaction = {
  id: string;
  amount?: number;
  currency?: string;
  fee?: number;
  net?: number;
  type?: string;
  reporting_category?: string;
  description?: string | null;
  source?: unknown;
  created?: number;
  available_on?: number;
  status?: string;
};

export type StripeBankAccount = {
  object?: string;
  bank_name?: string | null;
  last4?: string | null;
  routing_number?: string | null;
  account_holder_name?: string | null;
  fingerprint?: string | null;
};

export type StripeCard = {
  object?: string;
  brand?: string | null;
  last4?: string | null;
};

export type StripePayout = {
  id: string;
  amount?: number;
  currency?: string;
  status?: string;
  created?: number;
  arrival_date?: number;
  description?: string | null;
  metadata?: Record<string, string> | null;
  destination?: string | StripeBankAccount | StripeCard | null;
  type?: string;
};

export type PublicWithdrawal = {
  id: string;
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
  arrivalDate: string | null;
  destination: string;
  purpose: string | null;
  category: string | null;
};

export type PublicLedger = {
  currency: string;
  grossRaised: number;
  stripeFees: number;
  netRaised: number;
  contributionCount: number;
  balance: {
    available: number;
    pending: number;
    currency: string;
  };
  totalWithdrawn: number;
  withdrawals: PublicWithdrawal[];
  updatedAt: string;
};

export type LedgerSources = {
  charges: StripeCharge[];
  balanceTransactions: StripeBalanceTransaction[];
  payouts: StripePayout[];
  balance: StripeBalance;
  now?: Date;
};
