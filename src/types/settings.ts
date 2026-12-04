/**
 * Good Things Co. — Centralized Store Settings & Business Configuration Types
 */

export interface BusinessSettings {
  brandName: string;
  supportEmail: string;
  supportPhone: string;
}

export interface ShippingAreaRate {
  id: string;
  name: string;
  description?: string;
  fee: number; // Bike delivery fee
  carFee?: number; // Optional custom car delivery fee
  vanFee?: number; // Optional custom van delivery fee
  estimatedDeliveryTime?: string;
  enabled?: boolean;
}

export interface CustomStateDeliveryConfig {
  id: string;
  stateName: string;
  enabled: boolean;
  defaultFee: number;
  estimatedDeliveryTime?: string;
  areas?: ShippingAreaRate[];
}

export interface ZoneDeliverySettings {
  enabled: boolean;
  fee: number;
  estimatedMinDays: number;
  estimatedMaxDays: number;
  label?: string;
  notice?: string;
  areas?: ShippingAreaRate[];
}

export interface InternationalDeliverySettings {
  enabled: boolean;
  mode: 'quote-required' | 'fixed';
  fee: number;
  estimatedMinDays: number;
  estimatedMaxDays: number;
  notice?: string;
}

export interface VehiclePricingSettings {
  carSurcharge: number;
  vanSurcharge: number;
  airFreightRate: number;
  lagosDeliveryEstimate: string;
  outsideLagosDeliveryEstimate: string;
  airFreightDeliveryEstimate: string;
}

export const DEFAULT_VEHICLE_SETTINGS: VehiclePricingSettings = {
  carSurcharge: 3000,
  vanSurcharge: 8000,
  airFreightRate: 15000,
  lagosDeliveryEstimate: '2 – 5 Working Days',
  outsideLagosDeliveryEstimate: '5 – 14 Working Days',
  airFreightDeliveryEstimate: '2 – 4 Working Days',
};

export interface ShippingSettings {
  lagos: ZoneDeliverySettings;
  otherNigeria: ZoneDeliverySettings;
  customStates?: CustomStateDeliveryConfig[];
  vehicles?: VehiclePricingSettings;
  international: InternationalDeliverySettings;
}

export interface AbandonedCheckoutSettings {
  abandonedAfterMinutes: number;
  reminderDelaysHours: number[];
  maxReminders: number;
  resumeExpiryDays: number;
}

export interface QuoteDefaultsSettings {
  corporateDefaultValidityDays: number;
  customDefaultValidityDays: number;
}

export interface PackagingOptionItem {
  id: string;
  name: string;
  description: string;
  price: number;
  badge?: string;
  enabled?: boolean;
}

export interface RibbonOptionItem {
  id: string;
  name: string;
  hex: string;
  enabled?: boolean;
}

export interface PackagingSettings {
  giftBoxFee: number;
  linenBagFee: number;
  woodenBoxFee: number;
  pouchFee: number;
  options?: PackagingOptionItem[];
  ribbons?: RibbonOptionItem[];
}

export interface StoreSettings {
  business: BusinessSettings;
  shipping: ShippingSettings;
  packaging?: PackagingSettings;
  abandonedCheckout: AbandonedCheckoutSettings;
  quotes: QuoteDefaultsSettings;
  updatedAt: string;
  updatedBy: string;
}

export interface PublicZoneDeliveryConfig {
  enabled: boolean;
  fee: number;
  estimatedDeliveryTime: string;
  label: string;
  notice?: string;
  areas?: ShippingAreaRate[];
}

export interface PublicInternationalDeliveryConfig extends PublicZoneDeliveryConfig {
  mode: 'quote-required' | 'fixed';
  requiresQuote: boolean;
}

export interface PublicStoreSettings {
  business: BusinessSettings;
  shipping: {
    lagos: PublicZoneDeliveryConfig;
    otherNigeria: PublicZoneDeliveryConfig;
    customStates?: CustomStateDeliveryConfig[];
    vehicles?: VehiclePricingSettings;
    international: PublicInternationalDeliveryConfig;
  };
  packaging?: PackagingSettings;
}

export const DEFAULT_LAGOS_SHIPPING_AREAS: ShippingAreaRate[] = [
  {
    id: 'lagos-ikoyi-obalende-sura',
    name: 'Ikoyi, Obalende, Sura',
    description: "YOU'LL BE REQUIRED TO RECEIVE AT ESTATE GATE IF BIKES AREN'T ALLOWED 24-48HRS",
    fee: 2000,
    estimatedDeliveryTime: '24 - 48 Business Hours',
    enabled: true,
  },
  {
    id: 'lagos-vi-island-lekki1',
    name: 'VI, Lagos Island, Lekki 1 EST; Isale-eko',
    description: "YOU'LL BE REQUIRED TO RECEIVE AT EST GATE IF BIKES AREN'T ALLOWED 24-48HRS",
    fee: 2500,
    estimatedDeliveryTime: '24 - 48 Business Hours',
    enabled: true,
  },
  {
    id: 'lagos-marwa-ikate-osapa',
    name: 'Marwa to Ikate, Osapa, ologolo, Igbo efon',
    description: "YOU'LL RECEIVE AT GATE IF BIKES AREN'T ALLOWED 24-48HRS",
    fee: 3000,
    estimatedDeliveryTime: '24 - 48 Business Hours',
    enabled: true,
  },
  {
    id: 'lagos-iddo-apapa-surulere',
    name: 'IDDO, APAPA, EBUTE-META, SURULERE, YABA, IWAYA, ALAGBOMEJI, OBANIKORO, ILUPEJU',
    description: '24-48hrs dispatch window',
    fee: 3500,
    estimatedDeliveryTime: '24 - 48 Business Hours',
    enabled: true,
  },
  {
    id: 'lagos-chevron-ikeja-magodo',
    name: 'CHEVRON, IKEJA, MAGODO 2, SHAGINSHA, OSHODI, IKOSI, MUSHIN, ILASA',
    description: '24-48HRS dispatch window',
    fee: 4000,
    estimatedDeliveryTime: '24 - 48 Business Hours',
    enabled: true,
  },
  {
    id: 'lagos-gbagada-ketu-maryland',
    name: 'GBAGADA, KETU, OGUDU, ANTHONY, MARYLAND',
    description: '24-48hrs dispatch window',
    fee: 4000,
    estimatedDeliveryTime: '24 - 48 Business Hours',
    enabled: true,
  },
  {
    id: 'lagos-abraham-adesanya-vgc',
    name: 'Abraham Adesanya, VGC',
    description: "YOU'LL BE REQUIRED TO RECEIVE AT EST GATE IF BIKES AREN'T ALLOWED 24-48HRS",
    fee: 5000,
    estimatedDeliveryTime: '24 - 48 Business Hours',
    enabled: true,
  },
  {
    id: 'lagos-dopemu-iyana-ipaja-festac',
    name: 'DOPEMU, IYANA-IPAJA, ILE-EPO, OMOLE 1, ISHERI, BERGER, OJODU, MAGODO 1, ISOLO, FESTAC, ALAKIJA, IKOTUN, LASU, EJIGBO',
    description: '24-48HRS dispatch window',
    fee: 6000,
    estimatedDeliveryTime: '24 - 48 Business Hours',
    enabled: true,
  },
  {
    id: 'lagos-iju-agege-ikorodu',
    name: 'IJU, AGEGE, OGBA, OMOLE 2, FAGBA, OKO-OBA, ISHERI-PIPELINE, OKOTA, IDIMU, IKORODU BEFORE THE GARAGE',
    description: '24-48HRS dispatch window',
    fee: 6000,
    estimatedDeliveryTime: '24 - 48 Business Hours',
    enabled: true,
  },
];

export const DEFAULT_CUSTOM_STATES: CustomStateDeliveryConfig[] = [
  { id: 'state-abia', stateName: 'Abia', enabled: true, defaultFee: 12000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-adamawa', stateName: 'Adamawa', enabled: true, defaultFee: 20000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-akwa-ibom', stateName: 'Akwa Ibom', enabled: true, defaultFee: 14000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-anambra', stateName: 'Anambra', enabled: true, defaultFee: 12000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-bauchi', stateName: 'Bauchi', enabled: true, defaultFee: 17000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-bayelsa', stateName: 'Bayelsa', enabled: true, defaultFee: 15000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-benue', stateName: 'Benue', enabled: true, defaultFee: 15000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-borno', stateName: 'Borno', enabled: true, defaultFee: 22000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-cross-river', stateName: 'Cross River', enabled: true, defaultFee: 15000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-delta', stateName: 'Delta', enabled: true, defaultFee: 11000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-ebonyi', stateName: 'Ebonyi', enabled: true, defaultFee: 14000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-edo', stateName: 'Edo', enabled: true, defaultFee: 9000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-ekiti', stateName: 'Ekiti', enabled: true, defaultFee: 7000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-enugu', stateName: 'Enugu', enabled: true, defaultFee: 12000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-gombe', stateName: 'Gombe', enabled: true, defaultFee: 18000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-imo', stateName: 'Imo', enabled: true, defaultFee: 12000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-jigawa', stateName: 'Jigawa', enabled: true, defaultFee: 18000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-kaduna', stateName: 'Kaduna', enabled: true, defaultFee: 15000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-kano', stateName: 'Kano', enabled: true, defaultFee: 16000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-katsina', stateName: 'Katsina', enabled: true, defaultFee: 18000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-kebbi', stateName: 'Kebbi', enabled: true, defaultFee: 20000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-kogi', stateName: 'Kogi', enabled: true, defaultFee: 10000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-kwara', stateName: 'Kwara', enabled: true, defaultFee: 9000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-nasarawa', stateName: 'Nasarawa', enabled: true, defaultFee: 14000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-niger', stateName: 'Niger', enabled: true, defaultFee: 14000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-ogun', stateName: 'Ogun', enabled: true, defaultFee: 6000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-ondo', stateName: 'Ondo', enabled: true, defaultFee: 8000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-osun', stateName: 'Osun', enabled: true, defaultFee: 7000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-oyo', stateName: 'Oyo', enabled: true, defaultFee: 7000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-plateau', stateName: 'Plateau', enabled: true, defaultFee: 16000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-rivers', stateName: 'Rivers', enabled: true, defaultFee: 13000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-sokoto', stateName: 'Sokoto', enabled: true, defaultFee: 20000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-taraba', stateName: 'Taraba', enabled: true, defaultFee: 20000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-yobe', stateName: 'Yobe', enabled: true, defaultFee: 21000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-zamfara', stateName: 'Zamfara', enabled: true, defaultFee: 19000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
  { id: 'state-fct-abuja', stateName: 'FCT (Abuja)', enabled: true, defaultFee: 12000, estimatedDeliveryTime: '5 – 14 Working Days', areas: [] },
];

export const DEFAULT_PACKAGING_OPTIONS: PackagingOptionItem[] = [];

export const DEFAULT_RIBBON_OPTIONS: RibbonOptionItem[] = [];

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  business: {
    brandName: 'Good Things Co.',
    supportEmail: 'concierge@goodthingsco.ng',
    supportPhone: '+234 800 GOOD THINGS',
  },
  shipping: {
    lagos: {
      enabled: true,
      fee: 2000,
      estimatedMinDays: 1,
      estimatedMaxDays: 2,
      label: 'Lagos Delivery',
      notice: 'Direct courier delivery across Lagos mainland and island',
      areas: DEFAULT_LAGOS_SHIPPING_AREAS,
    },
    otherNigeria: {
      enabled: true,
      fee: 7000,
      estimatedMinDays: 3,
      estimatedMaxDays: 5,
      label: 'Other Nigerian States',
      notice: 'Interstate courier dispatch to all states across Nigeria',
    },
    customStates: DEFAULT_CUSTOM_STATES,
    vehicles: DEFAULT_VEHICLE_SETTINGS,
    international: {
      enabled: true,
      mode: 'quote-required',
      fee: 0,
      estimatedMinDays: 5,
      estimatedMaxDays: 10,
      notice: 'Worldwide courier dispatch via DHL/FedEx partner services (Quote confirmed before dispatch)',
    },
  },
  packaging: {
    giftBoxFee: 0,
    linenBagFee: 0,
    woodenBoxFee: 0,
    pouchFee: 0,
    options: [],
    ribbons: [],
  },
  abandonedCheckout: {
    abandonedAfterMinutes: 60,
    reminderDelaysHours: [1, 24],
    maxReminders: 2,
    resumeExpiryDays: 7,
  },
  quotes: {
    corporateDefaultValidityDays: 7,
    customDefaultValidityDays: 7,
  },
  updatedAt: '2026-10-01T00:00:00.000Z',
  updatedBy: 'system-default',
};

export type StoreSettingsUpdateInput = {
  business?: Partial<BusinessSettings>;
  shipping?: {
    lagos?: Partial<ZoneDeliverySettings>;
    otherNigeria?: Partial<ZoneDeliverySettings>;
    customStates?: CustomStateDeliveryConfig[];
    vehicles?: Partial<VehiclePricingSettings>;
    international?: Partial<InternationalDeliverySettings>;
  };
  packaging?: Partial<PackagingSettings>;
  abandonedCheckout?: Partial<AbandonedCheckoutSettings>;
  quotes?: Partial<QuoteDefaultsSettings>;
};
