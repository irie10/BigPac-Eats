
import React, { useState, useMemo, useCallback } from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import { BuildingStorefrontIcon, MapPinIcon, CheckCircleIcon, ArrowPathIcon, ShoppingCartIcon } from './Icons';
import { calculateDistance } from '../utils/locationUtils';

interface GroceryPartner {
  id: string;
  name: string;
  type: string;
  latitude: number;
  longitude: number;
  image: string;
}

const mockGroceryPartners: GroceryPartner[] = [
  { id: 'g1', name: 'Fresh Market Central', type: 'Wholesale / Organic', latitude: 34.055, longitude: -118.245, image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2070&auto=format&fit=crop' },
  { id: 'g2', name: 'Daily Depot', type: 'Supermarket Chain', latitude: 34.048, longitude: -118.240, image: 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?q=80&w=2070&auto=format&fit=crop' },
  { id: 'g3', name: 'Valley Veggies', type: 'Local Farm Partner', latitude: 34.060, longitude: -118.250, image: 'https://images.unsplash.com/photo-1488459711635-de27a1f0ef18?q=80&w=2070&auto=format&fit=crop' },
  { id: 'g4', name: 'The Protein Pit', type: 'Butcher / Meat Supply', latitude: 34.040, longitude: -118.235, image: 'https://images.unsplash.com/photo-1607623273573-747d87999d02?q=80&w=2070&auto=format&fit=crop' },
];

interface SupplyChainProps {
  onBackToMenu: () => void;
  vendorLat: number;
  vendorLng: number;
}

const SupplyChain: React.FC<SupplyChainProps> = ({ onBackToMenu, vendorLat, vendorLng }) => {
  const { t } = useTranslation();
  const [linkedStoreId, setLinkedStoreId] = useState<string | null>(null);
  const [isRequesting, setIsRequesting] = useState(false);

  const nearbyPartners = useMemo(() => {
    return mockGroceryPartners.map(partner => ({
      ...partner,
      distance: calculateDistance(vendorLat, vendorLng, partner.latitude, partner.longitude)
    })).sort((a, b) => a.distance - b.distance);
  }, [vendorLat, vendorLng]);

  const handleLink = (id: string) => {
    setLinkedStoreId(id);
    alert(t('accountConnectedSuccessfully', { gatewayName: mockGroceryPartners.find(p => p.id === id)?.name || '' }));
  };

  const handleRestock = useCallback((storeName: string) => {
    setIsRequesting(true);
    setTimeout(() => {
      setIsRequesting(false);
      alert(t('supplyRequestSent', { storeName }));
    }, 1500);
  }, [t]);

  return (
    <div className="flex flex-col items-center py-8">
      <div className="bg-[#1F2937] p-8 rounded-xl shadow-lg w-full max-w-5xl border border-gray-700">
        <h2 className="text-4xl font-extrabold text-[#EF4444] mb-6 border-b-2 border-[#FACC15] pb-3 uppercase flex items-center gap-4">
          <BuildingStorefrontIcon className="w-10 h-10" />
          {t('groceryConnector')}
        </h2>
        <p className="text-gray-300 mb-8 max-w-2xl">{t('groceryConnectorIntro')}</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Partners List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-bold text-[#FACC15] flex items-center gap-2 mb-4">
              <MapPinIcon className="w-5 h-5" /> {t('nearbyGroceries')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {nearbyPartners.map(partner => (
                <div key={partner.id} className={`bg-gray-800 rounded-xl overflow-hidden border transition-all ${linkedStoreId === partner.id ? 'border-[#FACC15] ring-2 ring-[#FACC15]/20' : 'border-gray-700'}`}>
                  <img src={partner.image} alt={partner.name} className="h-32 w-full object-cover" />
                  <div className="p-4">
                    <h4 className="font-bold text-lg">{partner.name}</h4>
                    <p className="text-gray-500 text-sm mb-2">{partner.type}</p>
                    <p className="text-xs font-semibold text-gray-400 mb-4 italic">
                      {t('distanceLabel', { distance: partner.distance.toFixed(1) })}
                    </p>
                    {linkedStoreId === partner.id ? (
                      <button className="w-full bg-green-600 text-white py-2 rounded-lg font-bold flex items-center justify-center gap-2">
                        <CheckCircleIcon className="w-5 h-5" /> {t('linked')}
                      </button>
                    ) : (
                      <button 
                        onClick={() => handleLink(partner.id)}
                        className="w-full bg-gray-700 hover:bg-gray-600 py-2 rounded-lg font-bold transition-colors"
                      >
                        {t('linkToStore')}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Restock Sidebar */}
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 h-fit">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <ShoppingCartIcon className="w-6 h-6 text-[#EF4444]" /> {t('requestSupplies')}
            </h3>
            
            {linkedStoreId ? (
              <div className="space-y-6">
                <div className="p-3 bg-gray-900/80 rounded-lg border border-gray-600 flex items-center gap-3">
                    <BuildingStorefrontIcon className="w-8 h-8 text-green-400" />
                    <div>
                        <p className="text-xs text-gray-500 font-bold uppercase">Active Partner</p>
                        <p className="font-bold text-[#FACC15]">{nearbyPartners.find(p => p.id === linkedStoreId)?.name}</p>
                    </div>
                </div>

                <div className="space-y-3">
                  {[
                    { key: 'essentialIngredients', count: '12 items' },
                    { key: 'freshProduce', count: '8 items' },
                    { key: 'meatAndDairy', count: '5 items' },
                    { key: 'dryGoods', count: '20 items' }
                  ].map(cat => (
                    <button key={cat.key} className="w-full flex justify-between items-center p-3 rounded-lg bg-gray-700 hover:bg-gray-600 border border-transparent hover:border-gray-500 transition-all text-sm group">
                      <span className="font-semibold text-gray-200">{t(cat.key)}</span>
                      <span className="text-xs text-gray-400 bg-gray-800 px-2 py-1 rounded group-hover:text-white">{cat.count}</span>
                    </button>
                  ))}
                </div>

                <button 
                  disabled={isRequesting}
                  onClick={() => handleRestock(nearbyPartners.find(p => p.id === linkedStoreId)?.name || '')}
                  className="w-full bg-[#EF4444] py-4 rounded-xl font-black uppercase text-sm tracking-widest hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                  {isRequesting ? <ArrowPathIcon className="w-5 h-5 animate-spin" /> : <ShoppingCartIcon className="w-5 h-5" />}
                  {isRequesting ? t('processingPayment') : 'Send Order'}
                </button>
              </div>
            ) : (
              <div className="text-center py-12">
                <BuildingStorefrontIcon className="w-12 h-12 mx-auto text-gray-600 mb-4 opacity-50" />
                <p className="text-gray-500 italic text-sm">{t('noNearbyPartners')}</p>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={onBackToMenu}
          className="mt-12 block w-full text-gray-500 hover:text-[#FACC15] text-center font-bold"
        >
          &larr; {t('backToMenu')}
        </button>
      </div>
    </div>
  );
};

export default SupplyChain;
