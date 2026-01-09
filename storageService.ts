
import { Lead, ExternalLink } from './types';

const LEADS_KEY = 'nexus_crm_leads';
const LINKS_KEY = 'nexus_crm_links';

// Helper to simulate network latency for better UX feel (loading states)
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const generateId = () => Math.random().toString(36).substring(2, 11);

const safeParse = <T>(key: string, fallback: T): T => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (e) {
    console.error(`Error parsing localStorage key "${key}":`, e);
    return fallback;
  }
};

export const storageService = {
  // Leads Management
  getLeads: async (): Promise<Lead[]> => {
    await delay(300);
    const leads = safeParse<Lead[]>(LEADS_KEY, []);
    return leads.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
  },

  saveLead: async (lead: Omit<Lead, 'id' | 'timestamp'>): Promise<Lead> => {
    await delay(500);
    const leads = safeParse<Lead[]>(LEADS_KEY, []);
    
    const newLead: Lead = {
      ...lead,
      id: generateId(),
      timestamp: Date.now(),
    };
    
    leads.push(newLead);
    localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
    return newLead;
  },

  deleteLead: async (id: string): Promise<void> => {
    await delay(200);
    const leads = safeParse<Lead[]>(LEADS_KEY, []);
    const filtered = leads.filter(l => l.id !== id);
    localStorage.setItem(LEADS_KEY, JSON.stringify(filtered));
  },

  // External Links Management
  getLinks: async (): Promise<ExternalLink[]> => {
    await delay(200);
    return safeParse<ExternalLink[]>(LINKS_KEY, []);
  },

  saveLink: async (link: Omit<ExternalLink, 'id'>): Promise<ExternalLink> => {
    await delay(300);
    const links = safeParse<ExternalLink[]>(LINKS_KEY, []);
    
    const newLink: ExternalLink = {
      ...link,
      id: generateId(),
    };
    
    links.push(newLink);
    localStorage.setItem(LINKS_KEY, JSON.stringify(links));
    return newLink;
  },

  deleteLink: async (id: string): Promise<void> => {
    await delay(200);
    const links = safeParse<ExternalLink[]>(LINKS_KEY, []);
    const filtered = links.filter(l => l.id !== id);
    localStorage.setItem(LINKS_KEY, JSON.stringify(filtered));
  }
};
