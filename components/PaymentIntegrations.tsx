
import React, { useState, useCallback, useEffect } from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import { PlusCircleIcon, XMarkIcon, CheckCircleIcon, CreditCardIcon, BriefcaseIcon } from './Icons'; // Reusing Briefcase for BigPac Central

// Define types for payment gateway accounts
interface PaymentAccount {
  name: string;
  id: string; // Unique ID for the connected account
  details: { [key: string]: string }; // e.g., apiKey, merchantId, clientId, clientSecret
}

interface PaymentIntegrationsProps {
  onBackToAdminDashboard: () => void;
}

// --- PaymentGatewayFormModal Component ---
interface PaymentGatewayFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (gatewayId: string, account: PaymentAccount) => void;
  gatewayId: 'stripe' | 'paypal' | 'adyen' | 'bigpacCentralAccount';
  initialAccount?: PaymentAccount;
}

const PaymentGatewayFormModal: React.FC<PaymentGatewayFormModalProps> = ({ isOpen, onClose, onSave, gatewayId, initialAccount }) => {
  const { t } = useTranslation();
  const [accountName, setAccountName] = useState(initialAccount?.name || '');
  const [apiKey, setApiKey] = useState(initialAccount?.details.apiKey || '');
  const [merchantId, setMerchantId] = useState(initialAccount?.details.merchantId || '');
  const [clientId, setClientId] = useState(initialAccount?.details.clientId || '');
  const [clientSecret, setClientSecret] = useState(initialAccount?.details.clientSecret || '');

  useEffect(() => {
    if (initialAccount) {
      setAccountName(initialAccount.name);
      setApiKey(initialAccount.details.apiKey || '');
      setMerchantId(initialAccount.details.merchantId || '');
      setClientId(initialAccount.details.clientId || '');
      setClientSecret(initialAccount.details.clientSecret || '');
    } else {
      setAccountName('');
      setApiKey('');
      setMerchantId('');
      setClientId('');
      setClientSecret('');
    }
  }, [initialAccount]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!accountName.trim()) {
      alert(t('fillAllRequiredFields'));
      return;
    }

    const details: { [key: string]: string } = {};
    if (apiKey.trim()) details.apiKey = apiKey.trim();
    if (merchantId.trim()) details.merchantId = merchantId.trim();
    if (clientId.trim()) details.clientId = clientId.trim();
    if (clientSecret.trim()) details.clientSecret = clientSecret.trim();

    // Basic validation for at least one detail (beyond just name)
    if (Object.keys(details).length === 0) {
      alert(t('fillAllRequiredFields')); // Or a more specific message
      return;
    }

    const newAccount: PaymentAccount = {
      name: accountName.trim(),
      id: initialAccount?.id || `acc-${Date.now()}`,
      details,
    };
    onSave(gatewayId, newAccount);
    onClose();
  }, [accountName, apiKey, merchantId, clientId, clientSecret, initialAccount, onSave, onClose, gatewayId, t]);

  if (!isOpen) return null;

  const getGatewaySpecificFields = () => {
    switch (gatewayId) {
      case 'stripe':
        return (
          <>
            <div>
              <label htmlFor="stripe-api-key" className="block text-gray-300 text-sm font-semibold mb-2">{t('apiKey')}</label>
              <input
                type="text"
                id="stripe-api-key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={t('enterApiKey')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                required
              />
            </div>
          </>
        );
      case 'paypal':
        return (
          <>
            <div>
              <label htmlFor="paypal-client-id" className="block text-gray-300 text-sm font-semibold mb-2">{t('clientId')}</label>
              <input
                type="text"
                id="paypal-client-id"
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
                placeholder={t('enterClientId')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                required
              />
            </div>
            <div>
              <label htmlFor="paypal-client-secret" className="block text-gray-300 text-sm font-semibold mb-2">{t('clientSecret')}</label>
              <input
                type="password" // Use password type for secrets
                id="paypal-client-secret"
                value={clientSecret}
                onChange={(e) => setClientSecret(e.target.value)}
                placeholder={t('enterClientSecret')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                required
              />
            </div>
          </>
        );
      case 'adyen':
        return (
          <>
            <div>
              <label htmlFor="adyen-merchant-id" className="block text-gray-300 text-sm font-semibold mb-2">{t('merchantId')}</label>
              <input
                type="text"
                id="adyen-merchant-id"
                value={merchantId}
                onChange={(e) => setMerchantId(e.target.value)}
                placeholder={t('enterMerchantId')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                required
              />
            </div>
            <div>
              <label htmlFor="adyen-api-key" className="block text-gray-300 text-sm font-semibold mb-2">{t('apiKey')}</label>
              <input
                type="text"
                id="adyen-api-key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={t('enterApiKey')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                required
              />
            </div>
          </>
        );
      case 'bigpacCentralAccount':
        return (
          <p className="text-gray-400 text-sm italic col-span-2">
            {t('bigpacCentralAccountDetailsInfo')} {/* Add a translation key for this */}
          </p>
        );
      default:
        return null;
    }
  };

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
          {initialAccount ? t('editAccount') : t('connectAccount', { gatewayName: t(gatewayId) })}
        </h3>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          <div>
            <label htmlFor="account-name" className="block text-gray-300 text-sm font-semibold mb-2">{t('accountName')}</label>
            <input
              type="text"
              id="account-name"
              value={accountName}
              onChange={(e) => setAccountName(e.target.value)}
              placeholder={t('enterAccountName')}
              className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              required
            />
          </div>
          {getGatewaySpecificFields()}

          <div className="flex justify-center gap-4 mt-6">
            <button
              type="submit"
              className="bg-[#EF4444] text-white px-6 py-3 rounded-full font-bold text-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              aria-label={t('saveChanges')}
            >
              <CheckCircleIcon className="w-5 h-5" /> {t('saveChanges')}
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

// --- PaymentIntegrations Component ---
const PaymentIntegrations: React.FC<PaymentIntegrationsProps> = ({ onBackToAdminDashboard }) => {
  const { t } = useTranslation();
  const [connectedAccounts, setConnectedAccounts] = useState<{ [gatewayId: string]: PaymentAccount | null }>({
    stripe: null,
    paypal: null,
    adyen: null,
    bigpacCentralAccount: null,
  });

  const [showModal, setShowModal] = useState(false);
  const [selectedGatewayId, setSelectedGatewayId] = useState<'stripe' | 'paypal' | 'adyen' | 'bigpacCentralAccount' | null>(null);
  const [editingAccount, setEditingAccount] = useState<PaymentAccount | undefined>(undefined);

  const handleAddAccountClick = useCallback((gatewayId: 'stripe' | 'paypal' | 'adyen' | 'bigpacCentralAccount') => {
    setSelectedGatewayId(gatewayId);
    setEditingAccount(connectedAccounts[gatewayId] || undefined); // Pre-fill if already connected
    setShowModal(true);
  }, [connectedAccounts]);

  const handleSaveAccount = useCallback((gatewayId: string, account: PaymentAccount) => {
    setConnectedAccounts(prev => ({ ...prev, [gatewayId]: account }));
    alert(t('accountConnectedSuccessfully', { gatewayName: t(gatewayId) }));
    setShowModal(false);
  }, [t]);

  const handleDisconnectAccount = useCallback((gatewayId: string) => {
    if (window.confirm(t('confirmDisconnectAccount', { gatewayName: t(gatewayId) }))) {
      setConnectedAccounts(prev => ({ ...prev, [gatewayId]: null }));
      alert(t('accountDisconnectedSuccessfully', { gatewayName: t(gatewayId) }));
    }
  }, [t]);

  const getGatewayIcon = (gatewayId: string) => {
    switch (gatewayId) {
      case 'stripe':
        return <CreditCardIcon className="w-10 h-10 text-indigo-400" />;
      case 'paypal':
        return <CreditCardIcon className="w-10 h-10 text-blue-400" />;
      case 'adyen':
        return <CreditCardIcon className="w-10 h-10 text-green-400" />;
      case 'bigpacCentralAccount':
        return <BriefcaseIcon className="w-10 h-10 text-[#FACC15]" />;
      default:
        return <CreditCardIcon className="w-10 h-10 text-gray-400" />;
    }
  };

  return (
    <div className="flex flex-col items-center py-8">
      <div className="bg-[#1F2937] p-8 rounded-xl shadow-lg w-full max-w-4xl border border-gray-700">
        <h2 className="text-4xl font-extrabold text-[#EF4444] mb-6 border-b-2 border-[#FACC15] pb-3">
          {t('paymentIntegrations')}
        </h2>
        <p className="text-gray-300 mb-6">
          {t('paymentIntegrationsIntro')}
        </p>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {['stripe', 'paypal', 'adyen', 'bigpacCentralAccount'].map(gatewayId => {
            const isConnected = !!connectedAccounts[gatewayId];
            const accountInfo = connectedAccounts[gatewayId];

            return (
              <div key={gatewayId} className="bg-gray-800 p-6 rounded-lg shadow-md border border-gray-700 flex flex-col justify-between">
                <div className="flex items-center gap-4 mb-4">
                  {getGatewayIcon(gatewayId)}
                  <h3 className="text-2xl font-bold text-gray-50">{t(gatewayId)}</h3>
                </div>
                {isConnected ? (
                  <>
                    <p className="text-green-400 font-semibold flex items-center gap-2 mb-2">
                      <CheckCircleIcon className="w-5 h-5" /> {t('connected')}
                    </p>
                    <p className="text-gray-300 text-sm mb-4">
                      {t('accountName')}: {accountInfo?.name}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAddAccountClick(gatewayId as any)} // Allow editing
                        className="bg-blue-500 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-blue-600 transition-colors"
                        aria-label={t('editAccount', { gatewayName: t(gatewayId) })}
                      >
                        {t('edit')}
                      </button>
                      <button
                        onClick={() => handleDisconnectAccount(gatewayId)}
                        className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-red-600 transition-colors"
                        aria-label={t('disconnectAccount', { gatewayName: t(gatewayId) })}
                      >
                        {t('disconnectAccount')}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-red-400 font-semibold flex items-center gap-2 mb-4">
                      <XMarkIcon className="w-5 h-5" /> {t('notConnected')}
                    </p>
                    <button
                      onClick={() => handleAddAccountClick(gatewayId as any)}
                      className="bg-green-500 text-white px-4 py-2 rounded-full font-semibold hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                      aria-label={t('addAccount', { gatewayName: t(gatewayId) })}
                    >
                      <PlusCircleIcon className="w-5 h-5" /> {t('addAccount')}
                    </button>
                  </>
                )}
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

      {showModal && selectedGatewayId && (
        <PaymentGatewayFormModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSave={handleSaveAccount}
          gatewayId={selectedGatewayId}
          initialAccount={editingAccount}
        />
      )}
    </div>
  );
};

export default PaymentIntegrations;
