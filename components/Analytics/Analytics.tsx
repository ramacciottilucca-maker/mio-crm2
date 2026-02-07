
import React from 'react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, Cell, PieChart, Pie
} from 'recharts';
import { TrendingUp, Users, Calendar, DollarSign, Download, Filter } from 'lucide-react';

const mockMonthlyData = [
  { month: 'Gen', revenue: 45000, bookings: 120 },
  { month: 'Feb', revenue: 52000, bookings: 145 },
  { month: 'Mar', revenue: 48000, bookings: 132 },
  { month: 'Apr', revenue: 61000, bookings: 168 },
  { month: 'Mag', revenue: 75000, bookings: 190 },
  { month: 'Giu', revenue: 98000, bookings: 240 },
  { month: 'Lug', revenue: 120000, bookings: 310 },
];

const mockSourceData = [
  { name: 'Airbnb', value: 45, color: '#FF5A5F' },
  { name: 'Booking.com', value: 35, color: '#003580' },
  { name: 'Sito Diretto', value: 15, color: '#0EA5E9' },
  { name: 'Expedia', value: 5, color: '#D32F2F' },
];

const Analytics: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Analytics & Insights</h1>
          <p className="text-slate-500">Monitora l'andamento del tuo business e scopri i driver di crescita.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
            <Filter className="h-4 w-4" />
            Filtra per Area
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition-colors">
            <Download className="h-4 w-4" />
            Scarica Report PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {[
           { label: 'Revenue Lordo', value: '€ 142.4k', icon: DollarSign, trend: '+12%' },
           { label: 'Occupancy Rate', value: '78%', icon: TrendingUp, trend: '+5%' },
           { label: 'Check-ins', value: '342', icon: Users, trend: '+8%' },
           { label: 'Notti Vendute', value: '1.2k', icon: Calendar, trend: '+15%' },
         ].map((stat, i) => (
           <div key={i} className="bg-white p-6 rounded-2xl border shadow-sm">
             <div className="flex justify-between items-start mb-4">
                <div className="h-10 w-10 bg-slate-50 text-slate-400 rounded-lg flex items-center justify-center">
                   <stat.icon className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-emerald-500">{stat.trend}</span>
             </div>
             <p className="text-xs text-slate-400 uppercase font-black tracking-widest">{stat.label}</p>
             <p className="text-2xl font-black text-slate-900 mt-1">{stat.value}</p>
           </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white border rounded-[2rem] p-8 shadow-sm">
            <h3 className="text-xl font-bold mb-8">Trend Revenue Mensile</h3>
            <div className="h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockMonthlyData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
         </div>

         <div className="bg-white border rounded-[2rem] p-8 shadow-sm">
            <h3 className="text-xl font-bold mb-8">Canali di Acquisizione</h3>
            <div className="flex flex-col md:flex-row items-center gap-8">
               <div className="h-[300px] w-full md:w-1/2">
                 <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                     <Pie
                       data={mockSourceData}
                       innerRadius={80}
                       outerRadius={100}
                       paddingAngle={5}
                       dataKey="value"
                     >
                       {mockSourceData.map((entry, index) => (
                         <Cell key={`cell-${index}`} fill={entry.color} />
                       ))}
                     </Pie>
                     <Tooltip />
                   </PieChart>
                 </ResponsiveContainer>
               </div>
               <div className="w-full md:w-1/2 space-y-4">
                  {mockSourceData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                          <span className="text-sm font-bold text-slate-700">{item.name}</span>
                       </div>
                       <span className="text-sm text-slate-400 font-medium">{item.value}%</span>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Analytics;
