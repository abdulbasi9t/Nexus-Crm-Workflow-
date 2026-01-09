
export interface Lead {
  id: string;
  name: string;
  email: string;
  budget: string;
  workDetails: string;
  discoverCall: boolean;
  timestamp: number;
}

export interface ExternalLink {
  id: string;
  title: string;
  url: string;
}

export type BudgetOption = '< $1,000' | '$1,000 - $5,000' | '$5,000 - $10,000' | '$10,000+';

export const BUDGET_OPTIONS: BudgetOption[] = [
  '< $1,000',
  '$1,000 - $5,000',
  '$5,000 - $10,000',
  '$10,000+'
];
