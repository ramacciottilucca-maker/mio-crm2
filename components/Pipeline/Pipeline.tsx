
import React from 'react';
import { STAGES } from '../../constants';
import { Contact, PipelineStage } from '../../types';
import { 
  MoreVertical, 
  Phone, 
  MessageSquare, 
  Mail, 
  User, 
  MapPin, 
  AlertCircle,
  ChevronRight
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

interface PipelineProps {
  contacts: Contact[];
  setContacts: React.Dispatch<React.SetStateAction<Contact[]>>;
  onUpdateStage: (id: string, stage: PipelineStage) => void;
}

const ContactCard: React.FC<{ contact: Contact, onUpdateStage: (id: string, stage: PipelineStage) => void }> = ({ contact, onUpdateStage }) => {
  const navigate = useNavigate();

  const handlePhone = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    window.location.href = `tel:${contact.phone}`;
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    const cleanPhone = contact.phone.replace(/\s+/g, '').replace('+', '');
    window.open(`https://wa.me/${cleanPhone}`, '_blank');
  };

  const handleStageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.preventDefault(); e.stopPropagation();
    onUpdateStage(contact.id, e.target.value as PipelineStage);
  };

  return (
    <div className="group relative bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all mb-3">
      <div className="flex justify-between items-start mb-2">
        <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
          contact.priority === 'alta' ? 'bg-rose-100 text-rose-700' :
          contact.priority === 'media' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
        }`}>
          {contact.priority}
        </div>
        <select 
          onChange={handleStageChange}
          value={contact.stage}
          className="text-[10px] font-bold bg-slate-50 border-none rounded p-1 text-slate-500 hover:text-sky-600 outline-none cursor-pointer"
        >
          {STAGES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>
      
      <Link to={`/contacts/${contact.id}`} className="block">
        <h4 className="font-bold text-slate-900 group-hover:text-sky-600 transition-colors">{contact.first_name} {contact.last_name}</h4>
        <div className="mt-2 flex items-start gap-2 text-xs text-slate-500">
          <MapPin className="h-3 w-3 mt-0.5 flex-shrink-0" />
          <span className="line-clamp-1">{contact.property_address}</span>
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <div className="h-6 w-6 rounded-full bg-sky-100 border border-white flex items-center justify-center text-[10px] font-bold text-sky-700">
            {contact.first_name.charAt(0)}{contact.last_name.charAt(0)}
          </div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full border border-sky-100">
            Score: {contact.lead_score}
          </div>
        </div>
      </Link>

      <div className="mt-3 flex items-center justify-around pt-3 border-t border-slate-100">
        <button onClick={handlePhone} className="text-slate-400 hover:text-emerald-500 p-1" title="Chiama"><Phone className="h-4 w-4" /></button>
        <button onClick={handleWhatsApp} className="text-slate-400 hover:text-sky-500 p-1" title="WhatsApp"><MessageSquare className="h-4 w-4" /></button>
        <button onClick={() => navigate(`/contacts/${contact.id}`)} className="text-slate-400 hover:text-indigo-500 p-1" title="Dettagli"><ChevronRight className="h-4 w-4" /></button>
      </div>
    </div>
  );
};

const Pipeline: React.FC<PipelineProps> = ({ contacts, onUpdateStage }) => {
  return (
    <div className="h-full flex flex-col gap-6 overflow-hidden">
      <div className="px-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Pipeline Vendite</h1>
        <p className="text-slate-500 text-sm">Monitora e gestisci l'avanzamento dei tuoi lead commerciali.</p>
      </div>

      <div className="flex-1 overflow-x-auto pb-6">
        <div className="flex h-full gap-4 min-w-max">
          {STAGES.map((stage) => {
            const stageContacts = contacts.filter(c => c.stage === stage.value);
            return (
              <div key={stage.value} className="flex flex-col w-72 bg-slate-100/40 rounded-2xl border border-slate-200 p-2 h-full">
                <div className="flex items-center justify-between px-3 py-3 mb-2">
                  <h3 className="font-bold text-xs uppercase tracking-widest text-slate-500">{stage.label}</h3>
                  <span className="bg-white border text-slate-600 text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
                    {stageContacts.length}
                  </span>
                </div>
                
                <div className="flex-1 overflow-y-auto space-y-1 px-1 custom-scrollbar">
                  {stageContacts.map(contact => (
                    <ContactCard key={contact.id} contact={contact} onUpdateStage={onUpdateStage} />
                  ))}
                  
                  {stageContacts.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-10 border-2 border-dashed border-slate-200 rounded-xl opacity-30">
                      <User className="h-8 w-8 text-slate-300" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Pipeline;
