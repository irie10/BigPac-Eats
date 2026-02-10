
import React, { createContext, useContext, useCallback, ReactNode } from 'react';

// --- Localization: useTranslation hook ---
export interface TranslationContent {
  [key: string]: string;
}

export const translations: TranslationContent = {
  // Common
  backToMenu: 'Back to Main Menu',
  allRegions: 'All Regions',
  europe: 'Europe',
  unitedKingdom: 'United Kingdom',
  unitedStates: 'United States',
  canada: 'Canada',
  australia: 'Australia',
  dates: 'Dates',
  learnMore: 'Learn More',
  register: 'Register',
  filterByRegion: 'Filter by Region',
  edit: 'Edit', 
  remove: 'Remove', 
  actions: 'Actions', 
  fillAllRequiredFields: 'Please fill in all required fields.',

  // Food Festival List
  foodFestivalsTitle: 'BigPac Food Festival Finder',
  foodFestivalsIntro: 'Discover exciting food festivals around the globe where BigPac vendors thrive! Find dates, locations, and descriptions to plan your next culinary adventure.',
  noFoodFestivalsFound: 'No food festivals found for the selected region.',

  // Street Festival Order Portal
  streetFestivalPortalTitle: 'BigPac Street Festival Order Portal',
  streetFestivalPortalIntro: 'Manage incoming orders efficiently. Track new orders, preparation status, and items ready for pickup.',
  newOrders: 'New Orders',
  preparingOrders: 'Preparing',
  readyForPickup: 'Ready for Pickup',
  customerNamePrefix: 'Customer',
  simulateNewOrder: 'Simulate New Order',
  allOrders: 'All Active Orders',
  filterByStatus: 'Filter by Status',
  new: 'New',
  preparing: 'Preparing',
  ready: 'Ready',
  pickedUp: 'Picked Up',
  noActiveOrders: 'No active orders matching the filter.',
  orderId: 'Order ID',
  items: 'Items',
  total: 'Total',
  markAsPreparing: 'Mark as Preparing',
  markAsReady: 'Mark as Ready',
  markAsPickedUp: 'Mark as Picked Up',

  // POS Dashboard
  posDashboard: 'BigPac POS Dashboard',
  posDashboardIntro: 'Comprehensive overview of daily operations, sales, and menu management for BigPac vendors.',
  salesSummary: 'Sales Summary',
  dailySales: 'Daily Sales',
  monthlySales: 'Monthly Sales',
  totalTransactions: 'Total Transactions',
  confirmResetDailySales: 'Are you sure you want to reset daily sales?',
  resetDailySales: 'Reset Daily Sales',
  confirmResetMonthlySales: 'Are you sure you want to reset monthly sales? This will also reset daily sales and total transactions.',
  resetMonthlySales: 'Reset Monthly Sales',
  simulatePOSOrder: 'Simulate POS Order',
  menuManagement: 'Menu Management',
  manageYourCurrentMenu: 'Manage your current menu items. You can add, edit, or remove items.',
  
  // Menu Management Specific Translations
  addMenuItemTitle: 'Add New Menu Item',
  editMenuItemTitle: 'Edit Menu Item',
  saveChanges: 'Save Changes',
  cancel: 'Cancel',
  cancelEdit: 'Cancel Edit',
  confirmDeleteItem: 'Are you sure you want to remove "{itemName}" from the menu?',
  itemAddedSuccessfully: 'Menu item added successfully!',
  itemUpdatedSuccessfully: 'Menu item updated successfully!',
  itemRemovedSuccessfully: 'Menu item removed successfully!',
  itemName: 'Item Name',
  itemDescription: 'Description',
  itemPrice: 'Price',
  itemImageUrl: 'Image URL',
  defaultImageUrl: 'https://via.placeholder.com/150?text=Food+Item',

  // Menu Categories
  burgers: 'Burgers',
  tacos: 'Tacos',
  drinks: 'Drinks',
  sides: 'Sides',
  desserts: 'Desserts',
  'main courses': 'Main Courses',
  pizza: 'Pizza',
  chips: 'Chips',
  fillettes: 'Fillettes',
  milkshake: 'Milkshake',
  barbecue: 'Barbecue',

  // Chat/Barista AI
  talkToBaristaAI: 'Talk to Barista AI',
  baristaAIIntro: 'Ask me anything about our menu or becoming a BigPac vendor!',
  typeYourMessage: 'Type your message...',
  send: 'Send',
  aiResponse: 'AI Response',

  // Image Generation
  generateImage: 'Generate Image',
  imageGenIntro: 'Describe an image you want to create for marketing or menu visuals.',
  describeYourImage: 'Describe your image...',
  generate: 'Generate',
  generatingImage: 'Generating image...',
  imageSize: 'Image Size',
  selectImageSize: 'Select image size:',
  '1K': '1K',
  '2K': '2K',
  '4K': '4K',
  imageDisplay: 'Generated Image',
  prompt: 'Prompt',
  noImageGenerated: 'No image generated yet.',
  uploadImageForEditing: 'Upload Image for Editing',
  or: 'or',
  dragAndDrop: 'Drag & drop an image here',
  browseFiles: 'Browse files',
  removeImage: 'Remove Image',
  processingImage: 'Processing image...',
  editImageAi: 'Edit Image',

  // NEW Photo Studio specific translations
  photoStudio: 'BigPac Photo Studio',
  aiImageProcessing: 'AI Image Processing',
  menuPhotoManagement: 'Menu Photo Management',
  uploadedImagePreview: 'Uploaded Image Preview',
  uploadOrGenerate: 'Upload to Edit or Describe to Generate',
  aiInstructions: 'AI Instructions',
  uploadNewPhoto: 'Upload New Photo',
  menuItemImageUpdated: 'Menu item image updated successfully!',
  menuItemImageUploadError: 'Failed to upload menu item image.',
  aiImageProcessingIntro: 'Enhance your product photos! Upload an image to remove backgrounds, clean up imperfections, or simply generate new marketing visuals by typing instructions.',
  imageGenPromptLabel: 'Describe the image you want to generate:',
  describeYourImageDetailed: "e.g., 'a delicious gourmet burger with a clean white background, studio lighting', or 'a fluffy pancake stack with berries and syrup on a wooden table'",
  imageEditPromptLabel: 'Describe how to edit the uploaded image:',
  imageEditPromptRequired: 'Please provide instructions on how to edit the image.',
  imageEditPromptDetailed: "e.g., 'remove the background, clean up any smudges, and place the product on a subtle grey surface', or 'brighten the image, enhance the colors, and ensure a professional look'",
  manageYourCurrentMenuPhotos: 'View and update the photos currently used for your menu items.',
  applyToMenuItem: 'Apply Generated Image to Menu Item',
  selectMenuItem: 'Select a Menu Item',
  selectMenuItemPlaceholder: 'Choose a menu item...',
  applyToSelectedItem: 'Apply to Selected Item',
  generateImageAndSelectItemFirst: 'Please generate an image and select a menu item first.',
  magicAiFix: '✨ Magic AI Fix',
  magicFixInstruction: 'Remove the background and clean up this product photo to look like a professional studio shot on a plain white background.',
  targetForEditing: 'Target for editing',
  onlyImageFilesAllowed: 'Only image files are allowed.',
  couldNotGenerateImage: 'Could not generate or process image. Please try again.',
  failedToGenerateImageDefault: 'Failed to generate image. Please try again or select a paid API key.',
  orClickToBrowse: 'or click to browse files',
  generatedOrEdited: 'Generated or Edited Image',
  noMenuItemsAvailable: 'No menu items available for management. Add items via POS Dashboard.',
  magicFixPreloaded: 'Magic Fix pre-loaded for {itemName}. Click "Edit Image" to start the AI cleanup!',


  // Vendor Application
  vendorApplicationTitle: 'Become a BigPac Vendor!',
  vendorApplicationIntro: 'Join the BigPac Eats family! We offer various vendor types to fit your business model.',
  vendorTypes: 'Our Vendor Types',
  foodTrucks: 'Food Trucks',
  foodTrucksDesc: 'Full-service mobile kitchens, perfect for large events and daily operations.',
  foodCarts: 'Food Carts',
  foodCartsDesc: 'Compact and agile, ideal for high-traffic areas and quick service.',
  airstreams: 'Airstreams',
  airstreamsDesc: 'Stylish and spacious, offering a unique, premium experience.',
  kiosks: 'Kiosks',
  kiosksDesc: 'Fixed-location setups for long-term placement in markets or malls.',
  applicationProcess: 'Application Process',
  step1: 'Step 1: Submit Inquiry',
  step1Desc: 'Fill out our online inquiry form with your business details and preferred vendor type.',
  step2: 'Step 2: Review & Interview',
  step2Desc: 'Our team will review your application and schedule an interview to discuss your vision.',
  step3: 'Step 3: Onboarding & Setup',
  step3Desc: 'Once approved, we\'ll guide you through setting up your BigPac Eats operation.',
  requirements: 'Requirements',
  requirementsDesc1: 'Valid business license and permits.',
  requirementsDesc2: 'Proof of commercial kitchen insurance.',
  requirementsDesc3: 'Compliance with all health and safety regulations.',
  applyNow: 'Apply Now',

  // NEW: Vendor Application Form specific translations
  businessName: 'Business Name',
  contactPerson: 'Contact Person',
  emailAddress: 'Email Address',
  phoneNumber: 'Phone Number',
  preferredVendorType: 'Preferred Vendor Type',
  selectPreferredVendorType: 'Select a vendor type',
  message: 'Message',
  messageOptional: 'Optional message or questions',
  submitApplication: 'Submit Application',
  applicationSubmittedSuccessfully: 'Your application has been submitted successfully!',
  backToVendorDashboardFromForm: 'Back to Vendor Dashboard',

  // UI Modes
  selectUIMode: 'Select UI Mode:',
  customer: 'Customer',
  vendor: 'Vendor',
  admin: 'Admin',
  foodFestival: 'Food Festival Portal',
  streetFestival: 'Street Festival Portal',

  // NEW: Shop Management
  shopManagement: 'Shop Management',
  shopManagementIntro: 'Register new BigPac shop locations and assign them to managers. Keep track of all your physical outlets.',
  registerNewShop: 'Register New Shop',
  editShop: 'Edit Shop',
  shopName: 'Shop Name',
  enterShopName: 'e.g., BigPac Central Kitchen',
  shopLocation: 'Shop Location',
  enterShopLocation: 'e.g., 123 Main St, Anytown',
  managerRegistrationId: 'Manager Registration ID',
  enterManagerId: 'e.g., MGR-001-XYZ',
  latitude: 'Latitude',
  enterLatitude: 'e.g., 34.0522',
  longitude: 'Longitude',
  enterLongitude: 'e.g., -118.2437',
  getCurrentLocation: 'Get Current Location',
  shopRegisteredSuccessfully: 'Shop registered successfully!',
  shopUpdatedSuccessfully: 'Shop updated successfully!',
  registeredShops: 'Registered Shops',
  noShopsRegistered: 'No shops registered yet. Use the form above to add one!',
  confirmRemoveShop: 'Are you sure you want to remove this shop?',
  shopRemovedSuccessfully: 'Shop removed successfully!',
  backToAdminDashboard: 'Back to Admin Dashboard',
  geolocationPermissionDenied: 'Geolocation permission denied. Please enable location services for this site in your browser settings.',
  geolocationUnavailable: 'Geolocation information is unavailable. Please try again later.',
  geolocationRequestTimedOut: 'The request to get user location timed out.',
  geolocationUnknownError: 'An unknown error occurred while getting geolocation.',
  geolocationNotSupported: 'Geolocation is not supported by your browser.',
  retryGeolocation: 'Retry Geolocation',
  viewMenu: 'View Menu',
  menuConnectedSuccessfully: 'Menu interface connected for {shopName}. This shop will use the globally managed BigPac menu.',
  notAvailable: 'N/A',

  // NEW: Checkout & Delivery
  checkout: 'Checkout',
  customerAddress: 'Delivery Address',
  enterFullAddress: 'Enter your street, city, and zip code',
  selectPaymentMethod: 'Select Payment Method',
  stripeCreditCard: 'Stripe (Credit Card)',
  adyenCreditCard: 'Adyen (Credit Card)',
  paypalPaymentMethod: 'PayPal',
  payAtPickupDelivery: 'Pay at Pickup/Delivery',
  proceedToPayment: 'Proceed to Payment',
  processingPayment: 'Processing...',
  deliveryOptions: 'Delivery Options',
  pickup: 'Pickup',
  truckitDelivery: 'Truckit Delivery',
  deliveryDetails: 'Delivery Details',
  storeLocation: 'Store Location',
  currentLocation: 'Your Location',
  distanceToStore: 'Distance to Store',
  getMyLocation: 'Get My Location',
  geolocationCalculating: 'Calculating distance...',
  deliveryFee: 'Delivery Fee',
  minDeliveryFee: 'Minimum Delivery Fee',
  deliveryRatePerMile: 'per mile',
  miles: 'miles',
  cartTotal: 'Cart Total',
  tax: 'Tax',
  vat: 'VAT',
  finalTotal: 'Final Total',
  orderPlacedSuccessPickup: 'Your order has been placed successfully! Please pay at pickup. Total includes tax and VAT.',
  orderPlacedSuccessDelivery: 'Your order has been placed successfully! Your Truckit delivery is on its way! Total includes tax and VAT.',
  orderPlacedSuccessGenericOnline: 'Your online payment has been processed successfully! Total includes tax and VAT.',
  outOfDeliveryZone: 'You are outside our delivery zone ({{radius}} miles radius from the store).',
  accountType: 'Account Type',
  personal: 'Personal',
  business: 'Business',
  nextStep: 'Next Step',
  previousStep: 'Previous Step',
  completeOrder: 'Complete Order',
  confirmCashPayment: 'Accept Cash Payment & Deliver',
  orderConfirmation: 'Order Confirmed!',
  orderReadyNotice: 'BigPac is preparing your items.',
  trackOrder: 'Track Order',
  successMsg: 'Your feast is on its way!',
  locationIdentified: 'Location Identified',
  locationUnknown: 'Location unknown',
  findMyLocation: 'Find My Location',
  enterYourAddressForDelivery: 'Enter your address for delivery options, or find your current location.',
  searchAddress: 'Search for your address...', // NEW

  // NEW: Order Tracking
  trackingTitle: 'Order Tracker',
  orderStatus: 'Current Status',
  orderReceived: 'Order Received',
  orderPreparing: 'Preparing Your Food',
  orderOutForDelivery: 'Out for Delivery',
  orderArrived: 'Arrived!',
  estimatedArrival: 'Estimated Arrival',
  minutes: 'minutes',
  riderName: 'BigPac Rider',
  riderStatus: 'En route to your location',
  totalItems: 'Total Items',
  viewOnMap: 'View Route',
  orderSummary: 'Order Summary',
  hideOnMap: 'Hide on Map',

  // NEW: Country selection for Tax/VAT
  selectCountry: 'Select Country',
  country: 'Country',
  countryUS: 'United States',
  countryUK: 'United Kingdom',
  countryCA: 'Canada',
  countryEU: 'European Union',
  countryAU: 'Australia',
  countryNZ: 'New Zealand',
  countryJP: 'Japan',
  countryROW: 'Rest of World',
  detectedCountry: 'Detected Country',

  // NEW: Map Display
  deliveryZoneMap: 'Delivery Zone Map',
  loadingMap: 'Loading map',

  // NEW: Supply Chain & Grocery
  supplyChain: 'Supply Chain',
  groceryConnector: 'Grocery Store Connector',
  groceryConnectorIntro: 'Link local grocery stores to your location for direct supply replenishment. Optimize your inventory with real-time partner connections.',
  nearbyGroceries: 'Nearby Supply Partners',
  linkToStore: 'Link Location',
  linked: 'Linked',
  requestSupplies: 'Request Supplies',
  essentialIngredients: 'Essential Ingredients',
  freshProduce: 'Fresh Produce',
  meatAndDairy: 'Meat & Dairy',
  dryGoods: 'Dry Goods',
  connectingToStore: 'Connecting to {storeName}...',
  supplyRequestSent: 'Restock request sent to {storeName}! You will receive a notification once confirmed.',
  noNearbyPartners: 'No registered grocery partners found near your current location. Contact BigPac Admin to add local suppliers.',
  distanceLabel: 'Distance: {distance} miles',

  // NEW: Payment Integrations
  paymentIntegrations: 'Payment Integrations',
  paymentIntegrationsIntro: 'Manage the connection of various payment gateways for BigPac Eats vendors and the central platform.',
  stripe: 'Stripe',
  paypal: 'PayPal',
  adyen: 'Adyen',
  bigpacCentralAccount: 'BigPac Central Account',
  addAccount: 'Add Account',
  connectAccount: 'Connect Account',
  disconnectAccount: 'Disconnect Account',
  accountConnectedSuccessfully: '{gatewayName} account connected successfully!',
  accountDisconnectedSuccessfully: '{gatewayName} account disconnected.',
  connected: 'Connected',
  notConnected: 'Not Connected',
  accountName: 'Account Name',
  enterAccountName: 'e.g., My Business Stripe',
  apiKey: 'API Key',
  enterApiKey: 'Enter your API Key',
  merchantId: 'Merchant ID',
  enterMerchantId: 'Enter your Merchant ID',
  clientId: 'Client ID',
  enterClientId: 'Enter your Client ID',
  clientSecret: 'Client Secret',
  enterClientSecret: 'Enter your Client Secret',
  bigpacCentralAccountDetailsInfo: 'This account represents the central BigPac Eats payment processing, no specific credentials needed for connection here.',
  confirmDisconnectAccount: 'Are you sure you want to disconnect the {gatewayName} account?',

  // NEW: App Store Management
  appStoreManagement: 'App StoreManagement',
  appStoreManagementIntro: 'Oversee and manage BigPac Eats mobile application listings on Google Play Store and Apple App Store.',
  googlePlayStore: 'Google Play Store',
  appleAppStore: 'Apple App Store',
  appStatus: 'Status',
  appVersion: 'Version',
  lastUpdated: 'Last Updated',
  openConsole: 'Open Console',
  viewStoreListing: 'View Store Listing',
  manageListing: 'Manage Listing',
  updateListing: 'Update Listing',
  publishUpdate: 'Publish Update',
  appMetadata: 'App Metadata',
  appDescription: 'App Description',
  enterAppDescription: 'e.g., The official BigPac Eats mobile app!',
  releaseNotes: 'Release Notes',
  enterReleaseNotes: 'e.g., Bug fixes and performance improvements.',
  versionNumber: 'Version Number',
  enterVersionNumber: 'e.g., 1.0.1',
  listingUpdatedSuccessfully: '{storeName} listing updated successfully!',
  listingPublishedSuccessfully: '{storeName} listing published successfully!',
  inReview: 'In Review',
  published: 'Published',
  draft: 'Draft',
  rejected: 'Rejected',
  confirmPublish: 'Are you sure you want to publish this update to the {storeName}?',
  confirmRevertToDraft: 'Are you sure you want to revert the {storeName} listing to a draft?',
  revertToDraft: 'Revert to Draft',

  // NEW: Google Search Link
  learnMoreAboutBigPac: 'Learn More about BigPac Eats',

  // NEW: Admin Dashboard Specific
  adminDashboardIntro: 'Welcome to your BigPac Eats Admin portal. This interface provides a centralized view for managing global platform settings, vendor operations, and app distribution.',
  platformOverview: 'Platform Overview',
  totalVendors: 'Total Vendors',
  activeShops: 'Active Shops',
  totalPlatformRevenue: 'Total Platform Revenue (Lifetime)',
  pendingApplications: 'Pending Applications',
  posDashboardShortDesc: 'Oversee sales, orders, and menu items.',
  shopManagementShortDesc: 'Register and manage BigPac shop locations.',
  paymentIntegrationsShortDesc: 'Manage payment gateway accounts.',
  appStoreManagementShortDesc: 'Manage mobile app listings and versions.',

  // NEW: Location Display Widget Specific
  myCurrentLocation: 'My Current Location',
  locationNotAvailableYet: 'Location not available yet. Click "Find My Location" to get started.',
};

// Define the shape of the context value
interface TranslationContextType {
  t: (key: string, options?: { [key: string]: string | number }) => string;
}

export const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

// Translation Provider Component
interface TranslationProviderProps {
  children: ReactNode;
}

export const TranslationProvider: React.FC<TranslationProviderProps> = ({ children }) => {
  const t = useCallback((key: string, options?: { [key: string]: string | number }) => {
    let message = translations[key] || key;
    if (options) {
      for (const optKey in options) {
        message = message.replace(`{{${optKey}}}`, String(options[optKey]));
      }
    }
    return message; // Fallback to key if translation not found
  }, []);

  return (
    <TranslationContext.Provider value={{ t }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};