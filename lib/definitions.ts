import { InitialPortalState } from "@/features/hooks/adminPortal/usePortalState";
import React, { ChangeEvent, ReactNode } from "react";
import { JSX } from "react/jsx-runtime";
import {DestinationResultState} from '@/components/forms/destinationForm/QuoteDestinationForm'

export type SvgProps = {
  className?: string;
};

export type IconProps = {
  className?: string;
  width?: string;
};

export type AppHeaderProps = {
  onMobileOpen?: () => void;
  navProps?: DesktopNav;
};

export type NavListItemProps = {
  id: number;
  url: string;
  text: string;
  icon?: string;
  dropDownSingle?: DropDownMenu;
  dropDownDouble?: DropDownDoubleMenu;
};


export type MobileDrawerProps = {
  onMobileClose: () => void;
};



export type DesktopCta = {
  url: string;
  text: string;
};

export type AppHeaderData = {
  desktopNav: DesktopNav;
  desktopCta: DesktopCta;
  mobileDrawer: MobileDrawer;
};


export type MobileDrawer = {
  id: number;
  heading?: string;
  icon?: string;
  list?: DrawerList;
  url?: string;
  text?: string;
}[];

type DrawerList = {
  id: number;
  url: string;
  text: string;
}[];

export type DesktopNav = {
  id: number;
  url: string;
  text: string;
  icon?: string;
  dropDownSingle?: DropDownMenu;
  dropDownDouble?: DropDownDoubleMenu;
}[];

type DropDownMenu = {
  id: number;
  url: string;
  text: string;
}[];

type DropDownDoubleMenu = {
  id: number;
  heading: string;
  menuItems: MenuItems;
}[];

type MenuItems = {
  id: number;
  text: string;
}[];

export type MobileDrawerBtnProp = {
  onMobileClose: () => void;
};

export type MobileDrawerListData = {
  heading?: string;
  icon?: string;
  list?: MobileListItems;
  url?: string;
  text?: string;
};

type MobileListItems = {
  id: number;
  url: string;
  text: string;
}[];

export type MobileDrawerItemProps = {
  url: string;
  text: string;
};

export type MobileDetailItemProps = {
  heading?: string;
  icon?: string;
  list?: MobileListItems;
};


export type HeroLayoutCardData = {
  id: number;
  icon: RecordKeyType;
  title: string;
  description: string;
  link: string;
  linkIcon: string;
}[];

export type HeroCardTypes = {
  Icon: JSX.Element;
  title: string;
  description: string;
  link: string;
  LinkIcon: JSX.Element;
};

export type AppHeroData = {
  badgeText: string;
  badgeType: string;
  headingOne: string;
  emphasis: string;
  headingTwo: string;
  description: string;
  btnPrimary: BtnProps;
  btnSecondary: BtnProps;
  quoteHeading: string;
  quoteParagraph: string;
  pickupZip: InputProps;
  deliveryZip: InputProps;
  transportType: TransportRadioProps;
  submitBtn: LabelProps;
  securityNote: LabelProps;
};

type TransportRadioProps = {
  radioOne: string;
  tipOpen: string;
  radioTwo: string;
  tipEnclosed: string;
};

type LabelProps = {
  label: string;
  icon: string;
};

type InputProps = {
  id: string;
  label: string;
  placeholder: string;
  name: string;
};

type BtnProps = {
  label: string;
  icon: string;
  url: string;
};

export type HeroBadgeProps = {
  badgeText: string;
  badgeType: string;
};

export type HeroHeadingProps = {
  headingPrimary: string;
  emphasis: string;
  headingSecondary: string;
};

export type HeroDescProp = {
  description: string;
};

export type HeroCtaProps = {
  btnPrimary: BtnData;
  btnSecondary: BtnData;
};

type BtnData = {
  label: string;
  icon: string;
  url: string;
};

export type HeroQuoteProp = {
  quoteHeading: string;
};

export type HeroQuoteParagraphProp = {
  quoteParagraph: string;
};

export type QuoteDestinationProps = {
  destinationState?: DestinationState;
  handleDestinationChange?: (e: ChangeEvent, id: string, name: string) => void;
  pickupZip: InputProps;
  deliveryZip: InputProps;
  transportType: TransportRadioProps;
  submitBtn: LabelProps;
  hideQuoteForm: (action: QuoteStateAction) => void;
  showQuoteForm: (action: QuoteStateAction) => void;
  handleActiveStep: (state: number) => void;
};

export type QuotePickupInputProps = {
  pickupZip: InputProps;
  origin: string;
  handleOriginChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSelectOrigin: (data: SelectedLocation, field: string) => void;
  originResult: DestinationResult;
  showResult: boolean;
  hideResult: (e?: React.MouseEvent<HTMLInputElement>, field?: string) => void;
  destinationErrors: ErrorState;
  updateOriginState: (newState: string) => void
};

type DestinationResult = {
  id: string;
  zip: string;
  city: string;
  state: string;
  state_name: string;
  type: string;
  county_fips: string;
  county_name: string;
  county_fips_all: string[];
  lat: number;
  lng: number;
}[];

export type SelectedLocation = {
  id: string;
  zip: string;
  city: string;
  state: string;
  state_name: string;
  type: string;
  county_fips: string;
  county_name: string;
  county_fips_all: string[];
  lat: number;
  lng: number;
};

// Create Key types for Record object type
const SHOW_DESTINATION = 'SHOW_DESTINATION'
const HIDE_DESTINATION = 'HIDE_DESTINATION'
const SHOW_VEHICLE = 'SHOW_VEHICLE'
const HIDE_VEHICLE = 'HIDE_VEHICLE'
const SHOW_CONTACT = 'SHOW_CONTACT'
const HIDE_CONTACT = 'HIDE_CONTACT'

// create QuoteAction Type
export type QuoteStateActionType = typeof SHOW_DESTINATION | typeof HIDE_DESTINATION | typeof SHOW_VEHICLE | typeof HIDE_VEHICLE | typeof SHOW_CONTACT | typeof HIDE_CONTACT

export type QuoteStateAction = {
  type: QuoteStateActionType;
  field: string;
  value: boolean;
};


export type DestinationAction = {
  type: string;
  field: string;
  value: string;
};

export type ContactsAction = {
  type: string;
  field: string;
  value: string;
};

export type DestinationState = {
  origin: string;
  destination: string;
  open: boolean;
  enclosed: boolean;
};

export type HeroSecNoteProp = {
  securityNote: LabelProps;
};


export type FooterBottomData = {
  footerInfo: FooterInfo;
  footerRights: FooterRightsProp;
  
};

export type FooterInfoProp = {
  footerInfo: FooterInfo;
};

type FooterInfo = {
  id: number;
  text: string;
}[];

export type FooterRightsProp = {
  text: string;
};

export type FooterGridData = {
  footerGridOne: FooterGridOne;
  footerGridCols: FooterGridCols;
  
};

type FooterGridOne = {
  logo: string;
  description: string;
  social: FooterGridSocial;
};

export type FooterGridOneProps = {
  Logo: JSX.Element;
  description: string;
  social: FooterGridSocial;
};

type FooterGridSocial = {
  id: number;
  icon: string;
}[];

export type FooterGridColProps = {
  heading: string;
  items: FooterGridItems;
};

type FooterGridCols = {
  id: number;
  heading: string;
  items: FooterGridItems;
}[];

type FooterGridItems = {
  id: number;
  name: string;
}[];

export type FooterColItemProp = {
  name: string;
};

export type FooterRightsData = {
  footerRights: string;
};


export type TimelineHeading = {
  badge: string;
  heading: string;
  text: string;
};

export type HeroTimelineStepsProp = {
  timelineSteps: TimelineSteps;
};

export type TimelineSteps = {
  id: number;
  count: string;
  heading: string;
  text: string;
}[];

export type HeroTimelineItemProps = {
  count: string;
  heading: string;
  text: string;
};

export type HeroTimelineCountProp = {
  count: string;
};

export type HeroTimelineContentProps = {
  heading: string;
  text: string;
};


export type SectionHeader = {
  heading: string;
  text: string;
};

export type ValueCards = {
  id: number;
  icon: RecordKeys;
  heading: string;
  text: string;
}[];

export type AboutSectionHeaderProp = {
  sectionHeader: SectionHeader;
};

export type AboutValuesGridProp = {
  valueCards: ValueCards;
};

export type AboutValuesCardProps = {
  Icon: JSX.Element;
  heading: string;
  text: string;
};

export type HeroServiceIntro = {
  heading: string;
  description: Description;
  url: string;
  link: string;
  icon: RecordKeysType;
};

type Description = {
  id: number;
  text: string;
}[];

export type HeroServiceDetails = {
  divider: RecordKeysType;
  plusIcon: RecordKeysType;
  detailsItems: DetailsItems;
};

type DetailsItems = {
  id: number;
  icon: RecordKeysType;
  heading: string;
  description: string;
}[];

export type HeroServiceDetailProps = {
  Icon: ReactNode;
  heading: string;
  description: string;
  PlusIcon: ReactNode;
};

export type DetailsItemHeadingProps = {
  Icon: ReactNode;
  heading: string;
};

export type DetailsDescriptionProp = {
  description: string;
};

export type DropDownSingleProp = {
  dropDownSingle: DropDownMenu;
};

export type DropDownSingleColProps = {
  url: string;
  text: string;
};

export type DropDownDoubleProp = {
  dropDownDouble: DropDownDoubleMenu;
};

export type DropDownDoubleColProps = {
  heading: string;
  menuItems: MenuItems;
  id: number;
};

export type DropDownDoubleItemProp = {
  text: string;
};

export type DestinationRecordState = {
  id: number,
  city: string,
  state: string,
  zip: string
}

export type QuoteDeliveryInputProps = {
  deliveryZip: InputProps;
  delivery: string;
  handleDeliveryChange: (e: ChangeEvent<HTMLInputElement>) => void;
  deliveryResult: DestinationResultState;
  deliverySearch: boolean;
  handleSelectDelivery: (el: DestinationRecordState, field: string) => void;
  destinationErrors: ErrorState;
  updateDeliveryState: (newState: DestinationResultState) => void
};


export type QuoteFormState = {
  showDestinationForm: boolean;
  showVehicleForm: boolean;
  showContactForm: boolean;
};

export type QuoteVehicleProps = {
  hideQuoteForm: (action: QuoteStateAction) => void;
  showQuoteForm: (action: QuoteStateAction) => void;
  handleActiveStep: (state: number) => void;
};


export type PriorityItemsProp = {
  value: string;
};

export type VehicleSelectInputProps = {
  years: QuoteYears
  makes: VehicleMakes;
  models?: VehicleModels;
  label: string;
  id: string;
  name: string;
  defaultValue: string;
  handleSelectChange?: (e: ChangeEvent) => void;
  handleSelectClick?: (e: MouseEvent<HTMLSelectElement>) => void;
};

type VehicleModels = {
  data: string[];
  loading: boolean;
  errors: VehicleDataError;
};

type VehicleYears = {
  data: QuoteYears;
  loading: boolean;
  error: VehicleDataError;
};

export type QuoteYears = {
  year: number
}[]

type VehicleMakes = {
  data: string[];
  loading: boolean;
  error: VehicleDataError;
};

type VehicleDataError = {
  message: string;
};

export type EmailInputProps = {
  id: string;
  label: string;
  name: string;
  placeholder: string;
  email: string;
  handleInputChange: (e: ChangeEvent) => void;
  contactErrors: ContactErrorState;
};

export type PhoneInputProps = {
  id: string;
  label: string;
  name: string;
  placeholder: string;
  handleInputChange: (event: ChangeEvent) => void;
  phone: string;
  contactErrors: ContactErrorState;
};

export type PriorityListType = {
  id: string,
  value: string
}[]

export type PriorityInputProps = {
  id: string;
  label: string;
  name: string;
  handleInputChange: (event: ChangeEvent) => void;
  priorityList: PriorityListType;
  priority: string;
};


export type ErrorState = {
  originError: string;
  deliveryError: string;
};

export type ContactErrorState = {
  emailError: string;
  phoneError: string;
  submitError: string;
};

export type StepperProps = {
  activeStep: number;
  onStepChange: (step: number) => void;
  steps: StepsArr;
};

type StepsArr = {
  title: string;
}[];

type Quote = {
  price: number;
  distance: number;
  estimatedDays: string;
  from: QuoteOrigin;
  to: QuoteDelivery;
  vehicleType: string;
  carries: string;
  operational: boolean;
};

type QuoteOrigin = {
  zip: number;
  city: string;
  state: string;
};

type QuoteDelivery = {
  zip: number;
  city: string;
  state: string;
};

export type InitialCheckoutDataProp = {
  transportForm: TransportForm;
  vehiclePickupForm: VehiclePickupForm;
  vehicleDeliveryForm: VehicleDeliveryForm;
  bookShipmentForm?: BookShipmentForm;
};

type TransportForm = {
  clientType: string;
  companyName: string;
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
};

type VehiclePickupForm = {
  streetAddress: string;
  addressDetails: string;
  addressType: string;
  contactPerson: string;
  accompanyingName?: string;
  accompanyingPhone?: string;
};

type VehicleDeliveryForm = {
  streetAddress: string;
  addressDetails: string;
  addressType: string;
  contactPerson: string;
  accompanyingName: string;
  accompanyingPhone: string;
  showAccompanyingInputs: boolean;
};

type BookShipmentForm = {
  cardNumber: string;
  fullNameCard: string;
  expDate: string;
  securityCode: string;
  billingAddress: BillingAddress | string;
};

type BillingAddress = {
  street: string;
  apartment: string;
  city: string;
  state: string;
  zipCode: string;
};

const SHOW_TRANSPORT = "SHOW_TRANSPORT";
const HIDE_TRANSPORT = "HIDE_TRANSPORT";
const SHOW_VEHICLEPICKUP = "SHOW_VEHICLEPICKUP";
const HIDE_VEHICLEPICKUP = "HIDE_VEHICLEPICKUP";
const SHOW_DELIVERY = "SHOW_DELIVERY";
const HIDE_DELIVERY = "HIDE_DELIVERY";
const SHOW_BOOKSHIPMENT = "SHOW_BOOKSHIPMENT";
const HIDE_BOOKSHIPMENT = "HIDE_BOOKSHIPMENT";
const SHOW_THANKYOU = "SHOW_THANKYOU"
const HIDE_THANKYOU = "HIDE_THANKYOU"

export type ActionType =
  | typeof SHOW_TRANSPORT
  | typeof HIDE_TRANSPORT
  | typeof SHOW_VEHICLEPICKUP
  | typeof HIDE_VEHICLEPICKUP
  | typeof SHOW_DELIVERY
  | typeof HIDE_DELIVERY
  | typeof SHOW_BOOKSHIPMENT
  | typeof HIDE_BOOKSHIPMENT
  | typeof SHOW_THANKYOU
  | typeof HIDE_THANKYOU

export type CheckoutReducerAction = {
  type: ActionType;
  field: string;
  value: string | boolean;
};
// Set Errors
const SET_STREET_ERROR = "SET_STREET_ERROR";
const SET_ADDRESS_DETAIL_ERROR = "SET_ADDRESS_DETAIL_ERROR";
const SET_ACCOMPANYING_NAME_ERROR = "SET_ACCOMPANYING_NAME_ERROR";
const SET_ACCOMPANYING_PHONE_ERROR = "SET_ACCOMPANYING_PHONE_ERROR";

// Clear Errors
const CLEAR_STREET_ERROR = "CLEAR_STREET_ERROR";
const CLEAR_ADDRESS_DETAIL_ERROR = "CLEAR_ADDRESS_DETAIL_ERROR";
const CLEAR_ACCOMPANYING_NAME_ERROR = "CLEAR_ACCOMPANYING_NAME_ERROR";
const CLEAR_ACCOMPANYING_PHONE_ERROR = "CLEAR_ACCOMPANYING_PHONE_ERROR";

export type PickupErrorActionType =
  | typeof SET_STREET_ERROR
  | typeof SET_ADDRESS_DETAIL_ERROR
  | typeof SET_ACCOMPANYING_NAME_ERROR
  | typeof SET_ACCOMPANYING_PHONE_ERROR
  | typeof CLEAR_STREET_ERROR
  | typeof CLEAR_ADDRESS_DETAIL_ERROR
  | typeof CLEAR_ACCOMPANYING_NAME_ERROR
  | typeof CLEAR_ACCOMPANYING_PHONE_ERROR;

export type VehiclePickupErrorAction = {
  type: PickupErrorActionType;
  field: string;
  value: string;
};

const SET_TRANSPORT_DATA = "SET_TRANSPORT_DATA";
const SET_PICKUP_DATA = "SET_PICKUP_DATA";
const SET_DELIVERY_DATA = "SET_DELIVERY_DATA";
const SET_BOOKING_DATA = "SET_BOOKING_DATA";

export type CheckoutDataActionType =
  | typeof SET_TRANSPORT_DATA
  | typeof SET_PICKUP_DATA
  | typeof SET_DELIVERY_DATA
  | typeof SET_BOOKING_DATA;

export type CheckoutDataAction = {
  type: CheckoutDataActionType;
  field: string;
  value: CheckoutTypeValues;
};

export type CheckoutTypeValues =
  TransportForm | VehiclePickupForm | VehicleDeliveryForm | BookShipmentForm;

export type DeliveryErrorActionType =
  | typeof SET_STREET_ERROR
  | typeof SET_ADDRESS_DETAIL_ERROR
  | typeof SET_ACCOMPANYING_NAME_ERROR
  | typeof SET_ACCOMPANYING_PHONE_ERROR
  | typeof CLEAR_STREET_ERROR
  | typeof CLEAR_ADDRESS_DETAIL_ERROR
  | typeof CLEAR_ACCOMPANYING_NAME_ERROR
  | typeof CLEAR_ACCOMPANYING_PHONE_ERROR;

export type VehicleDeliveryErrorAction = {
  type: DeliveryErrorActionType;
  field: string;
  value: string;
};

export type QuoteDataState = {
  destinationForm: DestinationForm;
  vehicleDetails: VehicleDetails;
  contactDetails: ContactDetails;
};

type DestinationForm = {
  pickupLocation: string;
  deliveryLocation: string;
  transportType: string;
};
type VehicleDetails = {
  year: number | null;
  make: string | null;
  model: string | null;
  condition?: string
};
type ContactDetails = {
  email: string;
  pickupDate: string;
  phone: string;
};

const SET_PICKUPLOCATION = "SET_PICKUPLOCATION";
const SET_DELIVERYLOCATION = "SET_DELIVERYLOCATION";
const SET_TRANSPORTTYPE = "SET_TRANSPORTTYPE";

const SET_VEHICLEYEAR = "SET_VEHICLEYEAR";
const SET_VEHICLEMAKE = "SET_VEHICLEMAKE";
const SET_VEHICLEMODEL = "SET_VEHICLEMODEL";
const SET_CONTACTEMAIL = "SET_CONTACTEMAIL";
const SET_PICKUPDATE = "SET_PICKUPDATE";
const SET_PICKUPPHONE = "SET_PICKUPPHONE";

const SET_DESTINATION = "SET_DESTINATION";
const SET_VEHICLEDATA = "SET_VEHICLEDATA";
const SET_CONTACTDATA = "SET_CONTACTDATA";

export type QuoteActionType =
  typeof SET_DESTINATION | typeof SET_VEHICLEDATA | typeof SET_CONTACTDATA;

export type QuoteDataAction = {
  type: QuoteActionType;
  field: string;
  value: DestinationForm | VehicleDetails | ContactDetails;
};

// type definitions for Stepper component

const FIRST = 'FIRST';
const SECOND = 'SECOND';
const THIRD = 'THIRD';

export type StepKeys = typeof FIRST | typeof SECOND | typeof THIRD
export type StepValues = number

export type QuoteCardData = {
  recordData: QuoteRecordData,
  updateRecordOffer?: (price: number, miles: string) => void
  updateRecordData: (props:{field: string, inputValue: string}) => void,
  confirmQuote: (e: MouseEvent<HTMLButtonElement>) => void
}


export type QuoteRecordData = {
  pickupLocation: string,
  deliveryLocation: string,
  transportType: string,
  year: number | null,
  make: string,
  model: string,
  email: string,
  pickupDate: string,
  phone: string,
  price: number | null,
  miles: string,
  condition: string
  id: string
}


export type QuoteContactFormProp = {
  handleActiveStep: (state: number) => void
}

const RESET_EMAIL = 'RESET_EMAIL'
const RESET_PHONE = 'RESET_PHONE'

export type ActionTypeInputError = typeof RESET_EMAIL | typeof RESET_PHONE;

export type ResetInputAction = {
  type: ActionTypeInputError,
  field: string,
  value: string
}

type InitialPortalState = {
    showDashboard: boolean,
    showShipments: boolean,
    showQuotes: boolean
}

export type PortaldData = {
  header: PortalHeader,
  statistics: PortalStatistics,
  tableData: PortalTableData
}

type PortalHeader = {
  heading: string,
  text: string
}

type PortalStatistics = {
  id: number,
  stat: number,
  text: string
}[]

type PortalTableData = {
  heading: string,
  link: string,
  tableHead: PortalTableHead,
  tableBody: PortalTableBody
}

type PortalTableHead = {
      id: number,
      col: string
}[]

type PortalTableBody = {
  id: number,
  row: DashboardTableRow | ShipmentTableRow | QuoteTableRow
}[]

type QuoteTableRow = {
  quoteId: string,
  email: string,
  pickupLocation: string,
  deliveryLocation: string,
  vehicle: string,
  price: string
}

type ShipmentTableRow = {
  orderId: string,
  customer: string,
  vehicle: string,
  total: string,
}

type DashboardTableRow = {
  name: string,
  vehicle: string,
  transportRoute?: string,
  status: string,
  deadline: string
}

export type CardProps = {
  statistic: number,
  text: string,
  id: number
}

export type TableHeadProps = {
  id: number,
  text: string
}

export type TableRowProps = {
  dashboardRow?: TableRow,
  shipmentsRow?: ShipmentTableRow,
  quotesRow: QuoteTableRow,
  portalState: InitialPortalState
}

// type QuoteTableRow = {
//     quoteId: string,
//     email: string,
//     pickupLocation: string,
//     deliveryLocation: string,
//     vehicle: string,
//     price: string
// }


type TableRow = {
  name: string,
  vehicle: string,
  transportRoute?: string,
  status: string,
  deadline: string
}

const CheckBadge = 'CheckBadge'
const RouteIcon = 'RouteIcon'
const TruckIcon = 'TruckIcon'
const MapPinCheck = 'MapPinCheck'
const ClockIcon = 'ClockIcon'
const MessageSquareIcon = 'MessageSquareIcon'
const ChevronRight = 'ChevronRight'
const DetailsDivider = 'DetailsDivider'
const PlusIcon = 'PlusIcon'
const SportCarIcon = 'SportCarIcon'
const SteeringWheelIcon = 'SteeringWheelIcon'
const MapMarkerDistanceIcon = 'MapMarkerDistanceIcon'

export type RecordKeyType = typeof CheckBadge | typeof RouteIcon | typeof TruckIcon
export type RecordValueType = React.FC

// ----------------------------------------------------

export type RecordKeys = typeof CheckBadge | typeof MapPinCheck | typeof ClockIcon | typeof TruckIcon | typeof MessageSquareIcon

// -------------------------------------------------------------
// RecordKeys for global types

export type RecordKeysType = 
  typeof CheckBadge |
  typeof RouteIcon |
  typeof TruckIcon |
  typeof MapPinCheck |
  typeof ClockIcon |
  typeof MessageSquareIcon |
  typeof ChevronRight |
  typeof DetailsDivider |
  typeof PlusIcon |
  typeof SportCarIcon |
  typeof SteeringWheelIcon |
  typeof MapMarkerDistanceIcon


export type RecordValues = React.FC