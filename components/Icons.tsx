

import React from 'react';

type IconProps = {
    className?: string;
    onClick?: () => void;
    'aria-label'?: string;
};

// Corrected path for ShoppingCartIcon
export const ShoppingCartIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
    <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.023.832L7.5 14.25H18c.95 0 1.684-.712 1.684-1.685.006-.432-.19-.949-.556-1.391L16.25 6.444l-.24-1.2A.75.75 0 0015.374 4.5H5.82c-.394 0-.624.417-.423.766l2.361 4.341L6.155 15.65M2.25 3.75h-.375a.75.75 0 00-.75.75v.75c0 .414.336.75.75.75H2.25M15 15h2.25m-4.5 0H12.75" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM19.5 6a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
    </svg>
);


export const PlusCircleIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
    <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

export const MinusCircleIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
    <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

// Corrected path for TrashIcon
export const TrashIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
    <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.927a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.14-2.006-2.257C11.609 2.799 10.02 2.375 8.71 3.292c-.773.593-1.024 1.543-.872 2.106m.75 1.846L13.5 12m-3-6.75V15" />
    </svg>
);

// Corrected path for MessageSquareIcon
export const MessageSquareIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
    <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3h9m-9 3h9l-3 3-3-3z" />
    </svg>
);


export const XMarkIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
    <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

export const UtensilsIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 11.25H4.875c-.621 0-1.125.504-1.125 1.125v.75c0 .621.504 1.125 1.125 1.125h10.875v-3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 18.75a.75.75 0 0 0 .75-.75V6.75a.75.75 0 0 0-1.5 0v11.25c0 .414.336.75.75.75zM21.75 14.25v2.25c0 .414-.336.75-.75.75h-3a.75.75 0 0 1-.75-.75v-2.25c0-.414.336-.75.75-.75h3c.414 0 .75.336.75.75zM21.75 10.5h-3c-.414 0-.75-.336-.75-.75V5.25c0-.414.336-.75.75-.75h3c.414 0 .75.336.75.75v4.5c0 .414-.336.75-.75.75z" />
    </svg>
);

// Corrected path for BriefcaseIcon
export const BriefcaseIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.565 23.565 0 0112 15c-3.183 0-6.22-.62-9-1.745M16.5 7.5L12 3m0 0L7.5 7.5M12 3v7.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 10.5h4.5M12 10.5H7.5" />
    </svg>
);

export const MagicWandIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
  <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L16.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423L17.25 15l.394 1.183a2.25 2.25 0 001.423 1.423L20.25 18.75l-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
  </svg>
);

export const CameraIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
    <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-1.2.915-1.876 2.433-1.876 4.02C3.31 15.347 5.05 17.25 7.027 17.25H18a2.25 2.25 0 0 0 2.25-2.25V10.725A2.25 2.25 0 0 0 18 8.475h-2.164A2.31 2.31 0 0 1 13.67 6.175l-2.063-2.063a1.875 1.875 0 0 0-2.652 0l-2.063 2.063ZM16.5 12.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
    </svg>
);

export const ArrowPathIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
    <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.928v-4.928M16.023 9.348l-4.755 4.755M21 12a9 9 0 1 1-18 0" />
    </svg>
);

export const PayoutIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 1.5-1.019V19.5a2.25 2.25 0 0 0 2.25 2.25h15a2.25 2.25 0 0 0 2.25-2.25v-1.77c0-.129-.028-.256-.082-.37L19.5 16.5H4.5a2.25 2.25 0 0 1-2.25-2.25v-4.5Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 7.5a2.25 2.25 0 0 0-2.25-2.25H4.5A2.25 2.25 0 0 0 2.25 7.5v3.75c0 .087.012.17.035.25L5.5 16.5v-1.89c0-.209.102-.403.272-.515L9 12.75V11.25H6.75V9h6.75v2.25h-2.25V12.75l2.75-.86c.17-.112.272-.306.272-.515V10.71l3.215-2.924c.023-.08.035-.163.035-.25Z" />
    </svg>
);

// Map Pin Icon
export const MapPinIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
  <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
);

export const CreditCardIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9H21M4.5 3h15A2.25 2.25 0 0 1 21 5.25v13.5A2.25 2.25 0 0 1 18.75 21H4.5A2.25 2.25 0 0 1 2.25 18.75V5.25A2.25 2.25 0 0 1 4.5 3zm0 13.5h15" />
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
  </svg>
);

// NEW: Tent Icon for Food Festivals
export const TentIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
  <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 1.5a6 6 0 00-6-6V6.75m6 7.5V12a6 6 0 00-6-6V6.75m6 7.5v3.75m-3.75-3.75h-.375M15.75 15h.375m-7.5 0H5.25a2.25 2.25 0 00-2.25 2.25V21h18v-3.75a2.25 2.25 0 00-2.25-2.25H15" />
  </svg>
);

// NEW: ShoppingBagIcon for Street Festival Portal
export const ShoppingBagIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
  <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V3.75a.75.75 0 00-1.5 0v6.75m-4.5 0V3.75a.75.75 0 011.5 0v6.75m-4.5 0H4.875c-.621 0-1.125.504-1.125 1.125v.75c0 .621.504 1.125 1.125 1.125h10.875v-3zm0 0h1.5a.75.75 0 00.75-.75v-6a.75.75 0 00-.75-.75h-1.5M4.875 15h1.5m0 0H2.25a.75.75 0 01-.75-.75v-6a.75.75 0 01.75-.75h2.625" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75V15m0 0l-3.75 3.75M12 15l3.75 3.75" />
  </svg>
);

// Corrected path for BuildingStorefrontIcon
export const BuildingStorefrontIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
  <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 18V6.375A2.25 2.25 0 016 4.125h12A2.25 2.25 0 0120.25 6.375V18M13.5 10.5h-3c-1.104 0-2 .896-2 2v3c0 1.104.896 2 2 2h3c1.104 0 2-.896 2-2v-3c0-1.104-.896-2-2-2z" />
  </svg>
);

export const LocationDotIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
  <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
);

export const BookOpenIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
  <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 009-9V6.75a4.5 4.5 0 00-4.5-4.5H5.25A2.25 2.25 0 003 4.5v15.75a.75.75 0 001.29.57L12 21zm0 0l-3.375-3.375M12 21v-3.75M9.75 13.5H7.5m3 0v-2.25" />
  </svg>
);

// NEW: MobilePhoneIcon for App Store Management
export const MobilePhoneIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
  <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3M9 18.75h3" />
  </svg>
);

// NEW: CloudArrowUpIcon for Publish/Update (Reusing for consistency with naming)
export const CloudArrowUpIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
  <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 10.5a.75.75 0 0 1 .75-.75H12a.75.75 0 0 1 .75.75v5.25m6.75-2.25V7.5a2.25 2.25 0 0 0-2.25-2.25H9.75A2.25 2.25 0 0 0 7.5 7.5v1.5M4.5 19.5h15" />
  </svg>
);

// NEW: PhotoIcon - for generated image display
export const PhotoIcon: React.FC<IconProps> = ({ className, onClick, 'aria-label': ariaLabel }) => (
  <svg onClick={onClick} aria-label={ariaLabel} className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18.25-2.559V4.75a2.25 2.25 0 0 1 2.25-2.25h15.25a2.25 2.25 0 0 1 2.25 2.25v13.5a2.25 2.25 0 0 1-2.25 2.25H4.5a2.25 2.25 0 0 1-2.25-2.25v-2.75" />
  </svg>
);