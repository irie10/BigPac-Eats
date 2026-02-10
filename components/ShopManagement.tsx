

import React, { useState, useCallback } from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import { PlusCircleIcon, XMarkIcon, LocationDotIcon, BriefcaseIcon, BookOpenIcon } from './Icons'; // Reusing Briefcase for manager ID

// Define the interface for a Shop
interface Shop {
  id: string;
  name: string;
  location: string;
  managerId: string;
  latitude?: number;  // New optional field for latitude
  longitude?: number; // New optional field for longitude
}

interface ShopManagementProps {
  onBackToAdminDashboard: () => void;
}

const ShopManagement: React.FC<ShopManagementProps> = ({ onBackToAdminDashboard }) => {
  const { t } = useTranslation();
  const [shops, setShops] = useState<Shop[]>([]);
  const [newShopName, setNewShopName] = useState('');
  const [newShopLocation, setNewShopLocation] = useState('');
  const [newManagerId, setNewManagerId] = useState('');
  const [newShopLatitude, setNewShopLatitude] = useState<number | ''>(''); // State for latitude input
  const [newShopLongitude, setNewShopLongitude] = useState<number | ''>(''); // State for longitude input
  const [editingShopId, setEditingShopId] = useState<string | null>(null);

  const handleRegisterShop = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!newShopName.trim() || !newShopLocation.trim() || !newManagerId.trim()) {
      alert(t('allFieldsRequired'));
      return;
    }

    const shopData: Omit<Shop, 'id'> = {
      name: newShopName,
      location: newShopLocation,
      managerId: newManagerId,
      latitude: typeof newShopLatitude === 'number' ? newShopLatitude : undefined,
      longitude: typeof newShopLongitude === 'number' ? newShopLongitude : undefined,
    };

    if (editingShopId) {
      setShops(prevShops =>
        prevShops.map(shop =>
          shop.id === editingShopId
            ? { ...shop, ...shopData }
            : shop
        )
      );
      setEditingShopId(null);
      alert(t('shopUpdatedSuccessfully'));
    } else {
      const newShop: Shop = {
        id: `shop-${Date.now()}`,
        ...shopData,
      };
      setShops(prevShops => [...prevShops, newShop]);
      alert(t('shopRegisteredSuccessfully'));
    }

    setNewShopName('');
    setNewShopLocation('');
    setNewManagerId('');
    setNewShopLatitude('');
    setNewShopLongitude('');
  }, [newShopName, newShopLocation, newManagerId, newShopLatitude, newShopLongitude, editingShopId, t]);

  const handleEditShop = useCallback((shop: Shop) => {
    setNewShopName(shop.name);
    setNewShopLocation(shop.location);
    setNewManagerId(shop.managerId);
    setNewShopLatitude(shop.latitude ?? '');
    setNewShopLongitude(shop.longitude ?? '');
    setEditingShopId(shop.id);
  }, []);

  const handleRemoveShop = useCallback((shopId: string) => {
    if (window.confirm(t('confirmRemoveShop'))) {
      setShops(prevShops => prevShops.filter(shop => shop.id !== shopId));
      alert(t('shopRemovedSuccessfully'));
    }
  }, [t]);

  const handleGetLocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setNewShopLatitude(position.coords.latitude);
          setNewShopLongitude(position.coords.longitude);
        },
        (error) => {
          switch (error.code) {
            case error.PERMISSION_DENIED:
              alert(t('geolocationPermissionDenied'));
              break;
            case error.POSITION_UNAVAILABLE:
              alert(t('geolocationUnavailable'));
              break;
            case error.TIMEOUT:
              alert(t('geolocationRequestTimedOut'));
              break;
            default:
              alert(t('geolocationUnknownError'));
              break;
          }
        }
      );
    } else {
      alert(t('geolocationNotSupported'));
    }
  }, [t]);

  const handleViewMenu = useCallback((shopName: string) => {
    // In a real application, this would navigate to a specific menu interface
    // or load the menu for the given shop from a backend.
    alert(t('menuConnectedSuccessfully').replace('{shopName}', shopName));
  }, [t]);


  return (
    <div className="flex flex-col items-center py-8">
      <div className="bg-[#1F2937] p-8 rounded-xl shadow-lg w-full max-w-4xl border border-gray-700">
        <h2 className="text-4xl font-extrabold text-[#EF4444] mb-6 border-b-2 border-[#FACC15] pb-3">
          {t('shopManagement')}
        </h2>
        <p className="text-gray-300 mb-6">
          {t('shopManagementIntro')}
        </p>

        {/* Register/Edit Shop Form */}
        <section className="mb-8 p-6 bg-gray-800 rounded-lg shadow-md border border-gray-700">
          <h3 className="text-2xl font-bold text-gray-50 mb-4 border-b border-gray-600 pb-2">
            {editingShopId ? t('editShop') : t('registerNewShop')}
          </h3>
          <form onSubmit={handleRegisterShop} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="shop-name" className="block text-gray-300 text-sm font-semibold mb-2">{t('shopName')}</label>
              <input
                type="text"
                id="shop-name"
                value={newShopName}
                onChange={(e) => setNewShopName(e.target.value)}
                placeholder={t('enterShopName')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                aria-label={t('shopName')}
                required
              />
            </div>
            <div>
              <label htmlFor="shop-location" className="block text-gray-300 text-sm font-semibold mb-2">{t('shopLocation')}</label>
              <input
                type="text"
                id="shop-location"
                value={newShopLocation}
                onChange={(e) => setNewShopLocation(e.target.value)}
                placeholder={t('enterShopLocation')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                aria-label={t('shopLocation')}
                required
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="manager-id" className="block text-gray-300 text-sm font-semibold mb-2">{t('managerRegistrationId')}</label>
              <input
                type="text"
                id="manager-id"
                value={newManagerId}
                onChange={(e) => setNewManagerId(e.target.value)}
                placeholder={t('enterManagerId')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                aria-label={t('managerRegistrationId')}
                required
              />
            </div>
            {/* Latitude and Longitude Inputs */}
            <div className="relative">
              <label htmlFor="shop-latitude" className="block text-gray-300 text-sm font-semibold mb-2">{t('latitude')}</label>
              <input
                type="number"
                id="shop-latitude"
                value={newShopLatitude}
                onChange={(e) => setNewShopLatitude(e.target.value === '' ? '' : parseFloat(e.target.value))}
                placeholder={t('enterLatitude')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15] pr-12"
                aria-label={t('latitude')}
                step="any"
              />
              <button
                type="button"
                onClick={handleGetLocation}
                className="absolute right-2 top-[38px] text-gray-400 hover:text-[#FACC15] focus:outline-none focus:ring-2 focus:ring-[#FACC15] rounded-full p-1"
                aria-label={t('getCurrentLocation')}
                title={t('getCurrentLocation')}
              >
                <LocationDotIcon className="w-6 h-6" />
              </button>
            </div>
            <div>
              <label htmlFor="shop-longitude" className="block text-gray-300 text-sm font-semibold mb-2">{t('longitude')}</label>
              <input
                type="number"
                id="shop-longitude"
                value={newShopLongitude}
                onChange={(e) => setNewShopLongitude(e.target.value === '' ? '' : parseFloat(e.target.value))}
                placeholder={t('enterLongitude')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                aria-label={t('longitude')}
                step="any"
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-2 mt-4">
              <button
                type="submit"
                className="bg-[#EF4444] text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                aria-label={editingShopId ? t('updateShop') : t('registerShop')}
              >
                <PlusCircleIcon className="w-5 h-5" /> {editingShopId ? t('updateShop') : t('registerShop')}
              </button>
              {editingShopId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingShopId(null);
                    setNewShopName('');
                    setNewShopLocation('');
                    setNewManagerId('');
                    setNewShopLatitude('');
                    setNewShopLongitude('');
                  }}
                  className="bg-gray-600 text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400"
                  aria-label={t('cancelEdit')}
                >
                  <XMarkIcon className="w-5 h-5" /> {t('cancelEdit')}
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Registered Shops List */}
        <section aria-labelledby="registered-shops-heading">
          <h3 id="registered-shops-heading" className="text-2xl font-bold text-gray-50 mb-4 border-b border-gray-600 pb-2">
            {t('registeredShops')} ({shops.length})
          </h3>

          {shops.length === 0 ? (
            <p className="text-gray-400 text-center py-8">{t('noShopsRegistered')}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-gray-700 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-gray-600 text-left text-gray-200 uppercase text-sm">
                    <th scope="col" className="py-3 px-4">{t('shopName')}</th>
                    <th scope="col" className="py-3 px-4">{t('shopLocation')}</th>
                    <th scope="col" className="py-3 px-4">{t('managerRegistrationId')}</th>
                    <th scope="col" className="py-3 px-4">{t('latitude')} / {t('longitude')}</th>
                    <th scope="col" className="py-3 px-4 text-right">{t('actions')}</th>
                  </tr>
                </thead>
                <tbody className="text-gray-300 divide-y divide-gray-600">
                  {shops.map(shop => (
                    <tr key={shop.id} className="hover:bg-gray-600 transition-colors">
                      <td className="py-3 px-4 font-medium">{shop.name}</td>
                      <td className="py-3 px-4">{shop.location}</td>
                      <td className="py-3 px-4 font-mono text-sm">{shop.managerId}</td>
                      <td className="py-3 px-4 text-sm">
                        {shop.latitude ? shop.latitude.toFixed(4) : t('notAvailable')} / {shop.longitude ? shop.longitude.toFixed(4) : t('notAvailable')}
                      </td>
                      <td className="py-3 px-4 text-right flex justify-end gap-2">
                        <button
                          onClick={() => handleViewMenu(shop.name)}
                          className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold hover:bg-green-600 transition-colors flex items-center gap-1"
                          aria-label={`${t('viewMenu')} for ${shop.name}`}
                        >
                          <BookOpenIcon className="w-4 h-4" /> {t('viewMenu')}
                        </button>
                        <button
                          onClick={() => handleEditShop(shop)}
                          className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold hover:bg-blue-600 transition-colors"
                          aria-label={`${t('edit')} ${shop.name}`}
                        >
                          {t('edit')}
                        </button>
                        <button
                          onClick={() => handleRemoveShop(shop.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold hover:bg-red-600 transition-colors"
                          aria-label={`${t('remove')} ${shop.name}`}
                        >
                          {t('remove')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <button
          onClick={onBackToAdminDashboard}
          className="block w-full text-gray-400 hover:text-[#FACC15] mt-8 text-center font-semibold focus:outline-none focus:ring-2 focus:ring-[#FACC15] rounded-full py-2"
          aria-label={t('backToAdminDashboard')}
        >
          &larr; {t('backToAdminDashboard')}
        </button>
      </div>
    </div>
  );
};

export default ShopManagement;