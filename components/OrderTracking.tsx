
import React, { useState, useEffect } from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import { 
  CheckCircleIcon, 
  MapPinIcon, 
  ShoppingBagIcon, 
  ArrowPathIcon, 
  MobilePhoneIcon,
  UtensilsIcon
} from './Icons';

interface OrderTrackingProps {
  onBackToMenu: () => void;
  orderItems: any[];
  deliveryType: 'pickup' | 'truckitDelivery';
  address?: string;
}

const OrderTracking: React.FC<OrderTrackingProps> = ({ onBackToMenu, orderItems, deliveryType, address }) => {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [eta, setEta] = useState(25);

  const steps = [
    { label: t('orderReceived'), icon: CheckCircleIcon },
    { label: t('orderPreparing'), icon: UtensilsIcon },
    { label: t('orderOutForDelivery'), icon: ShoppingBagIcon },
    { label: t('orderArrived'), icon: MapPinIcon },
  ];

  // Auto-progress simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
      setEta(prev => Math.max(0, prev - 5));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center py-8">
      <div className="bg-[#1F2937] p-8 rounded-2xl shadow-2xl w-full max-w-4xl border border-gray-700 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-red-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"></div>

        <h2 className="text-4xl font-black text-[#EF4444] mb-8 uppercase flex items-center gap-4">
          <MobilePhoneIcon className="w-10 h-10" />
          {t('trackingTitle')}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Progress */}
          <div className="space-y-10">
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-1 bg-gray-700 rounded-full"></div>
              <div 
                className="absolute left-6 top-0 w-1 bg-green-500 rounded-full transition-all duration-1000" 
                style={{ height: `${(step / (steps.length - 1)) * 100}%` }}
              ></div>
              
              <div className="space-y-12">
                {steps.map((s, i) => (
                  <div key={i} className="flex items-center gap-6 relative">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 border-4 transition-all duration-500 ${
                      i <= step ? 'bg-green-500 border-green-200 text-white scale-110' : 'bg-gray-800 border-gray-700 text-gray-500'
                    }`}>
                      <s.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className={`font-bold text-lg ${i <= step ? 'text-white' : 'text-gray-500'}`}>{s.label}</p>
                      {i === step && step < steps.length - 1 && (
                        <p className="text-xs text-green-400 font-black animate-pulse uppercase tracking-widest mt-1">Live Updates Active</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700">
                <div className="flex justify-between items-center mb-2">
                    <p className="text-gray-400 font-bold uppercase text-xs">{t('estimatedArrival')}</p>
                    <span className="text-[#FACC15] font-black text-2xl">{eta} {t('minutes')}</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div className="h-full bg-[#FACC15] w-2/3 animate-pulse"></div>
                </div>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700">
                <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-700 pb-2">{t('orderSummary')}</h3>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                    {orderItems.map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                            <span className="text-gray-300">{item.quantity}x {item.name}</span>
                            <span className="font-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    ))}
                </div>
            </div>

            {deliveryType === 'truckitDelivery' && (
                <div className="bg-gray-900/80 p-6 rounded-2xl border border-[#FACC15]/30">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center overflow-hidden border-2 border-gray-600">
                             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Rider" />
                        </div>
                        <div>
                            <p className="font-black text-white">{t('riderName')}</p>
                            <p className="text-xs text-[#FACC15] font-bold uppercase">{t('riderStatus')}</p>
                        </div>
                    </div>
                    <div className="bg-gray-800 p-4 rounded-xl text-sm italic text-gray-400 border border-gray-700">
                        "{address}"
                    </div>
                </div>
            )}

            <button 
                onClick={onBackToMenu}
                className="w-full bg-gray-700 py-4 rounded-xl font-black uppercase text-sm hover:bg-gray-600 transition-all border border-gray-600"
            >
                {t('backToMenu')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
