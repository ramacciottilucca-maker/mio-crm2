
export type UserRole = 'admin' | 'property_manager' | 'marketing';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  gmail_connected: boolean;
}

export type PipelineStage = 
  | 'nuovo_lead' 
  | 'primo_contatto' 
  | 'sopralluogo_programmato' 
  | 'sopralluogo_effettuato' 
  | 'proposta_inviata' 
  | 'negoziazione' 
  | 'contratto_firmato' 
  | 'perso';

export type Priority = 'alta' | 'media' | 'bassa';

export interface Contact {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  property_address: string;
  property_type: string;
  rooms: number;
  sqm: number;
  zone: string;
  source: string;
  stage: PipelineStage;
  priority: Priority;
  lead_score: number;
  assigned_to?: string;
  created_at: string;
  updated_at: string;
  notes?: string;
  next_follow_up_date?: string;
}

export interface Activity {
  id: string;
  contact_id: string;
  created_at: string;
  created_by: string;
  type: 'email' | 'chiamata' | 'whatsapp' | 'sopralluogo' | 'nota' | 'proposta_inviata' | 'contratto_firmato';
  subject: string;
  description: string;
  completed: boolean;
}

export interface Property {
  id: string;
  lodgify_id: string;
  lodgify_name: string;
  address: string;
  current_month_revenue: number;
  current_month_occupancy: number;
  avg_night_price: number;
  last_sync_at: string;
}
