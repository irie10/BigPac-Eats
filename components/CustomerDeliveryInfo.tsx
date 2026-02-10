

import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import { MapPinIcon, ArrowPathIcon, CheckCircleIcon, XMarkIcon, BuildingStorefrontIcon, MobilePhoneIcon } from './Icons';

// --- Google Maps Type Declarations (Replicated for module visibility) ---
// These are centralized in App.tsx, but often need to be explicitly available
// in consuming modules that use import/export.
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

interface CustomerDeliveryInfoProps {
  customerAddress: string;
  setCustomerAddress: (address: string) => void;
  userLatitude: number | null;
  setUserLatitude: (lat: number | null) => void; // NEW
  userLongitude: number | null;
  setUserLongitude: (lng: number | null) => void; // NEW
  calculatedDeliveryDistance: number | null;
  isGettingLocation: boolean;
  locationError: string | null;
  isWithinDeliveryZone: boolean | null;
  handleGetLocationForDelivery: () => void;
  deliveryRadiusMiles: number;
  storeLocationName: string;
  storeLocationLat: number;
  storeLocationLng: number;
  isGoogleMapsLoaded: boolean;
}

const CustomerDeliveryInfo: React.FC<CustomerDeliveryInfoProps> = ({
  customerAddress,
  setCustomerAddress,
  userLatitude,
  setUserLatitude, // NEW
  userLongitude,
  setUserLongitude, // NEW
  calculatedDeliveryDistance,
  isGettingLocation,
  locationError,
  isWithinDeliveryZone,
  handleGetLocationForDelivery,
  deliveryRadiusMiles,
  storeLocationName,
  storeLocationLat,
  storeLocationLng,
  isGoogleMapsLoaded,
}) => {
  const { t } = useTranslation();
  const [showMap, setShowMap] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const addressInputRef = useRef<HTMLInputElement>(null); // Ref for the address input
  const googleMap = useRef<google.maps.Map | null>(null); 
  const storeMarker = useRef<google.maps.Marker | null>(null);
  const userMarker = useRef<google.maps.Marker | null>(null);
  const deliveryCircle = useRef<google.maps.Circle | null>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null); // Ref for Autocomplete

  // Effect to initialize the map only once when the container is ready AND Google Maps API is loaded
  useEffect(() => {
    if (mapRef.current && isGoogleMapsLoaded && !googleMap.current) {
      const defaultCenter = { lat: storeLocationLat, lng: storeLocationLng };
      googleMap.current = new window.google.maps.Map(mapRef.current, {
        center: defaultCenter,
        zoom: 12,
        disableDefaultUI: true,
        zoomControl: false,
        streetViewControl: false,
        mapTypeControl: false,
        fullscreenControl: false,
      });

      storeMarker.current = new window.google.maps.Marker({
        position: defaultCenter,
        map: googleMap.current,
        title: storeLocationName,
        icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            fillColor: '#FACC15',
            fillOpacity: 1,
            strokeColor: '#000',
            strokeWeight: 1,
            scale: 6,
        }
      });

      deliveryCircle.current = new window.google.maps.Circle({
        strokeColor: '#EF4444',
        strokeOpacity: 0.8,
        strokeWeight: 2,
        fillColor: '#EF4444',
        fillOpacity: 0.15,
        map: googleMap.current,
        center: defaultCenter,
        radius: deliveryRadiusMiles * 1609.34, // Convert miles to meters
      });

      // Initial user marker if location is available
      if (userLatitude && userLongitude) {
        userMarker.current = new window.google.maps.Marker({
            position: { lat: userLatitude, lng: userLongitude },
            map: googleMap.current,
            title: t('currentLocation'),
            icon: {
                path: window.google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
                fillColor: '#4CAF50',
                fillOpacity: 1,
                strokeColor: '#000',
                strokeWeight: 1,
                scale: 6,
            }
        });
      }
      console.log("Google Map initialized.");
    }
  }, [isGoogleMapsLoaded, mapRef, storeLocationLat, storeLocationLng, storeLocationName, deliveryRadiusMiles, userLatitude, userLongitude, t]);

  // Effect to initialize Google Places Autocomplete
  useEffect(() => {
    let autocompleteListener: google.maps.MapsEventListener | null = null;

    if (isGoogleMapsLoaded && addressInputRef.current && window.google.maps.places) {
      autocompleteRef.current = new window.google.maps.places.Autocomplete(
        addressInputRef.current,
        {
          types: ['address'], // Restrict to address predictions
          componentRestrictions: { country: ['us', 'gb', 'ca', 'au'] }, // Optional: restrict to certain countries
          fields: ['formatted_address', 'geometry.location'], // Request specific fields
        }
      );

      autocompleteListener = autocompleteRef.current.addListener('place_changed', () => {
        const place = autocompleteRef.current?.getPlace();
        if (place?.geometry?.location) {
          const lat = place.geometry.location.lat();
          const lng = place.geometry.location.lng();
          setCustomerAddress(place.formatted_address || '');
          setUserLatitude(lat);
          setUserLongitude(lng);
        } else {
          setCustomerAddress(addressInputRef.current?.value || '');
          setUserLatitude(null);
          setUserLongitude(null);
        }
      });
      console.log('Google Places Autocomplete initialized.');
    }

    return () => {
      if (autocompleteListener) {
        window.google.maps.event.removeListener(autocompleteListener);
        console.log('Google Places Autocomplete listener removed.');
      }
    };
  }, [isGoogleMapsLoaded, setCustomerAddress, setUserLatitude, setUserLongitude]);

  // Effect to update user marker and map bounds when user location changes or map visibility toggles
  useEffect(() => {
    if (showMap && googleMap.current && isGoogleMapsLoaded) {
      const defaultCenter = { lat: storeLocationLat, lng: storeLocationLng };
      const userLatLng = userLatitude && userLongitude ? { lat: userLatitude, lng: userLongitude } : null;

      // Update store marker (position and visibility)
      if (storeMarker.current) {
        storeMarker.current.setPosition(defaultCenter);
        storeMarker.current.setMap(googleMap.current);
      } else {
        storeMarker.current = new window.google.maps.Marker({
          position: defaultCenter,
          map: googleMap.current,
          title: storeLocationName,
          icon: {
              path: window.google.maps.SymbolPath.CIRCLE,
              fillColor: '#FACC15',
              fillOpacity: 1,
              strokeColor: '#000',
              strokeWeight: 1,
              scale: 6,
          }
        });
      }

      // Update user marker (position and visibility)
      if (userLatLng) {
        if (userMarker.current) {
          userMarker.current.setPosition(userLatLng);
          userMarker.current.setMap(googleMap.current);
        } else {
          userMarker.current = new window.google.maps.Marker({
              position: userLatLng,
              map: googleMap.current,
              title: t('currentLocation'),
              icon: {
                  path: window.google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
                  fillColor: '#4CAF50',
                  fillOpacity: 1,
                  strokeColor: '#000',
                  strokeWeight: 1,
                  scale: 6,
              }
          });
        }
      } else {
        userMarker.current?.setMap(null); // Hide user marker if no location
      }

      // Update delivery circle (center and radius)
      if (deliveryCircle.current) {
        deliveryCircle.current.setCenter(defaultCenter);
        deliveryCircle.current.setRadius(deliveryRadiusMiles * 1609.34);
        deliveryCircle.current.setMap(googleMap.current);
      } else {
        deliveryCircle.current = new window.google.maps.Circle({
          strokeColor: '#EF4444',
          strokeOpacity: 0.8,
          strokeWeight: 2,
          fillColor: '#EF4444',
          fillOpacity: 0.15,
          map: googleMap.current,
          center: defaultCenter,
          radius: deliveryRadiusMiles * 1609.34,
        });
      }

      // Adjust map bounds to fit both store and user (if user location is available)
      const bounds = new window.google.maps.LatLngBounds();
      bounds.extend(defaultCenter);
      if (userLatLng) {
        bounds.extend(userLatLng);
      }
      googleMap.current.fitBounds(bounds);
      console.log("Google Map updated with latest locations.");
    }
    // Optionally hide map elements if map is not visible
    if (!showMap) {
        storeMarker.current?.setMap(null);
        userMarker.current?.setMap(null);
        deliveryCircle.current?.setMap(null);
    } 

  }, [showMap, isGoogleMapsLoaded, userLatitude, userLongitude, storeLocationLat, storeLocationLng, storeLocationName, deliveryRadiusMiles, t]);


  const toggleMapVisibility = useCallback(() => {
    setShowMap(prev => !prev);
  }, []);


  return (
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-md mb-8">
      <h3 className="text-2xl font-bold text-[#FACC15] mb-4 flex items-center gap-2">
        <MapPinIcon className="w-7 h-7" /> {t('deliveryInformation')}
      </h3>
      <p className="text-gray-400 mb-4">{t('enterYourAddressForDelivery')}</p>

      <div className="space-y-4">
        <div>
          <label htmlFor="autocomplete-address-input" className="block text-sm font-bold text-gray-300 mb-2">{t('customerAddress')}</label>
          <input
            type="text"
            id="autocomplete-address-input" // Use this ID for Places Autocomplete
            ref={addressInputRef}
            value={customerAddress}
            onChange={(e) => setCustomerAddress(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 focus:ring-2 focus:ring-[#FACC15] outline-none"
            placeholder={t('searchAddress')} // Use new translation key
            aria-label={t('customerAddress')}
          />
        </div>

        <button
          onClick={handleGetLocationForDelivery}
          disabled={isGettingLocation}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          aria-label={t('findMyLocation')}
        >
          {isGettingLocation ? (
            <ArrowPathIcon className="w-5 h-5 animate-spin" />
          ) : (
            <MapPinIcon className="w-5 h-5" />
          )}
          {isGettingLocation ? t('geolocationCalculating') : t('findMyLocation')}
        </button>

        {locationError && <p className="text-red-400 text-sm mt-2 flex items-center gap-2"><XMarkIcon className="w-5 h-5"/> {locationError}</p>}

        {(userLatitude && userLongitude) && (
          <div className="bg-gray-900 p-4 rounded-xl border border-gray-700 space-y-2 mt-4">
            <div className="flex justify-between text-sm">
                <span className="font-bold text-gray-400">{t('storeLocation')}</span>
                <span>{storeLocationName}</span>
            </div>
            <div className="flex justify-between text-sm">
                <span className="font-bold text-gray-400">{t('currentLocation')}</span>
                <span>{userLatitude.toFixed(4)}, {userLongitude.toFixed(4)}</span>
            </div>
            {calculatedDeliveryDistance !== null && (
              <div className="flex justify-between text-sm">
                <span className="font-bold text-gray-400">{t('distanceToStore')}</span>
                <span className="text-[#FACC15] font-black">{calculatedDeliveryDistance.toFixed(1)} {t('miles')}</span>
              </div>
            )}
            <div className="flex justify-between items-center text-sm font-bold">
                <span className="text-gray-400">{t('deliveryZone')}</span>
                {isWithinDeliveryZone ? (
                    <span className="text-green-400 flex items-center gap-1"><CheckCircleIcon className="w-5 h-5"/> {t('withinDeliveryZone')}</span>
                ) : (
                    <span className="text-red-400 flex items-center gap-1"><XMarkIcon className="w-5 h-5"/> {t('outOfDeliveryZone', { radius: deliveryRadiusMiles })}</span>
                )}
            </div>
            <button onClick={toggleMapVisibility} className="w-full text-xs text-gray-500 hover:text-[#FACC15] mt-3 underline">
                {showMap ? t('hideOnMap') : t('viewOnMap')}
            </button>
          </div>
        )}

        {/* The map container will only be rendered if showMap is true,
            and actual map initialization will happen when isGoogleMapsLoaded is also true */}
        {showMap && (
          <div ref={mapRef} className="w-full h-64 mt-4 rounded-xl border border-gray-700" aria-label={t('deliveryZoneMap')} role="img">
            {!isGoogleMapsLoaded && (
                <div className="flex items-center justify-center h-full text-gray-500 animate-pulse">
                    <ArrowPathIcon className="w-6 h-6 mr-2" /> {t('loadingMap')}...
                </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerDeliveryInfo;