
import React, { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Phone, 
  Mail, 
  MessageSquare, 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  FileText, 
  Plus,
  MoreVertical,
  ExternalLink,
  ChevronRight,
  User,
  Activity as ActivityIcon,
  FileCode,
  Image as ImageIcon,
  File as FileIcon,
  Loader2
} from 'lucide-react';
import { STAGES } from '../../constants';
import { Contact, Activity } from '../../types';

// Define Props interface
interface ContactDetailProps {
  contacts: Contact[];
}

interface Document {
  id: string;
  name: string;
  type: string;
  url: string;
}

const MOCK_ACTIVITIES: Activity[] = [
  {
    id: 'a-1',
    contact_id: 'c-1',
    created_at: '2023-11-15T11:00:00Z',
    created_by: 'AB',
    type: 'chiamata',
    subject: 'Chiamata conoscitiva',
    description: 'Il cliente è molto interessato ad affittare la villa per i mesi estivi. Richiede preventivo dettagliato.',
    completed: true
  },
  {
    id: 'a-2',
    contact_id: 'c-1',
    created_at: '2023-11-15T15:30:00Z',
    created_by: 'AB',
    type: 'proposta_inviata',
    subject: 'Proposta commerciale inviata',
    description: 'Inviata proposta via email con stima di rendita annua di € 45.000.',
    completed: true
  }
];

const ContactDetail: React.FC<ContactDetailProps> = ({ contacts }) => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('timeline');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Gestione stato documenti
  const [documents, setDocuments] = useState<Document[]>([
    { id: '1', name: 'Visura_Catastale.pdf', type: 'application/pdf', url: '#' },
    { id: '2', name: 'Foto_Interne.zip', type: 'application/zip', url: '#' },
    { id: '3', name: 'Mandato_Gestione.docx', type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', url: '#' }
  ]);

  const contact = contacts.find(c => c.id === id);

  if (!contact) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-500">
        <User className="h-16 w-16 mb-4 opacity-20" />
        <h2 className="text-xl font-bold">Contatto non trovato</h2>
        <Link to="/contacts" className="mt-4 text-sky-600 font-bold hover:underline">Torna al Database</Link>
      </div>
    );
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      
      // Simuliamo un caricamento su Google Drive
      setTimeout(() => {
        const newDoc: Document = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          type: file.type,
          url: URL.createObjectURL(file)
        };
        setDocuments(prev => [newDoc, ...prev]);
        setIsUploading(false);
        // Reset input
        if (fileInputRef.current) fileInputRef.current.value = '';
      }, 1500);
    }
  };

  const openDocument = (doc: Document) => {
    if (doc.url === '#') {
      alert(`Simulazione: Apertura documento "${doc.name}" su Google Drive`);
    } else {
      window.open(doc.url, '_blank');
    }
  };

  const currentStage = STAGES.find(s => s.value === contact.stage);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Input File Nascosto */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
      />

      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/contacts" className="p-2 rounded-full hover:bg-slate-100 transition-colors">
            <ArrowLeft className="h-5 w-5 text-slate-500" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">{contact.first_name} {contact.last_name}</h1>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${currentStage?.color}`}>
                {currentStage?.label}
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
              <MapPin className="h-4 w-4" />
              {contact.property_address}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors">
            <Phone className="h-4 w-4" />
            Chiama
          </button>
          <button className="flex items-center gap-2 bg-sky-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-sky-700 transition-colors">
            <MessageSquare className="h-4 w-4" />
            WhatsApp
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Info Card */}
        <div className="space-y-6">
          <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
            <div className="p-6 border-b">
              <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-wider">Informazioni Contatto</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-slate-400 mt-1" />
                  <div>
                    <p className="text-xs text-slate-500">Email</p>
                    <p className="text-sm font-medium text-slate-900">{contact.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-slate-400 mt-1" />
                  <div>
                    <p className="text-xs text-slate-500">Telefono</p>
                    <p className="text-sm font-medium text-slate-900">{contact.phone}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-wider">Dettagli Proprietà</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-[10px] text-slate-500 uppercase font-bold">Tipo</p>
                  <p className="text-sm font-semibold text-slate-900">{contact.property_type}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <p className="text-[10px] text-slate-500 uppercase font-bold">Camere</p>
                  <p className="text-sm font-semibold text-slate-900">{contact.rooms}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sezione Documenti GDrive Funzionante */}
          <div className="bg-white border rounded-xl p-6 shadow-sm">
             <div className="flex items-center justify-between mb-4">
               <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider">Documenti GDrive</h3>
               <button className="text-sky-600 text-xs font-bold hover:underline">Vedi tutto</button>
             </div>
             <div className="space-y-3">
               {documents.map((doc) => (
                 <div 
                   key={doc.id} 
                   onClick={() => openDocument(doc)}
                   className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50 group cursor-pointer transition-all animate-in slide-in-from-top-2 duration-300"
                 >
                   <div className="flex items-center gap-3 overflow-hidden">
                     {doc.type.includes('image') ? <ImageIcon className="h-4 w-4 text-sky-500" /> :
                      doc.type.includes('pdf') ? <FileText className="h-4 w-4 text-rose-500" /> :
                      <FileIcon className="h-4 w-4 text-slate-400" />}
                     <span className="text-sm text-slate-700 truncate font-medium">{doc.name}</span>
                   </div>
                   <ExternalLink className="h-4 w-4 text-slate-300 group-hover:text-sky-600" />
                 </div>
               ))}
               
               {isUploading && (
                 <div className="flex items-center gap-3 p-3 rounded-lg border border-sky-100 bg-sky-50 animate-pulse">
                   <Loader2 className="h-4 w-4 text-sky-500 animate-spin" />
                   <span className="text-sm text-sky-700 font-medium">Caricamento su Drive...</span>
                 </div>
               )}

               <button 
                 onClick={handleUploadClick}
                 disabled={isUploading}
                 className="w-full mt-2 border-2 border-dashed border-slate-200 rounded-lg py-3 text-slate-400 hover:text-sky-600 hover:border-sky-300 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
               >
                 <Plus className="h-4 w-4 group-hover:scale-110 transition-transform" />
                 <span className="text-xs font-bold">Carica file</span>
               </button>
             </div>
          </div>
        </div>

        {/* Right Column: Timeline & Activities */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border rounded-xl overflow-hidden shadow-sm flex flex-col min-h-[500px]">
            <div className="flex items-center border-b px-6">
              <button 
                onClick={() => setActiveTab('timeline')}
                className={`py-4 px-4 text-sm font-semibold transition-all border-b-2 ${activeTab === 'timeline' ? 'border-sky-500 text-sky-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
              >
                Timeline Attività
              </button>
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="space-y-8 relative">
                <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-slate-100"></div>
                
                {MOCK_ACTIVITIES.map((activity) => (
                  <div key={activity.id} className="relative flex gap-6 group">
                    <div className={`z-10 h-10 w-10 rounded-full flex items-center justify-center border-4 border-white shadow-sm ${
                      activity.type === 'chiamata' ? 'bg-emerald-100 text-emerald-600' :
                      'bg-sky-100 text-sky-600'
                    }`}>
                      {activity.type === 'chiamata' ? <Phone className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="text-sm font-bold text-slate-900">{activity.subject}</h4>
                        <span className="text-[10px] text-slate-400">{new Date(activity.created_at).toLocaleString()}</span>
                      </div>
                      <p className="text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100">{activity.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetail;
