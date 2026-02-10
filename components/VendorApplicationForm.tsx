
import React, { useState, useCallback, useMemo } from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import { BriefcaseIcon, CheckCircleIcon, XMarkIcon } from './Icons';

interface VendorApplicationFormProps {
  onBackToVendorDashboard: () => void;
}

const VendorApplicationForm: React.FC<VendorApplicationFormProps> = ({ onBackToVendorDashboard }) => {
  const { t } = useTranslation();

  // Form states
  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [preferredVendorType, setPreferredVendorType] = useState('');
  const [message, setMessage] = useState('');

  const vendorTypes = useMemo(() => [
    { id: 'foodTrucks', nameKey: 'foodTrucks', descKey: 'foodTrucksDesc' },
    { id: 'foodCarts', nameKey: 'foodCarts', descKey: 'foodCartsDesc' },
    { id: 'airstreams', nameKey: 'airstreams', descKey: 'airstreamsDesc' },
    { id: 'kiosks', nameKey: 'kiosks', descKey: 'kiosksDesc' },
  ], []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !contactPerson || !emailAddress || !phoneNumber || !preferredVendorType) {
      alert(t('fillAllRequiredFields'));
      return;
    }
    // Simulate API call or form submission
    console.log('Vendor Application Submitted:', {
      businessName,
      contactPerson,
      emailAddress,
      phoneNumber,
      preferredVendorType,
      message,
    });
    alert(t('applicationSubmittedSuccessfully'));
    // Clear form
    setBusinessName('');
    setContactPerson('');
    setEmailAddress('');
    setPhoneNumber('');
    setPreferredVendorType('');
    setMessage('');
  }, [businessName, contactPerson, emailAddress, phoneNumber, preferredVendorType, message, t]);

  return (
    <div className="flex flex-col items-center py-8">
      <div className="bg-[#1F2937] p-8 rounded-xl shadow-lg w-full max-w-4xl border border-gray-700">
        <h2 className="text-4xl font-extrabold text-[#EF4444] mb-6 border-b-2 border-[#FACC15] pb-3">
          {t('vendorApplicationTitle')}
        </h2>
        <p className="text-gray-300 mb-6">
          {t('vendorApplicationIntro')}
        </p>

        {/* Application Form Section */}
        <section className="mb-8 p-6 bg-gray-800 rounded-lg shadow-md border border-gray-700" aria-labelledby="application-form-heading">
          <h3 id="application-form-heading" className="text-2xl font-bold text-gray-50 mb-4 border-b border-gray-600 pb-2">
            {t('applyNow')}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="business-name" className="block text-gray-300 text-sm font-semibold mb-2">{t('businessName')}</label>
              <input
                type="text"
                id="business-name"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder={t('businessName')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                required
              />
            </div>
            <div>
              <label htmlFor="contact-person" className="block text-gray-300 text-sm font-semibold mb-2">{t('contactPerson')}</label>
              <input
                type="text"
                id="contact-person"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                placeholder={t('contactPerson')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                required
              />
            </div>
            <div>
              <label htmlFor="email-address" className="block text-gray-300 text-sm font-semibold mb-2">{t('emailAddress')}</label>
              <input
                type="email"
                id="email-address"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                placeholder={t('emailAddress')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                required
              />
            </div>
            <div>
              <label htmlFor="phone-number" className="block text-gray-300 text-sm font-semibold mb-2">{t('phoneNumber')}</label>
              <input
                type="tel"
                id="phone-number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder={t('phoneNumber')}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="preferred-vendor-type" className="block text-gray-300 text-sm font-semibold mb-2">{t('preferredVendorType')}</label>
              <select
                id="preferred-vendor-type"
                value={preferredVendorType}
                onChange={(e) => setPreferredVendorType(e.target.value)}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                required
              >
                <option value="">{t('selectPreferredVendorType')}</option>
                {vendorTypes.map(type => (
                  <option key={type.id} value={type.id}>{t(type.nameKey)}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="message" className="block text-gray-300 text-sm font-semibold mb-2">{t('message')}</label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t('messageOptional')}
                rows={4}
                className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              ></textarea>
            </div>
            <div className="md:col-span-2 flex justify-center mt-4">
              <button
                type="submit"
                className="bg-[#EF4444] text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                aria-label={t('submitApplication')}
              >
                <CheckCircleIcon className="w-5 h-5" /> {t('submitApplication')}
              </button>
            </div>
          </form>
        </section>

        {/* Vendor Types Section */}
        <section className="mb-8 p-6 bg-gray-800 rounded-lg shadow-md border border-gray-700" aria-labelledby="vendor-types-heading">
          <h3 id="vendor-types-heading" className="text-2xl font-bold text-gray-50 mb-4 border-b border-gray-600 pb-2">
            {t('vendorTypes')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vendorTypes.map(type => (
              <div key={type.id} className="bg-gray-700 p-4 rounded-lg">
                <h4 className="text-xl font-semibold text-[#FACC15] mb-1">{t(type.nameKey)}</h4>
                <p className="text-gray-300">{t(type.descKey)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Application Process Section */}
        <section className="mb-8 p-6 bg-gray-800 rounded-lg shadow-md border border-gray-700" aria-labelledby="application-process-heading">
          <h3 id="application-process-heading" className="text-2xl font-bold text-gray-50 mb-4 border-b border-gray-600 pb-2">
            {t('applicationProcess')}
          </h3>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li><strong>{t('step1')}:</strong> {t('step1Desc')}</li>
            <li><strong>{t('step2')}:</strong> {t('step2Desc')}</li>
            <li><strong>{t('step3')}:</strong> {t('step3Desc')}</li>
          </ul>
        </section>

        {/* Requirements Section */}
        <section className="mb-8 p-6 bg-gray-800 rounded-lg shadow-md border border-gray-700" aria-labelledby="requirements-heading">
          <h3 id="requirements-heading" className="text-2xl font-bold text-gray-50 mb-4 border-b border-gray-600 pb-2">
            {t('requirements')}
          </h3>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>{t('requirementsDesc1')}</li>
            <li>{t('requirementsDesc2')}</li>
            <li>{t('requirementsDesc3')}</li>
          </ul>
        </section>

        <button
          onClick={onBackToVendorDashboard}
          className="block w-full text-gray-400 hover:text-[#FACC15] mt-8 text-center font-semibold focus:outline-none focus:ring-2 focus:ring-[#FACC15] rounded-full py-2"
          aria-label={t('backToVendorDashboardFromForm')}
        >
          &larr; {t('backToVendorDashboardFromForm')}
        </button>
      </div>
    </div>
  );
};

export default VendorApplicationForm;
