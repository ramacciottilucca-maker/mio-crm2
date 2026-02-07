
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  MoreVertical, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronLeft,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { Contact } from '../../types';
import { STAGES } from '../../constants';

interface ContactsProps {
  contacts: Contact[];
}

const Contacts: React.FC<ContactsProps> = ({ contacts }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [exporting, setExporting] = useState(false);
  const navigate = useNavigate();

  const handleExport = () => {
    setExporting(true);
    setTimeout(() => {
      // Simula download CSV
      const headers = "Nome,Cognome,Email,Telefono,Indirizzo,Stage\n";
      const rows = contacts.map(c => `${c.first_name},${c.last_name},${c.email},${c.phone},${c.property_address},${c.stage}`).join("\n");
      const blob = new Blob([headers + rows], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `export-contatti-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      setExporting(false);
    }, 1000);
  };

  const filteredContacts = contacts.filter(contact => {
    const fullName = `${contact.first_name} ${contact.last_name}`.toLowerCase();
    const term = searchTerm.toLowerCase();
    return fullName.includes(term) || contact.email.toLowerCase().includes(term) || contact.property_address.toLowerCase().includes(term);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Database Contatti</h1>
          <p className="text-slate-500">Gestisci i lead e i proprietari del tuo portfolio.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleExport}
            disabled={exporting}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
          >
            {exporting ? <span className="animate-spin h-4 w-4 border-2 border-sky-600 border-t-transparent rounded-full" /> : <Download className="h-4 w-4" />}
            Esporta CSV
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 transition-all shadow-lg active:scale-95">
            <Plus className="h-4 w-4" />
            Aggiungi Manualmente
          </button>
        </div>
      </div>

      <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 border-b bg-slate-50/50 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Cerca per nome, email o indirizzo..." 
              className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-lg border bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 flex items-center gap-2">
              <Filter className="h-3.5 w-3.5" />
              Filtra
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b bg-slate-50/30 text-[10px] uppercase font-black text-slate-400 tracking-wider">
                <th className="px-6 py-4">Nome Contatto</th>
                <th className="px-6 py-4">Proprietà</th>
                <th className="px-6 py-4">Stage</th>
                <th className="px-6 py-4">Score</th>
                <th className="px-6 py-4">Azioni</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {filteredContacts.map((contact) => {
                const stage = STAGES.find(s => s.value === contact.stage);
                return (
                  <tr key={contact.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer" onClick={() => navigate(`/contacts/${contact.id}`)}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center border text-slate-500 font-bold text-xs">
                          {contact.first_name.charAt(0)}{contact.last_name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 group-hover:text-sky-600">{contact.first_name} {contact.last_name}</p>
                          <p className="text-xs text-slate-500">{contact.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                       <p className="text-slate-700 font-medium line-clamp-1">{contact.property_address}</p>
                       <p className="text-[10px] text-slate-400 font-bold uppercase">{contact.property_type}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${stage?.color}`}>
                        {stage?.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex items-center gap-2">
                         <div className="h-1.5 w-12 bg-slate-100 rounded-full overflow-hidden">
                           <div className={`h-full ${contact.lead_score > 70 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${contact.lead_score}%` }}></div>
                         </div>
                         <span className="font-bold text-slate-700 text-xs">{contact.lead_score}</span>
                       </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <button className="p-2 rounded-lg hover:bg-slate-200 text-slate-400 transition-colors">
                         <MoreVertical className="h-4 w-4" />
                       </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
