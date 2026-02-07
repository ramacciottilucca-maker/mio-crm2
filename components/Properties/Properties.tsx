
import React from 'react';
import { 
  Home, 
  RefreshCw, 
  MapPin, 
  TrendingUp, 
  Star, 
  ExternalLink, 
  Users,
  Search,
  Plus
} from 'lucide-react';
import { Property } from '../../types';

const MOCK_PROPERTIES: Property[] = [
  {
    id: 'p-1',
    lodgify_id: '12345',
    lodgify_name: 'Villa Bellavista - Capri',
    address: 'Via Tragara 15, Capri',
    current_month_revenue: 12500,
    current_month_occupancy: 88,
    avg_night_price: 450,
    last_sync_at: '2023-11-16T03:00:00Z'
  },
  {
    id: 'p-2',
    lodgify_id: '67890',
    lodgify_name: 'Luxury Loft Milano Center',
    address: 'Via Brera 10, Milano',
    current_month_revenue: 4200,
    current_month_occupancy: 95,
    avg_night_price: 180,
    last_sync_at: '2023-11-16T03:00:00Z'
  },
  {
    id: 'p-3',
    lodgify_id: '54321',
    lodgify_name: 'Sea Front Apartment Alghero',
    address: 'Lungomare Valencia 5, Alghero',
    current_month_revenue: 2800,
    current_month_occupancy: 42,
    avg_night_price: 120,
    last_sync_at: '2023-11-16T03:00:00Z'
  }
];

// Fix: Use React.FC to allow 'key' prop when rendering in a list
const PropertyCard: React.FC<{ property: Property }> = ({ property }) => (
  <div className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
    <div className="flex items-start justify-between mb-4">
      <div className="h-12 w-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
        <Home className="h-6 w-6" />
      </div>
      <div className="flex flex-col items-end">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status Sync</span>
        <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
          OK - 2h fa
        </div>
      </div>
    </div>
    
    <h3 className="font-bold text-slate-900 text-lg mb-1 line-clamp-1">{property.lodgify_name}</h3>
    <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-6">
      <MapPin className="h-4 w-4" />
      <span className="truncate">{property.address}</span>
    </div>

    <div className="grid grid-cols-3 gap-4 mb-6">
       <div>
         <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Revenue Mese</p>
         <p className="text-sm font-black text-slate-900">€ {property.current_month_revenue.toLocaleString()}</p>
       </div>
       <div>
         <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Occupancy</p>
         <p className="text-sm font-black text-slate-900">{property.current_month_occupancy}%</p>
       </div>
       <div>
         <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">ADR</p>
         <p className="text-sm font-black text-slate-900">€ {property.avg_night_price}</p>
       </div>
    </div>

    <div className="flex items-center gap-2 pt-4 border-t border-slate-100">
       <button className="flex-1 bg-slate-900 text-white text-xs font-bold py-2.5 rounded-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
         Dettaglio Performance
       </button>
       <button className="p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500">
         <ExternalLink className="h-4 w-4" />
       </button>
    </div>
  </div>
);

const Properties: React.FC = () => {
  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Portfolio Proprietà</h1>
          <p className="text-slate-500">Monitora le performance delle tue case vacanza attive su Lodgify.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            <RefreshCw className="h-4 w-4" />
            Sync Lodgify
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 transition-colors">
            <Plus className="h-4 w-4" />
            Nuova Proprietà
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_PROPERTIES.map(p => (
          <PropertyCard key={p.id} property={p} />
        ))}
      </div>
      
      {/* Overview Analytics for Properties */}
      <div className="bg-slate-900 rounded-[2rem] p-8 text-white mt-12 overflow-hidden relative">
         <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
            <TrendingUp className="h-64 w-64 rotate-12" />
         </div>
         <div className="relative z-10 flex flex-col md:flex-row gap-12 justify-between">
           <div className="space-y-6 max-w-sm">
             <h3 className="text-3xl font-bold leading-tight">Ottimizza il tuo business con i dati.</h3>
             <p className="text-slate-400">Le nostre integrazioni IA analizzano i prezzi dei competitor ogni ora per suggerirti la tariffa perfetta.</p>
             <button className="bg-sky-500 text-white px-6 py-3 rounded-full font-bold hover:bg-sky-400 transition-all inline-flex items-center gap-2 shadow-lg shadow-sky-500/20">
               Attiva Smart Pricing
               <TrendingUp className="h-5 w-5" />
             </button>
           </div>
           
           <div className="grid grid-cols-2 gap-8 md:gap-16">
              <div>
                <p className="text-slate-400 text-sm mb-2 uppercase font-bold tracking-widest">Revenue YTD</p>
                <p className="text-4xl font-black">€ 342,800</p>
                <p className="text-emerald-400 text-xs font-bold mt-2 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" />
                  +18% vs 2022
                </p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-2 uppercase font-bold tracking-widest">Occupancy Media</p>
                <p className="text-4xl font-black">74.2%</p>
                <p className="text-slate-500 text-xs font-bold mt-2">Media di settore: 62%</p>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-2 uppercase font-bold tracking-widest">Rating Medio</p>
                <div className="flex items-center gap-2">
                  <p className="text-4xl font-black">4.92</p>
                  <Star className="h-6 w-6 text-amber-400 fill-amber-400" />
                </div>
              </div>
              <div>
                <p className="text-slate-400 text-sm mb-2 uppercase font-bold tracking-widest">Notti Vendute</p>
                <p className="text-4xl font-black">1,420</p>
              </div>
           </div>
         </div>
      </div>
    </div>
  );
};

export default Properties;
