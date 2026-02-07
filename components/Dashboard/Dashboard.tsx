
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  ArrowUpRight, 
  ArrowDownRight, 
  DollarSign, 
  Home, 
  Clock,
  ExternalLink
} from 'lucide-react';
// Added import for types
import { Contact } from '../../types';

// Define Props interface
interface DashboardProps {
  contacts: Contact[];
}

const mockPipelineData = [
  { name: 'Nuovo', value: 45 },
  { name: 'Contatto', value: 32 },
  { name: 'Sopralluogo', value: 18 },
  { name: 'Proposta', value: 12 },
  { name: 'Negoziazione', value: 7 },
  { name: 'Firmato', value: 5 },
];

const mockSourceData = [
  { name: 'Google Ads', value: 400, color: '#0ea5e9' },
  { name: 'Facebook', value: 300, color: '#6366f1' },
  { name: 'Referral', value: 200, color: '#10b981' },
  { name: 'Organic', value: 150, color: '#f59e0b' },
];

const mockTrendData = [
  { date: 'Gen', leads: 40, revenue: 2400 },
  { date: 'Feb', leads: 30, revenue: 1398 },
  { date: 'Mar', leads: 20, revenue: 9800 },
  { date: 'Apr', leads: 27, revenue: 3908 },
  { date: 'Mag', leads: 18, revenue: 4800 },
  { date: 'Giu', leads: 23, revenue: 3800 },
  { date: 'Lug', leads: 34, revenue: 4300 },
];

const StatCard = ({ title, value, change, trend, icon: Icon, color }: any) => (
  <div className="rounded-xl border bg-white p-6 shadow-sm transition-all hover:shadow-md">
    <div className="flex items-center justify-between">
      <div className={`rounded-lg p-2 ${color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
        {trend === 'up' ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
        {change}%
      </div>
    </div>
    <div className="mt-4">
      <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">{title}</h3>
      <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
    </div>
  </div>
);

// Updated component to accept contacts prop
const Dashboard: React.FC<DashboardProps> = ({ contacts }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard Benvenuto</h1>
          <p className="text-slate-500">Ecco cosa sta succedendo nel tuo business oggi.</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="rounded-lg border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-sky-500">
            <option>Ultimi 30 giorni</option>
            <option>Ultimo trimestre</option>
            <option>Anno corrente</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Nuovi Lead" value={contacts.length} change="12.5" trend="up" icon={Users} color="bg-blue-500" />
        <StatCard title="Revenue Pipeline" value="€ 45,200" change="8.2" trend="up" icon={DollarSign} color="bg-emerald-500" />
        <StatCard title="Proprietà Attive" value="38" change="2.4" trend="down" icon={Home} color="bg-indigo-500" />
        <StatCard title="Conversion Rate" value="14.2%" change="4.1" trend="up" icon={TrendingUp} color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Pipeline Chart */}
        <div className="lg:col-span-2 rounded-xl border bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Conversion Funnel</h3>
            <button className="text-sm text-sky-600 font-medium hover:underline">Vedi dettagli</button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockPipelineData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attention List */}
        <div className="rounded-xl border bg-white p-6 shadow-sm overflow-hidden flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Richiede Attenzione</h3>
            <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-medium text-rose-600">4 Task</span>
          </div>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-4 p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors group cursor-pointer">
                <div className="flex-shrink-0 mt-1">
                  <Clock className="h-5 w-5 text-amber-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900 line-clamp-1">Follow-up: Mario Rossi</p>
                  <p className="text-xs text-slate-500 mt-1">Scaduto da 2 giorni</p>
                </div>
                <ExternalLink className="h-4 w-4 text-slate-300 group-hover:text-sky-500" />
              </div>
            ))}
          </div>
          <button className="mt-4 w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
            Mostra tutti i task
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Source Distribution */}
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Lead per Canale</h3>
          <div className="flex items-center gap-8">
            <div className="h-[200px] w-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockSourceData}
                    innerRadius={60}
                    outerRadius={80}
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
            <div className="flex-1 space-y-3">
              {mockSourceData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-medium text-slate-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Revenue Trend */}
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-6">Performance Trend</h3>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockTrendData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
