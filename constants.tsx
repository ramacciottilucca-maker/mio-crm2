
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  GitBranch, 
  Calendar, 
  Home, 
  BarChart3, 
  Mail, 
  Zap, 
  FileText, 
  Settings 
} from 'lucide-react';

export const STAGES: { value: string; label: string; color: string }[] = [
  { value: 'nuovo_lead', label: 'Nuovo Lead', color: 'bg-blue-100 text-blue-700 border-blue-200' },
  { value: 'primo_contatto', label: 'Primo Contatto', color: 'bg-indigo-100 text-indigo-700 border-indigo-200' },
  { value: 'sopralluogo_programmato', label: 'Sopralluogo', color: 'bg-purple-100 text-purple-700 border-purple-200' },
  { value: 'sopralluogo_effettuato', label: 'Audit Fatto', color: 'bg-pink-100 text-pink-700 border-pink-200' },
  { value: 'proposta_inviata', label: 'Proposta', color: 'bg-orange-100 text-orange-700 border-orange-200' },
  { value: 'negoziazione', label: 'Trattativa', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
  { value: 'contratto_firmato', label: 'Firmato', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  { value: 'perso', label: 'Perso', color: 'bg-slate-100 text-slate-700 border-slate-200' },
];

export const NAVIGATION = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Contatti', icon: Users, path: '/contacts' },
  { name: 'Pipeline', icon: GitBranch, path: '/pipeline' },
  { name: 'Sopralluoghi', icon: Calendar, path: '/inspections' },
  { name: 'Proprietà', icon: Home, path: '/properties' },
  { name: 'Analytics', icon: BarChart3, path: '/analytics' },
  { name: 'Templates', icon: Mail, path: '/templates' },
  { name: 'Automazioni', icon: Zap, path: '/automations' },
  { name: 'Report', icon: FileText, path: '/reports' },
  { name: 'Impostazioni', icon: Settings, path: '/settings' },
];
