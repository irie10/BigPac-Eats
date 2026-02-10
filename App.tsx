
import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import FoodFestivalList from './components/FoodFestivalList';
import POSDashboard from './components/POSDashboard';
import StreetFestivalOrderPortal from './components/StreetFestivalOrderPortal';
import PhotoStudio from './components/PhotoStudio';
import ShopManagement from './components/ShopManagement';
import VendorApplicationForm from './components/VendorApplicationForm';
import PaymentIntegrations from './components/PaymentIntegrations';
import AppStoreManagement from './components/AppStoreManagement';
import SupplyChain from './components/SupplyChain';
import OrderTracking from './components/OrderTracking';
import CustomerDeliveryInfo from './components/CustomerDeliveryInfo';
import LocationDisplayWidget from './components/LocationDisplayWidget';
import { useTranslation } from './contexts/TranslationContext';
import { calculateDistance, getCountryFromCoordinates } from './utils/locationUtils';
import {
  ShoppingCartIcon,
  PlusCircleIcon,
  MinusCircleIcon,
  TrashIcon,
  MessageSquareIcon,
  XMarkIcon,
  UtensilsIcon,
  BriefcaseIcon,
  MagicWandIcon,
  CameraIcon,
  ArrowPathIcon,
  PayoutIcon,
  MapPinIcon,
  CreditCardIcon,
  CheckCircleIcon,
  TentIcon,
  ShoppingBagIcon,
  BuildingStorefrontIcon,
  MobilePhoneIcon
} from './components/Icons';

// --- Google Maps Type Declarations (Centralized) ---
declare namespace google.maps {
  class Map {
    constructor(mapDiv: HTMLElement, opts?: MapOptions);
    setCenter(latLng: LatLngLiteral | LatLng): void;
    setZoom(zoom: number): void;
    getZoom(): number | undefined;
    fitBounds(bounds: LatLngBounds | LatLngBoundsLiteral): void;
  }
  class Marker {
    constructor(opts?: MarkerOptions);
    setMap(map: Map | null): void;
    setPosition(latLng: LatLngLiteral | LatLng): void;
  }
  class Circle {
    constructor(opts?: CircleOptions);
    setMap(map: Map | null): void;
  }
  class LatLngBounds {
    constructor(southWest?: LatLng | LatLngLiteral, northEast?: LatLng | LatLngLiteral);
    extend(latLng: LatLng | LatLngLiteral): void;
  }
  class Size {
    constructor(width: number, height: number);
  }
  namespace event {
    function removeListener(listener: MapsEventListener): void;
    function addListener(instance: object, eventName: string, handler: Function): MapsEventListener;
  }
  interface MapOptions { 
    center?: LatLng | LatLngLiteral; 
    zoom?: number; 
    disableDefaultUI?: boolean; 
    zoomControl?: boolean;
    streetViewControl?: boolean;
    mapTypeControl?: boolean;
    fullscreenControl?: boolean;
  }
  interface MarkerOptions { position?: LatLng | LatLngLiteral; map?: Map; title?: string; icon?: any; }
  interface CircleOptions { strokeColor?: string; strokeOpacity?: number; strokeWeight?: number; fillColor?: string; fillOpacity?: number; map?: Map; center?: LatLng | LatLngLiteral; radius?: number; }
  interface LatLngLiteral { lat: number; lng: number; }
  class LatLng { constructor(lat: number, lng: number, noWrap?: boolean); }
  type LatLngBoundsLiteral = { east: number; north: number; south: number; west: number; };
  type MapsEventListener = any;

  enum SymbolPath {
    CIRCLE = 0,
    FORWARD_CLOSED_ARROW = 1,
    FORWARD_OPEN_ARROW = 2,
    BACKWARD_CLOSED_ARROW = 3,
    BACKWARD_OPEN_ARROW = 4,
  }

  // NEW: Add Places Autocomplete types
  namespace places {
    class Autocomplete {
      constructor(inputField: HTMLInputElement, opts?: AutocompleteOptions);
      addListener(eventName: string, handler: Function): MapsEventListener;
      getPlace(): PlaceResult;
    }
    interface AutocompleteOptions {
      bounds?: LatLngBounds | LatLngBoundsLiteral;
      componentRestrictions?: ComponentRestrictions;
      fields?: string[];
      strictBounds?: boolean;
      types?: string[];
    }
    interface ComponentRestrictions {
      country: string | string[];
    }
    interface PlaceResult {
      address_components?: AddressComponent[];
      adr_address?: string;
      formatted_address?: string;
      geometry?: PlaceGeometry;
      icon?: string;
      icon_background_color?: string;
      icon_mask_base_uri?: string;
      name?: string;
      permanently_closed?: boolean;
      photos?: Photo[];
      place_id?: string;
      plus_code?: PlusCode;
      types?: string[];
      url?: string;
      utc_offset_minutes?: number;
      vicinity?: string;
      website?: string;
    }
    interface AddressComponent {
      long_name: string;
      short_name: string;
      types: string[];
    }
    interface PlaceGeometry {
      location?: LatLng;
      viewport?: LatLngBounds;
    }
    interface Photo {
      height: number;
      html_attributions: string[];
      photo_reference: string;
      width: number;
    }
    interface PlusCode {
      compound_code?: string;
      global_code?: string;
    }
  }
}

declare global {
  interface Window {
    google: typeof google;
    initMapCallback: () => void;
  }
}
// --- End Google Maps Type Declarations ---


const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || 'YOUR_GEMINI_API_KEY' });
const chatModel = 'gemini-3-flash-preview';
let chatSession: Chat | null = null;

const getChatSession = () => {
    if (!chatSession) {
        chatSession = ai.chats.create({
            model: chatModel,
            config: {
                systemInstruction: "You are a friendly and helpful attendant for BigPac Eats, a diverse food vendor. Suggest drinks and food. Provide info on becoming a BigPac vendor (Trucks, Carts, Airstreams, Kiosks).",
            },
        });
    }
    return chatSession;
}

async function sendMessageToBaristaAI(message: string): Promise<string> {
    try {
        const chat = getChatSession();
        const response = await chat.sendMessage({ message: message });
        return response.text || "I'm sorry, I couldn't process that.";
    } catch (error) {
        console.error('Gemini AI chat failed:', error);
        return 'I apologize, but I am currently unable to provide recommendations.';
    }
}

function clearChatHistory() { chatSession = null; }

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: 'Burgers' | 'Tacos' | 'Drinks' | 'Sides' | 'Desserts' | 'Main Courses' | 'Pizza' | 'Barbecue';
}

interface CartItem extends MenuItem {
  quantity: number;
}

const initialMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Burger',
    description: 'A juicy beef patty with lettuce, tomato, and our special sauce.',
    price: 12.50,
    imageUrl: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2072&auto=format&fit=crop',
    category: 'Burgers',
  },
  {
    id: '17',
    name: 'BigPac Eats Burgers Extra',
    description: 'Our signature burger with double patty, extra cheese, and bacon.',
    price: 16.75,
    imageUrl: 'https://images.unsplash.com/photo-1627931390974-32320b22a07c?q=80&w=2070&auto=format&fit=crop',
    category: 'Burgers',
  },
  {
    id: '2',
    name: 'Spicy Chicken Taco',
    description: 'Grilled chicken, fresh salsa, and a kick of spice.',
    price: 4.00,
    imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0c7ed?q=80&w=2070&auto=format&fit=crop',
    category: 'Tacos',
  },
  {
    id: '3',
    name: 'Veggie Pizza',
    description: 'Fresh vegetables, mozzarella, and marinara.',
    price: 15.75,
    imageUrl: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=2070&auto=format&fit=crop',
    category: 'Pizza',
  },
  {
    id: '18',
    name: 'Special BigPac Eats Pizza',
    description: 'Our unique pizza featuring gourmet toppings and truffle oil.',
    price: 19.99,
    imageUrl: 'https://images.unsplash.com/photo-1541745585091-c0353c7c7c0c?q=80&w=2070&auto=format&fit=crop',
    category: 'Pizza',
  },
  {
    id: 'fd1',
    name: 'Gourmet Festival Dog',
    description: 'Bacon-wrapped wagyu hot dog with caramelized onions and spicy mustard.',
    price: 9.50,
    imageUrl: 'https://images.unsplash.com/photo-1612392062631-94dd858cba88?q=80&w=2070&auto=format&fit=crop',
    category: 'Main Courses',
  },
  {
    id: 'fd2',
    name: 'Truffle Mac & Cheese',
    description: 'Creamy five-cheese blend infused with black truffle oil and breadcrumbs.',
    price: 11.00,
    imageUrl: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=2070&auto=format&fit=crop',
    category: 'Sides',
  },
  {
    id: '4',
    name: 'Fries',
    description: 'Crispy golden french fries.',
    price: 3.50,
    imageUrl: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=2070&auto=format&fit=crop',
    category: 'Sides',
  },
  {
    id: '5',
    name: 'Cola',
    description: 'Refreshing carbonated beverage.',
    price: 2.50,
    imageUrl: 'https://images.unsplash.com/photo-1546484396-fb35a6a2f648?q=80&w=2070&auto=format&fit=crop',
    category: 'Drinks',
  },
  {
    id: '16',
    name: 'Milkshake',
    description: 'Creamy, refreshing milkshake.',
    price: 5.50,
    imageUrl: 'https://images.unsplash.com/photo-1627914704179-7a32e18b0f7e?q=80&w=2070&auto=format&fit=crop',
    category: 'Drinks',
  },
  {
    id: '19',
    name: 'BBQ Pulled Pork',
    description: 'Slow-smoked pulled pork with tangy BBQ sauce.',
    price: 13.95,
    imageUrl: 'https://images.unsplash.com/photo-1621852706385-d60f4e1f7d4d?q=80&w=2070&auto=format&fit=crop',
    category: 'Barbecue',
  },
];

type AppMode = 'customer' | 'vendor' | 'admin';
type VendorSubMode = 'default' | 'foodFestivalList' | 'streetFestivalPortal' | 'posDashboard' | 'photoStudio' | 'supplyChain';
type AdminSubMode = 'default' | 'shopManagement' | 'paymentIntegrations' | 'appStoreManagement' | 'posDashboard';
type CustomerSubMode = 'menu' | 'tracking';

const TRUCKIT_RATE_PER_MILE = 2.00;
const TRUCKIT_MIN_DELIVERY_FEE = 7.50;
const DELIVERY_RADIUS_MILES = 5;

const STORE_LOCATION = { latitude: 34.0522, longitude: -118.2437, name: "BigPac Eats Central" };

const countryTaxRules: { [key: string]: { taxRate: number, vatRate: number } } = {
  US: { taxRate: 0.05, vatRate: 0.00 },
  UK: { taxRate: 0.00, vatRate: 0.20 },
  CA: { taxRate: 0.13, vatRate: 0.00 },
  EU: { taxRate: 0.00, vatRate: 0.21 },
  AU: { taxRate: 0.00, vatRate: 0.10 },
  ROW: { taxRate: 0.00, vatRate: 0.00 },
};

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [lastOrderItems, setLastOrderItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appMode, setAppMode] = useState<AppMode>('customer');
  const [customerSubMode, setCustomerSubMode] = useState<CustomerSubMode>('menu');
  const [vendorSubMode, setVendorSubMode] = useState<VendorSubMode>('default');
  const [adminSubMode, setAdminSubMode] = useState<AdminSubMode>('default');
  const [showChat, setShowChat] = useState(true);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ sender: 'user' | 'ai', message: string }[]>([]);
  const chatMessagesEndRef = useRef<HTMLDivElement>(null);
  const [showPhotoStudio, setShowPhotoStudio] = useState(false);
  const [showVendorApplicationForm, setShowVendorApplicationForm] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenuItems);
  const { t } = useTranslation();

  // Checkout Multi-step States
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'delivery' | 'account' | 'payment' | 'confirmation'>('delivery');
  const [customerAddress, setCustomerAddress] = useState('');
  const [selectedDeliveryOption, setSelectedDeliveryOption] = useState<'pickup' | 'truckitDelivery'>('pickup');
  const [accountType, setAccountType] = useState<'personal' | 'business'>('personal');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'stripe' | 'adyen' | 'paypal' | 'cash' | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Geolocation states
  const [userLatitude, setUserLatitude] = useState<number | null>(null); 
  const [userLongitude, setUserLongitude] = useState<number | null>(null);
  const [calculatedDeliveryDistance, setCalculatedDeliveryDistance] = useState<number | null>(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [isWithinDeliveryZone, setIsWithinDeliveryZone] = useState<boolean | null>(null);
  const [selectedCountryForTax, setSelectedCountryForTax] = useState<string>('US');
  const [isGoogleMapsLoaded, setIsGoogleMapsLoaded] = useState(false); // NEW: State to track Google Maps API loading

  // NEW: Global callback for Google Maps API
  useEffect(() => {
    window.initMapCallback = () => {
      setIsGoogleMapsLoaded(true);
      console.log('Google Maps API loaded successfully.');
    };
    // Cleanup if component unmounts (though unlikely for App root)
    return () => {
      if (window.initMapCallback) {
        (window as any).initMapCallback = undefined;
      }
    };
  }, []);


  const handleGetLocation = useCallback(() => {
    if (navigator.geolocation) {
      setIsGettingLocation(true);
      setLocationError(null); // Clear previous errors
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLatitude(latitude);
          setUserLongitude(longitude);
          setSelectedCountryForTax(getCountryFromCoordinates(latitude, longitude));
          const distance = calculateDistance(latitude, longitude, STORE_LOCATION.latitude, STORE_LOCATION.longitude);
          setCalculatedDeliveryDistance(distance);
          setIsWithinDeliveryZone(distance <= DELIVERY_RADIUS_MILES);
          setIsGettingLocation(false);
        },
        (error) => {
          setIsGettingLocation(false);
          let errorMessage = t('geolocationUnknownError');
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = t('geolocationPermissionDenied');
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = t('geolocationUnavailable');
              break;
            case error.TIMEOUT:
              errorMessage = t('geolocationRequestTimedOut');
              break;
          }
          setLocationError(errorMessage);
          setUserLatitude(null); // Clear coordinates on error
          setUserLongitude(null);
          setCalculatedDeliveryDistance(null);
          setIsWithinDeliveryZone(null);
        }
      );
    } else {
      setLocationError(t('geolocationNotSupported'));
    }
  }, [t]);

  useEffect(() => {
    // Trigger initial location fetch if not already set, especially for customer view or supply chain
    if (
      (!userLatitude && appMode === 'customer' && customerSubMode === 'menu') ||
      (appMode === 'vendor' && vendorSubMode === 'supplyChain' && !userLatitude)
    ) {
      handleGetLocation();
    }
  }, [appMode, customerSubMode, vendorSubMode, userLatitude, handleGetLocation]);

  const addToCart = useCallback((item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const cartTotal = useMemo(() => cart.reduce((t, i) => t + i.price * i.quantity, 0), [cart]);
  const deliveryFee = useMemo(() => selectedDeliveryOption === 'truckitDelivery' && isWithinDeliveryZone ? Math.max((calculatedDeliveryDistance || 0) * TRUCKIT_RATE_PER_MILE, TRUCKIT_MIN_DELIVERY_FEE) : 0, [selectedDeliveryOption, calculatedDeliveryDistance, isWithinDeliveryZone]);
  const taxAmount = useMemo(() => (cartTotal + deliveryFee) * (countryTaxRules[selectedCountryForTax]?.taxRate || 0), [cartTotal, deliveryFee, selectedCountryForTax]);
  const vatAmount = useMemo(() => (cartTotal + deliveryFee) * (countryTaxRules[selectedCountryForTax]?.vatRate || 0), [cartTotal, deliveryFee, selectedCountryForTax]);

  const handleSendMessage = useCallback(async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!chatInput.trim()) return;
    const msg = chatInput;
    setChatHistory(prev => [...prev, { sender: 'user', message: msg }]);
    setChatInput('');
    const aiResp = await sendMessageToBaristaAI(msg);
    setChatHistory(prev => [...prev, { sender: 'ai', message: aiResp }]);
  }, [chatInput]);

  const handleUpdateMenuItemImage = useCallback((id: string, url: string) => {
    setMenuItems(prev => prev.map(item => item.id === id ? { ...item, imageUrl: url } : item));
  }, []);

  const addMenuItem = (item: any) => setMenuItems(prev => [...prev, { ...item, id: Date.now().toString() }]);
  const editMenuItem = (item: MenuItem) => setMenuItems(prev => prev.map(i => i.id === item.id ? item : i));
  const deleteMenuItem = (id: string) => setMenuItems(prev => prev.filter(i => i.id !== id));

  const allMenuCategories: MenuItem['category'][] = ['Burgers', 'Tacos', 'Pizza', 'Sides', 'Drinks', 'Desserts', 'Main Courses', 'Barbecue'];

  const renderAdminInterface = () => {
    const adminActions = [
      { id: 'default', name: 'Overview', icon: PayoutIcon },
      { id: 'posDashboard', name: t('posDashboard'), icon: CreditCardIcon },
      { id: 'shopManagement', name: t('shopManagement'), icon: BuildingStorefrontIcon },
      { id: 'paymentIntegrations', name: t('paymentIntegrations'), icon: CreditCardIcon },
      { id: 'appStoreManagement', name: t('appStoreManagement'), icon: MobilePhoneIcon },
    ];

    return (
      <div className="flex min-h-[calc(100-4rem)] bg-gray-900">
        <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col p-4 gap-2">
          <div className="mb-6 p-2 text-sky-400 font-bold text-xl uppercase tracking-wider border-b border-gray-700">Admin Control</div>
          {adminActions.map(action => (
            <button
              key={action.id}
              onClick={() => setAdminSubMode(action.id as AdminSubMode)}
              className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${adminSubMode === action.id ? 'bg-sky-600 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-700 hover:text-white'}`}
            >
              <action.icon className="w-6 h-6" />
              <span className="font-medium">{action.name}</span>
            </button>
          ))}
          <button
            onClick={() => setAppMode('customer')}
            className="mt-auto flex items-center gap-3 p-3 rounded-lg text-gray-500 hover:text-red-400 transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
            <span>Exit Admin</span>
          </button>
        </aside>

        <div className="flex-grow p-8 overflow-y-auto">
          {adminSubMode === 'shopManagement' && <ShopManagement onBackToAdminDashboard={() => setAdminSubMode('default')} />}
          {adminSubMode === 'paymentIntegrations' && <PaymentIntegrations onBackToAdminDashboard={() => setAdminSubMode('default')} />}
          {adminSubMode === 'appStoreManagement' && <AppStoreManagement onBackToAdminDashboard={() => setAdminSubMode('default')} />}
          {adminSubMode === 'posDashboard' && (
            <POSDashboard 
              onBackToMenu={() => setAdminSubMode('default')} 
              menuItems={menuItems} 
              addMenuItem={addMenuItem} 
              editMenuItem={editMenuItem} 
              deleteMenuItem={deleteMenuItem} 
            />
          )}
          {adminSubMode === 'default' && (
            <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 shadow-2xl">
              <h2 className="text-4xl font-extrabold text-sky-400 mb-6 border-b border-gray-700 pb-4">Platform Overview</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Total Vendors', value: '42', color: 'text-sky-300' },
                  { label: 'Active Shops', value: '18', color: 'text-green-400' },
                  { label: 'Monthly Revenue', value: '$210k', color: 'text-purple-400' },
                  { label: 'Pending Apps', value: '7', color: 'text-yellow-400' },
                ].map((stat, i) => (
                  <div key={i} className="bg-gray-700 p-6 rounded-xl border border-gray-600 shadow-inner">
                    <p className="text-gray-400 text-sm font-semibold uppercase">{stat.label}</p>
                    <p className={`text-4xl font-black mt-2 ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-12 p-6 bg-gray-900/50 rounded-xl border border-gray-700 italic text-gray-500">
                Welcome back to the BigPac Eats Central Management Terminal. Choose an option from the sidebar to manage specific platform operations.
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const handleCompleteOrder = () => {
    setIsProcessingPayment(true);
    setLastOrderItems([...cart]);
    // Simulate API delay
    setTimeout(() => {
      setCheckoutStep('confirmation');
      setCart([]);
      setIsProcessingPayment(false);
    }, selectedPaymentMethod === 'cash' ? 500 : 2000);
  };

  const renderCheckoutContent = () => {
    const totalAmount = (cartTotal + deliveryFee + taxAmount + vatAmount);

    switch(checkoutStep) {
      case 'delivery':
        return (
          <div className="space-y-6">
            <div className="flex gap-4">
              <button onClick={() => setSelectedDeliveryOption('pickup')} className={`flex-1 p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${selectedDeliveryOption === 'pickup' ? 'border-[#FACC15] bg-[#FACC15]/10' : 'border-gray-700'}`}>
                <BuildingStorefrontIcon className="w-8 h-8" />
                <span className="font-bold">{t('pickup')}</span>
              </button>
              <button onClick={() => setSelectedDeliveryOption('truckitDelivery')} className={`flex-1 p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${selectedDeliveryOption === 'truckitDelivery' ? 'border-[#FACC15] bg-[#FACC15]/10' : 'border-gray-700'}`}>
                <ShoppingBagIcon className="w-8 h-8" />
                <span className="font-bold">{t('truckitDelivery')}</span>
              </button>
            </div>

            {selectedDeliveryOption === 'truckitDelivery' && (
              <div className="space-y-4">
                <div className="bg-gray-900 p-4 rounded-xl border border-gray-700 space-y-2">
                  <p className="text-xs font-black text-gray-500 uppercase">{t('deliveryDetails')}</p>
                  {isGettingLocation ? <p className="animate-pulse italic text-sm">Pinpointing coordinates...</p> : (
                    userLatitude && userLongitude ? 
                    <p className="text-sm">{t('locationIdentified')}: {userLatitude.toFixed(2)}, {userLongitude.toFixed(2)}</p> :
                    <p className="text-sm">{locationError || t('locationUnknown')}</p>
                  )}
                  {calculatedDeliveryDistance && <p className="text-[#FACC15] font-black">Distance: {calculatedDeliveryDistance.toFixed(1)} {t('miles')}</p>}
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-gray-300 uppercase">{t('customerAddress')}</label>
                  <input
                    type="text"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 focus:ring-2 focus:ring-[#FACC15] outline-none"
                    placeholder={t('enterFullAddress')}
                    aria-label={t('customerAddress')}
                    id="autocomplete-address-input" // Add ID for autocomplete
                  />
                </div>
                {isWithinDeliveryZone === false && (
                    <p className="text-red-400 text-sm flex items-center gap-2">
                        <XMarkIcon className="w-5 h-5"/>
                        {t('outOfDeliveryZone', { radius: DELIVERY_RADIUS_MILES })}
                    </p>
                )}
              </div>
            )}

            <button 
              onClick={() => setCheckoutStep('account')}
              disabled={
                (selectedDeliveryOption === 'truckitDelivery' && (!customerAddress.trim() || !userLatitude || isWithinDeliveryZone === false))
              }
              className="w-full bg-[#EF4444] py-4 rounded-xl font-black uppercase text-xl mt-4 disabled:opacity-50"
            >
              {t('nextStep')}
            </button>
          </div>
        );
      
      case 'account':
        return (
          <div className="space-y-6">
            <p className="text-center text-gray-400 mb-2">{t('selectAccountType')}</p>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => setAccountType('personal')} className={`p-6 rounded-xl border-2 transition-all flex flex-col items-center gap-3 ${accountType === 'personal' ? 'border-[#FACC15] bg-[#FACC15]/10' : 'border-gray-700'}`}>
                <CheckCircleIcon className={`w-8 h-8 ${accountType === 'personal' ? 'text-[#FACC15]' : 'text-gray-600'}`} />
                <span className="font-bold uppercase tracking-widest">{t('personal')}</span>
              </button>
              <button onClick={() => setAccountType('business')} className={`p-6 rounded-xl border-2 transition-all flex flex-col items-center gap-3 ${accountType === 'business' ? 'border-[#FACC15] bg-[#FACC15]/10' : 'border-gray-700'}`}>
                <BriefcaseIcon className={`w-8 h-8 ${accountType === 'business' ? 'text-[#FACC15]' : 'text-gray-600'}`} />
                <span className="font-bold uppercase tracking-widest">{t('business')}</span>
              </button>
            </div>
            
            <div className="flex gap-2">
              <button onClick={() => setCheckoutStep('delivery')} className="flex-1 bg-gray-700 py-4 rounded-xl font-bold uppercase">{t('previousStep')}</button>
              <button onClick={() => setCheckoutStep('payment')} className="flex-1 bg-[#EF4444] py-4 rounded-xl font-black uppercase">{t('nextStep')}
</button>
            </div>
          </div>
        );

      case 'payment':
        return (
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="font-bold text-gray-400 uppercase text-xs">{t('selectPaymentMethod')}</p>
              <div className="grid grid-cols-2 gap-2">
                {['Stripe', 'PayPal', 'Adyen', 'Cash'].map(p => (
                  <button key={p} onClick={() => setSelectedPaymentMethod(p.toLowerCase() as any)} className={`p-4 rounded-lg border-2 transition-all text-sm font-bold flex items-center justify-center gap-2 ${selectedPaymentMethod === p.toLowerCase() ? 'border-[#FACC15] text-[#FACC15] bg-[#FACC15]/5' : 'border-gray-700 text-gray-400'}`}>
                    {p === 'Cash' && <PayoutIcon className="w-5 h-5" />}
                    {p === 'Stripe' && <CreditCardIcon className="w-5 h-5" />}
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-700 pt-6 space-y-2">
              <div className="flex justify-between text-gray-400 text-sm"><span>{t('cartTotal')}</span><span>${cartTotal.toFixed(2)}</span></div>
              {deliveryFee > 0 && <div className="flex justify-between text-gray-400 text-sm"><span>{t('deliveryFee')}</span><span>${deliveryFee.toFixed(2)}</span></div>}
              {taxAmount > 0 && <div className="flex justify-between text-gray-400 text-sm"><span>{t('tax')}</span><span>${taxAmount.toFixed(2)}</span></div>}
              {vatAmount > 0 && <div className="flex justify-between text-gray-400 text-sm"><span>{t('vat')}</span><span>${vatAmount.toFixed(2)}</span></div>}
              <div className="flex justify-between text-2xl font-black text-[#FACC15] pt-2 border-t border-gray-700"><span>{t('finalTotal')}</span><span>${totalAmount.toFixed(2)}</span></div>
            </div>

            <div className="flex gap-2">
              <button onClick={() => setCheckoutStep('account')} className="flex-1 bg-gray-700 py-4 rounded-xl font-bold uppercase">{t('previousStep')}</button>
              <button 
                onClick={handleCompleteOrder}
                disabled={isProcessingPayment || !selectedPaymentMethod}
                className="flex-[2] bg-green-600 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-green-500 disabled:opacity-50"
              >
                {isProcessingPayment ? (
                  <span className="flex items-center justify-center gap-2">
                    <ArrowPathIcon className="w-5 h-5 animate-spin" /> {t('processingPayment')}
                  </span>
                ) : (
                  selectedPaymentMethod === 'cash' ? t('confirmCashPayment') : t('completeOrder')
                )}
              </button>
            </div>
          </div>
        );

      case 'confirmation':
        return (
          <div className="text-center py-8 space-y-6">
            <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto ring-4 ring-green-500/50">
              <CheckCircleIcon className="w-16 h-16" />
            </div>
            <div>
              <h3 className="text-3xl font-black text-white">{t('orderConfirmation')}</h3>
              <p className="text-gray-400 mt-2">{t('orderReadyNotice')}</p>
            </div>
            
            <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-700 text-left space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-gray-500 uppercase">{t('deliveryOptions')}</span>
                <span className="text-[#FACC15] font-black">{selectedDeliveryOption === 'pickup' ? t('pickup') : t('truckitDelivery')}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-gray-500 uppercase">{t('paymentIntegrations')}</span>
                <span className="font-bold capitalize">{selectedPaymentMethod} ({accountType})</span>
              </div>
              {selectedDeliveryOption === 'truckitDelivery' && (
                <div className="pt-2 border-t border-gray-800">
                  <p className="text-xs font-bold text-gray-500 uppercase mb-1">{t('customerAddress')}</p>
                  <p className="text-sm italic">{customerAddress}</p>
                </div>
              )}
              <div className="flex justify-between items-center text-sm font-bold text-[#FACC15] pt-2 border-t border-gray-800">
                <span>{t('finalTotal')}:</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={() => {
                setShowCheckoutModal(false);
                setCheckoutStep('delivery');
                setCustomerSubMode('tracking');
              }}
              className="w-full bg-[#EF4444] py-4 rounded-xl font-black uppercase text-xl shadow-lg shadow-red-500/20 hover:scale-[1.02] transition-transform"
            >
              {t('trackOrder')}
            </button>
          </div>
        );
    }
  };

  const renderContent = () => {
    if (appMode === 'admin') return renderAdminInterface();
    if (showPhotoStudio) return <PhotoStudio onBackToMenu={() => setShowPhotoStudio(false)} currentMenuItems={menuItems} onUpdateMenuItemImage={handleUpdateMenuItemImage} />;
    if (showVendorApplicationForm) return <VendorApplicationForm onBackToVendorDashboard={() => setShowVendorApplicationForm(false)} />;
    
    if (appMode === 'vendor') {
        switch(vendorSubMode) {
            case 'posDashboard': return <POSDashboard onBackToMenu={() => setVendorSubMode('default')} menuItems={menuItems} addMenuItem={addMenuItem} editMenuItem={editMenuItem} deleteMenuItem={deleteMenuItem} />;
            case 'foodFestivalList': return <FoodFestivalList onBackToMenu={() => setVendorSubMode('default')} />;
            case 'streetFestivalPortal': return <StreetFestivalOrderPortal onBackToMenu={() => setVendorSubMode('default')} menuItems={menuItems} />;
            case 'supplyChain': return (
                <SupplyChain 
                    onBackToMenu={() => setVendorSubMode('default')} 
                    vendorLat={userLatitude || STORE_LOCATION.latitude} 
                    vendorLng={userLongitude || STORE_LOCATION.longitude} 
                />
            );
            default: return (
                <div className="py-12 flex flex-col items-center">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl px-4">
                        <button onClick={() => setVendorSubMode('posDashboard')} className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-[#EF4444] transition-all text-center group">
                            <PayoutIcon className="w-16 h-16 mx-auto text-[#FACC15] group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-bold mt-4">Terminal POS</h3>
                            <p className="text-gray-400 mt-2">Manage orders and real-time sales.</p>
                        </button>
                        <button onClick={() => setShowPhotoStudio(true)} className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-[#EF4444] transition-all text-center group">
                            <CameraIcon className="w-16 h-16 mx-auto text-[#EF4444] group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-bold mt-4">Photo Studio</h3>
                            <p className="text-gray-400 mt-2">AI-powered menu picture cleaning.</p>
                        </button>
                        <button onClick={() => setVendorSubMode('supplyChain')} className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-green-500 transition-all text-center group">
                            <BuildingStorefrontIcon className="w-16 h-16 mx-auto text-green-400 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-bold mt-4">Grocery Connector</h3>
                            <p className="text-gray-400 mt-2">Link local grocery stores for supplies.</p>
                        </button>
                        <button onClick={() => setVendorSubMode('foodFestivalList')} className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-[#EF4444] transition-all text-center group">
                            <TentIcon className="w-16 h-16 mx-auto text-blue-400 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-bold mt-4">Festival Finder</h3>
                            <p className="text-gray-400 mt-2">Discover upcoming opportunities.</p>
                        </button>
                        <button onClick={() => setVendorSubMode('streetFestivalPortal')} className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-[#EF4444] transition-all text-center group">
                            <ShoppingBagIcon className="w-16 h-16 mx-auto text-purple-400 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-bold mt-4">Event Order Portal</h3>
                            <p className="text-gray-400 mt-2">Kitchen display for street fairs & events.</p>
                        </button>
                    </div>
                </div>
            )
        }
    }

    if (customerSubMode === 'tracking') {
        return <OrderTracking 
            onBackToMenu={() => setCustomerSubMode('menu')} 
            orderItems={lastOrderItems}
            deliveryType={selectedDeliveryOption}
            address={customerAddress}
        />;
    }

    return (
      <div className="flex flex-wrap -mx-4">
        <div className="w-full lg:w-3/4 px-4 py-8">
          <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 shadow-xl">
            <h1 className="text-5xl font-black text-[#EF4444] mb-8 text-center italic tracking-tighter uppercase">BigPac Eats</h1>
            
            {/* NEW: Location Display Widget */}
            <LocationDisplayWidget
              userLatitude={userLatitude}
              userLongitude={userLongitude}
              isGettingLocation={isGettingLocation}
              locationError={locationError}
              handleGetLocation={handleGetLocation}
            />

            {/* Existing CustomerDeliveryInfo Component */}
            <CustomerDeliveryInfo 
                customerAddress={customerAddress}
                setCustomerAddress={setCustomerAddress}
                userLatitude={userLatitude}
                setUserLatitude={setUserLatitude} // NEW: Pass setter
                userLongitude={userLongitude}
                setUserLongitude={setUserLongitude} // NEW: Pass setter
                calculatedDeliveryDistance={calculatedDeliveryDistance}
                isGettingLocation={isGettingLocation}
                locationError={locationError}
                isWithinDeliveryZone={isWithinDeliveryZone}
                handleGetLocationForDelivery={handleGetLocation} // Pass the general handler
                deliveryRadiusMiles={DELIVERY_RADIUS_MILES}
                storeLocationName={STORE_LOCATION.name}
                storeLocationLat={STORE_LOCATION.latitude}
                storeLocationLng={STORE_LOCATION.longitude}
                isGoogleMapsLoaded={isGoogleMapsLoaded} // NEW: Pass maps loaded state
            />

            {allMenuCategories.map(cat => (
              <section key={cat} className="mb-12">
                <h2 className="text-2xl font-bold text-[#FACC15] mb-6 border-b border-gray-700 pb-2 uppercase tracking-wide">{t(cat.toLowerCase())}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {menuItems.filter(i => i.category === cat).map(item => (
                    <div key={item.id} className="bg-gray-700 rounded-xl overflow-hidden shadow-lg border border-gray-600 hover:scale-[1.03] transition-all">
                      <img src={item.imageUrl} alt={item.name} className="h-48 w-full object-cover" />
                      <div className="p-4">
                        <h3 className="text-lg font-bold">{item.name}</h3>
                        <p className="text-gray-400 text-sm h-12 overflow-hidden mt-1">{item.description}</p>
                        <div className="flex justify-between items-center mt-4">
                          <span className="text-2xl font-black text-[#EF4444]">${item.price.toFixed(2)}</span>
                          <button onClick={() => addToCart(item)} className="bg-[#FACC15] text-black px-4 py-2 rounded-full font-black text-sm uppercase">Order</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-1/4 px-4 py-8">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 sticky top-24 shadow-2xl">
                <h2 className="text-2xl font-bold flex items-center gap-2 mb-6">
                    <ShoppingCartIcon className="w-8 h-8 text-[#FACC15]" /> Your Cart
                </h2>
                {cart.length === 0 ? (
                    <div className="space-y-4">
                        <p className="text-gray-500 italic">Empty...</p>
                        {lastOrderItems.length > 0 && (
                            <button onClick={() => setCustomerSubMode('tracking')} className="w-full flex items-center justify-center gap-2 text-xs font-bold text-[#FACC15] bg-[#FACC15]/10 py-2 rounded-lg border border-[#FACC15]/20 hover:bg-[#FACC15]/20 transition-all">
                                <MobilePhoneIcon className="w-4 h-4" /> RECENT ORDER TRACKER
                            </button>
                        )}
                    </div>
                ) : (
                    <ul className="divide-y divide-gray-700 mb-6">
                        {cart.map(item => (
                            <li key={item.id} className="py-4 flex justify-between items-center">
                                <div>
                                    <p className="font-bold">{item.name}</p>
                                    <p className="text-sm text-gray-400">${item.price} x {item.quantity}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => setCart(prev => prev.map(i => i.id === item.id ? { ...i, quantity: Math.max(0, i.quantity - 1) } : i).filter(i => i.quantity > 0))}><MinusCircleIcon className="w-6 h-6 text-gray-400"/></button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => addToCart(item)}><PlusCircleIcon className="w-6 h-6 text-gray-400"/></button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
                <div className="border-t border-gray-700 pt-4">
                    <div className="flex justify-between text-xl font-black mb-4"><span>Total:</span><span>${cartTotal.toFixed(2)}</span></div>
                    <button onClick={() => setShowCheckoutModal(true)} disabled={cart.length === 0} className="w-full bg-[#EF4444] py-4 rounded-full font-black uppercase tracking-widest text-lg disabled:opacity-50">Checkout</button>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-700">
                    <select value={appMode} onChange={(e) => {
                        setAppMode(e.target.value as any);
                        setCustomerSubMode('menu'); // Reset customer view when switching
                    }} className="w-full bg-gray-900 p-3 rounded-lg border border-gray-600">
                        <option value="customer">Customer View</option>
                        <option value="vendor">Vendor Terminal</option>
                        <option value="admin">Platform Admin</option>
                    </select>
                </div>
            </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col">
      <header className="h-16 bg-gray-800 border-b border-gray-700 px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2 font-black text-2xl italic tracking-tighter text-[#EF4444] uppercase cursor-pointer" onClick={() => setCustomerSubMode('menu')}>
            <UtensilsIcon className="w-8 h-8"/> BIGPAC EATS
        </div>
        {appMode === 'customer' && (
             <button onClick={() => setShowVendorApplicationForm(true)} className="text-sm font-bold text-gray-400 hover:text-[#FACC15] transition-colors">Partner With Us</button>
        )}
      </header>
      <main className="flex-grow">
        {renderContent()}
      </main>
      
      {showCheckoutModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4">
              <div className="bg-gray-800 w-full max-w-lg p-8 rounded-2xl border border-gray-700 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gray-700">
                      <div 
                        className="h-full bg-[#EF4444] transition-all duration-500" 
                        style={{ width: checkoutStep === 'delivery' ? '25%' : checkoutStep === 'account' ? '50%' : checkoutStep === 'payment' ? '75%' : '100%' }}
                      />
                  </div>

                  {checkoutStep !== 'confirmation' && (
                    <button onClick={() => setShowCheckoutModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white"><XMarkIcon className="w-8 h-8"/></button>
                  )}

                  <h2 className="text-3xl font-black text-[#EF4444] mb-6 flex items-center justify-between">
                    {checkoutStep === 'confirmation' ? t('successMsg') : t('checkout')}
                    <span className="text-xs bg-gray-700 px-3 py-1 rounded-full text-gray-400 font-bold">
                      {checkoutStep === 'delivery' ? '1/4' : checkoutStep === 'account' ? '2/4' : checkoutStep === 'payment' ? '3/4' : '4/4'}
                    </span>
                  </h2>
                  
                  {renderCheckoutContent()}
              </div>
          </div>
      )}
    </div>
  );
}