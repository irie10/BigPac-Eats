
import React, { useState, useCallback } from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import {
  CheckCircleIcon,
  XMarkIcon,
  MobilePhoneIcon,
  ArrowPathIcon,
  PlusCircleIcon,
  CloudArrowUpIcon // Reusing CloudArrowUpIcon for publish/update action
} from './Icons';

// Define types for app store listings
type AppStatus = 'Draft' | 'In Review' | 'Published' | 'Rejected';

interface AppListing {
  version: string;
  status: AppStatus;
  lastUpdated: string; // ISO string or readable date
  description: string;
  releaseNotes: string;
}

interface AppStoreData {
  googlePlay: AppListing;
  appleAppStore: AppListing;
}

interface AppStoreManagementProps {
  onBackToAdminDashboard: () => void;
}

// --- AppListingFormModal Component ---
interface AppListingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (storeId: 'googlePlay' | 'appleAppStore', listing: AppListing) => void;
  storeId: 'googlePlay' | 'appleAppStore';
  initialListing: AppListing;
}

const AppListingFormModal: React.FC<AppListingFormModalProps> = ({ isOpen, onClose, onSave, storeId, initialListing }) => {
  const { t } = useTranslation();
  const [version, setVersion] = useState(initialListing.version);
  const [description, setDescription] = useState(initialListing.description);
  const [releaseNotes, setReleaseNotes] = useState(initialListing.releaseNotes);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!version.trim() || !description.trim()) {
      alert(t('fillAllRequiredFields'));
      return;
    }

    const updatedListing: AppListing = {
      version: version.trim(),
      description: description.trim(),
      releaseNotes: releaseNotes.trim(),
      status: 'In Review', // Automatically sets to 'In Review' upon submission
      lastUpdated: new Date().toISOString().split('T')[0], // Today's date
    };
    onSave(storeId, updatedListing);
    onClose();
  }, [version, description, releaseNotes, onSave, storeId, t, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1F2937] p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-700 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400 rounded-full p-1"
          aria-label={t('cancel')}
        >
          <XMarkIcon className="w-6 h-6" />
        </button>
        <h3 className="text-3xl font-extrabold text-[#EF4444] mb-6 border-b-2 border-[#FACC15] pb-3 text-center">
          {t('updateListing', { storeName: t(storeId) })}
        </h3>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          <div>
            <label htmlFor="app-version" className="block text-gray-300 text-sm font-semibold mb-2">{t('versionNumber')}</label>
            <input
              type="text"
              id="app-version"
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              placeholder={t('enterVersionNumber')}
              className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              required
            />
          </div>
          <div>
            <label htmlFor="app-description" className="block text-gray-300 text-sm font-semibold mb-2">{t('appDescription')}</label>
            <textarea
              id="app-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('enterAppDescription')}
              rows={3}
              className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              required
            ></textarea>
          </div>
          <div>
            <label htmlFor="release-notes" className="block text-gray-300 text-sm font-semibold mb-2">{t('releaseNotes')}</label>
            <textarea
              id="release-notes"
              value={releaseNotes}
              onChange={(e) => setReleaseNotes(e.target.value)}
              placeholder={t('enterReleaseNotes')}
              rows={3}
              className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            ></textarea>
          </div>

          <div className="flex justify-center gap-4 mt-6">
            <button
              type="submit"
              className="bg-[#EF4444] text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              aria-label={t('publishUpdate')}
            >
              <CloudArrowUpIcon className="w-5 h-5" /> {t('publishUpdate')}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-600 text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-gray-400"
              aria-label={t('cancel')}
            >
              <XMarkIcon className="w-5 h-5" /> {t('cancel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


// --- AppStoreManagement Component ---
const AppStoreManagement: React.FC<AppStoreManagementProps> = ({ onBackToAdminDashboard }) => {
  const { t } = useTranslation();

  const [appStoreData, setAppStoreData] = useState<AppStoreData>({
    googlePlay: {
      version: '1.0.0',
      status: 'Published',
      lastUpdated: '2024-01-15',
      description: t('enterAppDescription'),
      releaseNotes: t('enterReleaseNotes'),
    },
    appleAppStore: {
      version: '1.0.0',
      status: 'In Review',
      lastUpdated: '2024-01-20',
      description: t('enterAppDescription'),
      releaseNotes: t('enterReleaseNotes'),
    },
  });

  const [showModal, setShowModal] = useState(false);
  const [selectedStoreId, setSelectedStoreId] = useState<'googlePlay' | 'appleAppStore' | null>(null);

  const getStatusColor = useCallback((status: AppStatus) => {
    switch (status) {
      case 'Published': return 'text-green-400';
      case 'In Review': return 'text-yellow-400';
      case 'Draft': return 'text-gray-400';
      case 'Rejected': return 'text-red-400';
      default: return 'text-gray-400';
    }
  }, []);

  const handleManageListing = useCallback((storeId: 'googlePlay' | 'appleAppStore') => {
    setSelectedStoreId(storeId);
    setShowModal(true);
  }, []);

  const handleSaveListing = useCallback((storeId: 'googlePlay' | 'appleAppStore', updatedListing: AppListing) => {
    setAppStoreData(prev => ({
      ...prev,
      [storeId]: updatedListing,
    }));
    alert(t('listingUpdatedSuccessfully', { storeName: t(storeId) }));
    setShowModal(false);
  }, [t]);

  const handlePublishListing = useCallback((storeId: 'googlePlay' | 'appleAppStore') => {
    if (window.confirm(t('confirmPublish', { storeName: t(storeId) }))) {
      setAppStoreData(prev => ({
        ...prev,
        [storeId]: {
          ...prev[storeId],
          status: 'Published',
          lastUpdated: new Date().toISOString().split('T')[0],
        },
      }));
      alert(t('listingPublishedSuccessfully', { storeName: t(storeId) }));
    }
  }, [t]);

  const handleRevertToDraft = useCallback((storeId: 'googlePlay' | 'appleAppStore') => {
    if (window.confirm(t('confirmRevertToDraft', { storeName: t(storeId) }))) {
      setAppStoreData(prev => ({
        ...prev,
        [storeId]: {
          ...prev[storeId],
          status: 'Draft',
          lastUpdated: new Date().toISOString().split('T')[0],
        },
      }));
      alert(t('appStoreManagementIntro')); // Reusing for a generic message
    }
  }, [t]);


  return (
    <div className="flex flex-col items-center py-8">
      <div className="bg-[#1F2937] p-8 rounded-xl shadow-lg w-full max-w-4xl border border-gray-700">
        <h2 className="text-4xl font-extrabold text-[#EF4444] mb-6 border-b-2 border-[#FACC15] pb-3">
          {t('appStoreManagement')}
        </h2>
        <p className="text-gray-300 mb-6">
          {t('appStoreManagementIntro')}
        </p>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {['googlePlay', 'appleAppStore'].map(storeId => {
            const storeNameKey = storeId === 'googlePlay' ? 'googlePlayStore' : 'appleAppStore';
            const listing = appStoreData[storeId as keyof AppStoreData];

            return (
              <div key={storeId} className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700 flex flex-col justify-between">
                <div className="flex items-center gap-4 mb-4">
                  <MobilePhoneIcon className="w-10 h-10 text-[#FACC15]" />
                  <h3 className="text-2xl font-bold text-gray-50">{t(storeNameKey)}</h3>
                </div>
                <div className="text-gray-300 text-sm mb-4">
                  <p className="flex justify-between">
                    <span className="font-semibold">{t('appStatus')}:</span>
                    <span className={`${getStatusColor(listing.status)} font-bold`}>{t(listing.status.toLowerCase() as any)}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="font-semibold">{t('appVersion')}:</span>
                    <span>{listing.version}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="font-semibold">{t('lastUpdated')}:</span>
                    <span>{listing.lastUpdated}</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <button
                    onClick={() => handleManageListing(storeId as any)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-blue-600 transition-colors"
                    aria-label={t('manageListing')}
                  >
                    {t('manageListing')}
                  </button>
                  {listing.status === 'Draft' && (
                    <button
                      onClick={() => handlePublishListing(storeId as any)}
                      className="bg-green-500 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-green-600 transition-colors"
                      aria-label={t('publishUpdate')}
                    >
                      {t('publishUpdate')}
                    </button>
                  )}
                  {listing.status === 'Published' && (
                    <button
                      onClick={() => handleRevertToDraft(storeId as any)}
                      className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-red-600 transition-colors"
                      aria-label={t('revertToDraft')}
                    >
                      {t('revertToDraft')}
                    </button>
                  )}
                  <a
                    href={storeId === 'googlePlay' ? 'https://play.google.com/store/apps/details?id=your.app.id' : 'https://apps.apple.com/us/app/your-app-id/id1234567890'} // Simulated links
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-600 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-gray-700 transition-colors flex items-center justify-center gap-1"
                    aria-label={t('viewStoreListing')}
                  >
                    {t('viewStoreListing')}
                  </a>
                  <a
                    href={storeId === 'googlePlay' ? 'https://play.google.com/console' : 'https://appstoreconnect.apple.com/'} // Simulated developer console links
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-600 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-gray-700 transition-colors flex items-center justify-center gap-1"
                    aria-label={t('openConsole')}
                  >
                    {t('openConsole')}
                  </a>
                </div>
              </div>
            );
          })}
        </section>

        <button
          onClick={onBackToAdminDashboard}
          className="block w-full text-gray-400 hover:text-[#FACC15] mt-8 text-center font-semibold focus:outline-none focus:ring-2 focus:ring-[#FACC15] rounded-full py-2"
          aria-label={t('backToAdminDashboard')}
        >
          &larr; {t('backToAdminDashboard')}
        </button>
      </div>

      {showModal && selectedStoreId && (
        <AppListingFormModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSave={handleSaveListing}
          storeId={selectedStoreId}
          initialListing={appStoreData[selectedStoreId]}
        />
      )}
    </div>
  );
};

export default AppStoreManagement;
