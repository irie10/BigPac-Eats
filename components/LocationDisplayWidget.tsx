
import React from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import { MapPinIcon, ArrowPathIcon, CheckCircleIcon, XMarkIcon } from './Icons';

interface LocationDisplayWidgetProps {
  userLatitude: number | null;
  userLongitude: number | null;
  isGettingLocation: boolean;
  locationError: string | null;
  handleGetLocation: () => void;
}

const LocationDisplayWidget: React.FC<LocationDisplayWidgetProps> = ({
  userLatitude,
  userLongitude,
  isGettingLocation,
  locationError,
  handleGetLocation,
}) => {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-md mb-8">
      <h3 className="text-xl font-bold text-[#FACC15] mb-3 flex items-center gap-2">
        <MapPinIcon className="w-6 h-6" /> {t('myCurrentLocation')}
      </h3>

      <div className="space-y-3">
        {isGettingLocation ? (
          <p className="flex items-center gap-2 text-gray-400 italic">
            <ArrowPathIcon className="w-5 h-5 animate-spin" /> {t('geolocationCalculating')}
          </p>
        ) : locationError ? (
          <p className="flex items-center gap-2 text-red-400 text-sm">
            <XMarkIcon className="w-5 h-5" /> {locationError}
          </p>
        ) : userLatitude && userLongitude ? (
          <div className="text-gray-300">
            <p className="flex items-center gap-2 text-sm">
              <CheckCircleIcon className="w-5 h-5 text-green-400" />
              {t('latitude')}: <span className="font-semibold">{userLatitude.toFixed(4)}</span>
            </p>
            <p className="flex items-center gap-2 text-sm mt-1">
              <CheckCircleIcon className="w-5 h-5 text-green-400" />
              {t('longitude')}: <span className="font-semibold">{userLongitude.toFixed(4)}</span>
            </p>
          </div>
        ) : (
          <p className="text-gray-400 italic text-sm">{t('locationNotAvailableYet')}</p>
        )}

        <button
          onClick={handleGetLocation}
          disabled={isGettingLocation}
          className="w-full bg-blue-600 text-white py-2 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          aria-label={t('findMyLocation')}
        >
          {isGettingLocation ? (
            <ArrowPathIcon className="w-5 h-5 animate-spin" />
          ) : (
            <MapPinIcon className="w-5 h-5" />
          )}
          {isGettingLocation ? t('geolocationCalculating') : t('findMyLocation')}
        </button>
      </div>
    </div>
  );
};

export default LocationDisplayWidget;
