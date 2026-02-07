
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import Dashboard from './components/Dashboard/Dashboard';
import Pipeline from './components/Pipeline/Pipeline';
import Contacts from './components/Contacts/Contacts';
import ContactDetail from './components/Contacts/ContactDetail';
import LandingPage from './components/Landing/LandingPage';
import Properties from './components/Properties/Properties';
import Analytics from './components/Analytics/Analytics';
import NewLeadModal from './components/Modals/NewLeadModal';
import { User, Contact, PipelineStage } from './types';
import { Settings, Mail, Zap, FileText, Calendar } from 'lucide-react';

const INITIAL_CONTACTS: Contact[] = [
  {
    id: 'c-1',
    first_name: 'Giulia',
    last_name: 'Verdi',
    email: 'giulia.verdi@email.it',
    phone: '+39 333 1234567',
    property_address: 'Via Dante 12, Milano',
    property_type: 'Appartamento',
    rooms: 3,
    sqm: 85,
    zone: 'Centro',
    source: 'Google Ads',
    stage: 'nuovo_lead',
    priority: 'alta',
    lead_score: 85,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
];

// Componente Placeholder per sezioni in sviluppo
const PlaceholderView = ({ title, icon: Icon }: { title: string, icon: any }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
    <div className="p-6 bg-slate-100 rounded-3xl mb-4">
      <Icon className="h-12 w-12" />
    </div>
    <h2 className="text-xl font-bold text-slate-900">{title}</h2>
    <p className="max-w-xs text-center mt-2 text-sm">Questa sezione è attualmente in fase di configurazione con i tuoi dati reali.</p>
  </div>
);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('property_crm_user');
    return saved ? JSON.parse(saved) : {
      id: 'u-1',
      email: 'admin@propertycrm.com',
      full_name: 'Alessandro Bianchi',
      role: 'admin',
      gmail_connected: true,
      avatar_url: 'https://picsum.photos/200/200?random=1'
    };
  });

  const [contacts, setContacts] = useState<Contact[]>(() => {
    const saved = localStorage.getItem('property_crm_contacts');
    return saved ? JSON.parse(saved) : INITIAL_CONTACTS;
  });

  const [isNewLeadModalOpen, setIsNewLeadModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('property_crm_contacts', JSON.stringify(contacts));
  }, [contacts]);

  const addLead = (leadData: any) => {
    const newContact: Contact = {
      id: `c-${Math.random().toString(36).substr(2, 9)}`,
      first_name: leadData.firstName,
      last_name: leadData.lastName,
      email: leadData.email,
      phone: leadData.phone,
      property_address: leadData.address,
      property_type: leadData.propertyType,
      rooms: parseInt(leadData.rooms),
      sqm: 0,
      zone: 'Da definire',
      source: leadData.source || 'Dashboard',
      stage: 'nuovo_lead',
      priority: 'media',
      lead_score: 50,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setContacts(prev => [newContact, ...prev]);
  };

  const updateContact = (id: string, updates: Partial<Contact>) => {
    setContacts(prev => prev.map(c => c.id === id ? { ...c, ...updates, updated_at: new Date().toISOString() } : c));
  };

  return (
    <HashRouter>
      <Routes>
        <Route path="/landing" element={<LandingPage onAddLead={(data) => addLead({...data, source: 'Landing Page'})} />} />
        
        <Route 
          path="/*" 
          element={
            user ? (
              <div className="flex h-screen bg-slate-50 overflow-hidden">
                <Sidebar user={user} />
                <div className="flex flex-1 flex-col overflow-hidden">
                  <Header 
                    user={user} 
                    onNewLeadClick={() => setIsNewLeadModalOpen(true)} 
                  />
                  <main className="flex-1 overflow-y-auto p-4 md:p-6">
                    <Routes>
                      <Route path="/" element={<Dashboard contacts={contacts} />} />
                      <Route path="/contacts" element={<Contacts contacts={contacts} />} />
                      <Route path="/contacts/:id" element={<ContactDetail contacts={contacts} />} />
                      <Route path="/pipeline" element={<Pipeline contacts={contacts} setContacts={setContacts} onUpdateStage={(id, stage) => updateContact(id, { stage })} />} />
                      <Route path="/properties" element={<Properties />} />
                      <Route path="/analytics" element={<Analytics />} />
                      
                      {/* Rotte Placeholder */}
                      <Route path="/inspections" element={<PlaceholderView title="Sopralluoghi" icon={Calendar} />} />
                      <Route path="/templates" element={<PlaceholderView title="Templates Email" icon={Mail} />} />
                      <Route path="/automations" element={<PlaceholderView title="Automazioni Workflow" icon={Zap} />} />
                      <Route path="/reports" element={<PlaceholderView title="Report Custom" icon={FileText} />} />
                      <Route path="/settings" element={<PlaceholderView title="Impostazioni Sistema" icon={Settings} />} />
                      
                      <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                  </main>
                </div>
                
                <NewLeadModal 
                  isOpen={isNewLeadModalOpen} 
                  onClose={() => setIsNewLeadModalOpen(false)} 
                  onSave={addLead}
                />
              </div>
            ) : (
              <Navigate to="/landing" />
            )
          } 
        />
      </Routes>
    </HashRouter>
  );
};

export default App;
