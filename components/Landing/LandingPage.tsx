
import React, { useState } from 'react';
import { 
  Building2, 
  CheckCircle, 
  ArrowRight, 
  MapPin, 
  Home, 
  Phone, 
  TrendingUp,
  Star,
  Users
} from 'lucide-react';

interface LandingPageProps {
  onAddLead?: (data: any) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onAddLead }) => {
  const [step, setStep] = useState(1);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    propertyType: 'Appartamento',
    rooms: '2'
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAddLead) {
      onAddLead(formData);
    }
    setFormSubmitted(true);
  };

  if (formSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-white p-12 rounded-3xl shadow-xl max-w-lg w-full animate-in zoom-in duration-300">
          <div className="h-20 w-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-12 w-12" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Richiesta Ricevuta!</h1>
          <p className="text-slate-600 mb-8 text-lg">Grazie {formData.firstName}. Un nostro Property Manager analizzerà i tuoi dati e ti contatterà entro 24 ore per una valutazione gratuita.</p>
          <button 
            onClick={() => window.location.href = '#/'}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all shadow-lg"
          >
            Accedi alla Dashboard Prova
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-sky-100 selection:text-sky-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Building2 className="h-8 w-8 text-sky-600" />
          <span className="text-2xl font-black tracking-tighter">PROPRIETÀ<span className="text-sky-600">CRM</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-bold text-slate-600 hover:text-sky-600">Servizi</a>
          <a href="#" className="text-sm font-bold text-slate-600 hover:text-sky-600">Case Study</a>
          <a href="#" className="text-sm font-bold text-slate-600 hover:text-sky-600">Prezzi</a>
          <button 
             onClick={() => window.location.href = '#/'}
             className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-all"
          >
            Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-16 md:py-24 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 bg-sky-50 text-sky-700 px-4 py-1.5 rounded-full text-sm font-bold">
            <Star className="h-4 w-4 fill-sky-700" />
            Votata migliore agenzia property management 2023
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1]">
            Trasforma il tuo immobile in una <span className="text-sky-600">rendita passiva.</span>
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed max-w-xl">
            Ci occupiamo di tutto noi: dal marketing alle pulizie, dai check-in alla burocrazia. Massimizza i tuoi guadagni con gli affitti brevi senza pensieri.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle className="h-5 w-5" />
              </div>
              <span className="font-semibold text-slate-700">Valutazione Gratuita</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle className="h-5 w-5" />
              </div>
              <span className="font-semibold text-slate-700">Pagamenti Mensili Certi</span>
            </div>
          </div>
        </div>

        {/* Lead Form */}
        <div className="bg-slate-50 p-1 rounded-[2.5rem] shadow-2xl">
          <div className="bg-white p-8 md:p-10 rounded-[2.2rem]">
            <h2 className="text-2xl font-bold mb-2">Inizia ora</h2>
            <p className="text-slate-500 mb-8">Compila il form per scoprire quanto potresti guadagnare.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in duration-500">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-slate-400">Nome</label>
                      <input 
                        type="text" required
                        value={formData.firstName}
                        onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                        className="w-full bg-slate-50 border-transparent rounded-xl p-4 focus:bg-white focus:ring-2 focus:ring-sky-500 transition-all outline-none border"
                        placeholder="Mario"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-slate-400">Cognome</label>
                      <input 
                        type="text" required
                        value={formData.lastName}
                        onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                        className="w-full bg-slate-50 border-transparent rounded-xl p-4 focus:bg-white focus:ring-2 focus:ring-sky-500 transition-all outline-none border"
                        placeholder="Rossi"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400">Email</label>
                    <input 
                      type="email" required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-slate-50 border-transparent rounded-xl p-4 focus:bg-white focus:ring-2 focus:ring-sky-500 transition-all outline-none border"
                      placeholder="mario.rossi@email.it"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400">Cellulare</label>
                    <input 
                      type="tel" required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-slate-50 border-transparent rounded-xl p-4 focus:bg-white focus:ring-2 focus:ring-sky-500 transition-all outline-none border"
                      placeholder="+39 333..."
                    />
                  </div>
                  <button 
                    type="button"
                    onClick={nextStep}
                    disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone}
                    className="w-full bg-sky-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-sky-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    Continua
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4 animate-in slide-in-from-right duration-500">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400">Indirizzo Proprietà</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
                      <input 
                        type="text" required
                        value={formData.address}
                        onChange={(e) => setFormData({...formData, address: e.target.value})}
                        className="w-full bg-slate-50 border-transparent rounded-xl py-4 pl-12 pr-4 focus:bg-white focus:ring-2 focus:ring-sky-500 transition-all outline-none border"
                        placeholder="Via Roma 1, Milano"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-slate-400">Tipo Immobile</label>
                      <select 
                        value={formData.propertyType}
                        onChange={(e) => setFormData({...formData, propertyType: e.target.value})}
                        className="w-full bg-slate-50 border-transparent rounded-xl p-4 focus:bg-white focus:ring-2 focus:ring-sky-500 transition-all outline-none border appearance-none"
                      >
                        <option>Appartamento</option>
                        <option>Villa</option>
                        <option>Attico</option>
                        <option>Loft</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase text-slate-400">N. Camere</label>
                      <input 
                        type="number"
                        value={formData.rooms}
                        onChange={(e) => setFormData({...formData, rooms: e.target.value})}
                        className="w-full bg-slate-50 border-transparent rounded-xl p-4 focus:bg-white focus:ring-2 focus:ring-sky-500 transition-all outline-none border"
                        min="1"
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button 
                      type="button"
                      onClick={prevStep}
                      className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all"
                    >
                      Indietro
                    </button>
                    <button 
                      type="submit"
                      className="flex-[2] bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                    >
                      Invia Richiesta
                      <ArrowRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40">
           <div className="flex items-center gap-2 text-2xl font-bold grayscale">Lodgify</div>
           <div className="flex items-center gap-2 text-2xl font-bold grayscale">Airbnb</div>
           <div className="flex items-center gap-2 text-2xl font-bold grayscale">Booking.com</div>
           <div className="flex items-center gap-2 text-2xl font-bold grayscale">Expedia</div>
        </div>
      </section>

      {/* Features Section - Reduced for brevity */}
    </div>
  );
};

export default LandingPage;
