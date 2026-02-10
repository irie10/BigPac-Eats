
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { useTranslation } from '../../contexts/TranslationContext';
import { PlusCircleIcon, UtensilsIcon, CheckCircleIcon, XMarkIcon, ShoppingBagIcon } from './Icons';
import { MenuItem } from '../App';

type OrderStatus = 'New' | 'Preparing' | 'Ready' | 'Picked Up';

interface FestivalOrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface FestivalOrder {
  id: string;
  customerName: string;
  items: FestivalOrderItem[];
  total: number;
  status: OrderStatus;
  timestamp: number;
}

const activeFestivals = [
  { id: 'glasto', name: 'Glastonbury Festival', city: 'Pilton, UK' },
  { id: 'coachella', name: 'Coachella Valley Music & Arts', city: 'Indio, CA' },
  { id: 'tomorrow', name: 'Tomorrowland', city: 'Boom, Belgium' },
  { id: 'sxsw', name: 'SXSW Food Expo', city: 'Austin, TX' },
  { id: 'burning', name: 'Burning Man (Center Camp)', city: 'Black Rock City' },
  { id: 'lolla', name: 'Lollapalooza', city: 'Chicago, IL' },
];

interface StreetFestivalOrderPortalProps {
  onBackToMenu: () => void;
  menuItems: MenuItem[];
}

const StreetFestivalOrderPortal: React.FC<StreetFestivalOrderPortalProps> = ({ onBackToMenu, menuItems }) => {
  const { t } = useTranslation();
  const [orders, setOrders] = useState<FestivalOrder[]>([]);
  const [nextOrderId, setNextOrderId] = useState(1);
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'All'>('All');
  const [selectedEventId, setSelectedEventId] = useState(activeFestivals[0].id);

  const currentEvent = useMemo(() => activeFestivals.find(f => f.id === selectedEventId) || activeFestivals[0], [selectedEventId]);

  const stats = useMemo(() => ({
    new: orders.filter(o => o.status === 'New').length,
    prep: orders.filter(o => o.status === 'Preparing').length,
    ready: orders.filter(o => o.status === 'Ready').length,
  }), [orders]);

  const simulateOrder = useCallback(() => {
    if (!menuItems.length) return;
    const customer = `Festival Fan #${Math.floor(Math.random() * 9999)}`;
    const numItems = Math.floor(Math.random() * 3) + 1;
    const selected: FestivalOrderItem[] = [];
    let total = 0;
    
    for (let i = 0; i < numItems; i++) {
      const item = menuItems[Math.floor(Math.random() * menuItems.length)];
      selected.push({ name: item.name, quantity: 1, price: item.price });
      total += item.price;
    }

    const order: FestivalOrder = {
      id: `EVT-${nextOrderId.toString().padStart(4, '0')}`,
      customerName: customer,
      items: selected,
      total,
      status: 'New',
      timestamp: Date.now(),
    };

    setOrders(prev => [...prev, order]);
    setNextOrderId(prev => prev + 1);
  }, [nextOrderId, menuItems]);

  const updateStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o).filter(o => o.status !== 'Picked Up'));
  };

  const filteredOrders = useMemo(() => filterStatus === 'All' ? orders : orders.filter(o => o.status === filterStatus), [orders, filterStatus]);

  return (
    <div className="flex flex-col items-center py-8">
      <div className="bg-[#1F2937] p-8 rounded-xl shadow-lg w-full max-w-5xl border border-gray-700">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-gray-700 pb-6">
            <div>
                <h2 className="text-3xl font-black text-[#EF4444] uppercase flex items-center gap-3">
                    <ShoppingBagIcon className="w-10 h-10" /> Event Order Portal
                </h2>
                <div className="flex items-center gap-2 mt-2">
                    <span className="bg-green-500 h-2 w-2 rounded-full animate-pulse"></span>
                    <span className="text-gray-400 font-bold uppercase text-xs tracking-widest">Live Event Mode</span>
                </div>
            </div>

            <div className="w-full md:w-auto">
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Active Festival Location</label>
                <select 
                    value={selectedEventId} 
                    onChange={(e) => {
                        setSelectedEventId(e.target.value);
                        setOrders([]); // Clear local queue when changing events for realism
                    }}
                    className="bg-gray-800 text-[#FACC15] font-black border border-gray-600 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-[#EF4444]"
                >
                    {activeFestivals.map(f => (
                        <option key={f.id} value={f.id}>{f.name} - {f.city}</option>
                    ))}
                </select>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <p className="text-blue-400 font-bold uppercase text-xs">New Orders</p>
            <p className="text-4xl font-black mt-1">{stats.new}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <p className="text-yellow-400 font-bold uppercase text-xs">Preparing</p>
            <p className="text-4xl font-black mt-1">{stats.prep}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 text-center">
            <p className="text-green-400 font-bold uppercase text-xs">Ready</p>
            <p className="text-4xl font-black mt-1">{stats.ready}</p>
          </div>
        </div>

        <button onClick={simulateOrder} className="w-full bg-[#EF4444] py-4 rounded-xl font-black uppercase tracking-tighter text-xl mb-12 hover:scale-[1.01] transition-all">
            Simulate Incoming Order @ {currentEvent.name}
        </button>

        <div className="flex gap-2 mb-6">
            {['All', 'New', 'Preparing', 'Ready'].map(s => (
                <button key={s} onClick={() => setFilterStatus(s as any)} className={`flex-1 py-2 rounded-lg font-bold text-sm border ${filterStatus === s ? 'bg-white text-black border-white' : 'border-gray-700 text-gray-500'}`}>
                    {s}
                </button>
            ))}
        </div>

        <div className="space-y-4">
            {filteredOrders.length === 0 ? <p className="text-center text-gray-600 italic py-12">No orders in queue...</p> : (
                filteredOrders.map(o => (
                    <div key={o.id} className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-black bg-gray-700 px-2 py-0.5 rounded text-gray-400 uppercase tracking-tighter">{o.id}</span>
                                <h4 className="font-bold text-lg">{o.customerName}</h4>
                            </div>
                            <p className="text-gray-500 text-sm">{o.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}</p>
                        </div>
                        <div className="flex gap-2 w-full md:w-auto">
                            {o.status === 'New' && <button onClick={() => updateStatus(o.id, 'Preparing')} className="flex-1 md:w-32 bg-yellow-600 py-2 rounded-lg font-bold text-sm uppercase">Prepare</button>}
                            {o.status === 'Preparing' && <button onClick={() => updateStatus(o.id, 'Ready')} className="flex-1 md:w-32 bg-green-600 py-2 rounded-lg font-bold text-sm uppercase">Complete</button>}
                            {o.status === 'Ready' && <button onClick={() => updateStatus(o.id, 'Picked Up')} className="flex-1 md:w-32 bg-gray-600 py-2 rounded-lg font-bold text-sm uppercase">Pick Up</button>}
                        </div>
                    </div>
                ))
            )}
        </div>

        <button onClick={onBackToMenu} className="mt-12 block w-full text-gray-600 hover:text-white text-center font-bold">
          &larr; Back to Vendor Terminal
        </button>
      </div>
    </div>
  );
};

export default StreetFestivalOrderPortal;
