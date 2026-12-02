import { ChangeEvent } from "react";
import { JSX } from "react/jsx-runtime";
import { InitialPortalState } from "@/features/hooks/adminPortal/usePortalState";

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

export type DesktopCtaProps = {
  url?: string;
  text?: string;
};

export type MobileDrawerProps = {
  onMobileClose: () => void;
};

export type NavWrapperProps = {
  appHeaderProps: AppHeaderData;
  route: string;
};

type DesktopCta = {
  url: string;
  text: string;
};

type AppHeaderData = {
  desktopNav: DesktopNav;
  desktopCta: DesktopCta;
  mobileDrawer: MobileDrawer;
};

export type MobileNavProps = {
  mobileDrawer: MobileDrawer;
};

type MobileDrawer = {
  id: number;
  heading: string;
  icon: string;
  list: DrawerList;
  url?: string;
  text?: string;
}[];

type DrawerList = {
  id: number;
  url: string;
  text: string;
}[];

type DesktopNav = {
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

export type AppHeroProps = {
  appHeroProps: AppHeroData;
  heroLayoutCardData: HeroLayoutCardData;
  renderOffer: () => void;
};

export type HeroLayoutCardType = {
  heroLayoutCardData: HeroLayoutCardData;
};

type HeroLayoutCardData = {
  id: number;
  icon: React.FC;
  title: string;
  description: string;
  link: string;
  linkIcon: React.FC;
}[];

export type HeroCardTypes = {
  Icon: JSX.Element;
  title: string;
  description: string;
  link: string;
  LinkIcon: JSX.Element;
};

type AppHeroData = {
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
  fetchData: (searchTerm: string) => void;
  originResult: DestinationResult;
  showResult: boolean;
  hideResult: (e?: React.MouseEvent<HTMLInputElement>, field?: string) => void;
  destinationErrors: ErrorState;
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

export type Action = {
  type: string;
  field?: string;
  value?: string | boolean;
  email: string;
  priority: string;
  phone: string;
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

export type AppFooterProps = {
  footerGridData: FooterGridData;
  footerBottomData: FooterBottomData;
};

export type FooterBottomData = {
  footerRights: FooterRightsProp;
  footerInfo: FooterInfo;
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
  logo: React.FC;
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
  icon: React.FC;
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

export type HeroLayoutTopProps = {
  badgeText: string;
  badgeType: string;
  headingPrimary: string;
  emphasis: string;
  headingSecondary: string;
  description: string;
  btnPrimary: BtnTypes;
  btnSecondary: BtnTypes;
  quoteHeading: string;
  quoteParagraph: string;
  pickupZip: InputTypes;
  deliveryZip: InputTypes;
  transportType: TransportRadioProps;
  submitBtn: BottomFormTypes;
  securityNote: BottomFormTypes;
  renderOffer: () => void;
};

type BtnTypes = {
  label: string;
  icon: string;
  url: string;
};

type InputTypes = {
  id: string;
  label: string;
  placeholder: string;
  name: string;
};

type BottomFormTypes = {
  label: string;
  icon: string;
};

export type HeroTimelineProps = {
  timelineHeading: TimelineHeading;
  timelineSteps: TimelineSteps;
};

export type TimelineHeading = {
  badge: string;
  heading: string;
  text: string;
};

export type HeroTimelineStepsProp = {
  timelineSteps: TimelineSteps;
};

type TimelineSteps = {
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

export type HeroAboutProps = {
  heroAboutData: HeroAboutData;
};

type HeroAboutData = {
  sectionHeader: SectionHeader;
  valueCards: ValueCards;
};

type SectionHeader = {
  heading: string;
  text: string;
};

type ValueCards = {
  id: number;
  icon: React.FC;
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

export type HeroServiceInfoProps = {
  heroServiceIntro: HeroServiceIntro;
  heroServiceDetails: HeroServiceDetails;
};

type HeroServiceIntro = {
  heading: string;
  description: Description;
  url: string;
  link: string;
  icon: React.FC<SvgProps>;
};

type Description = {
  id: number;
  text: string;
}[];

export type HeroServiceDescriptionProp = {
  description: Description;
};

type HeroServiceDetails = {
  divider: React.FC;
  plusIcon: React.FC;
  detailsItems: DetailsItems;
};

type DetailsItems = {
  id: number;
  icon: React.FC<IconProps>;
  heading: string;
  description: string;
}[];

export type HeroServiceLeftProps = {
  heading: string;
  description: Description;
  url: string;
  link: string;
  Icon: JSX.Element;
};

export type HeroServiceHeadingProp = {
  heading: string;
};

export type HeroServiceBtnProps = {
  url: string;
  link: string;
  Icon: JSX.Element;
};

export type HeroServiceRightProps = {
  Divider: JSX.Element;
  PlusIcon: JSX.Element;
  detailsItems: DetailsItems;
};

export type HeroServiceDetailProps = {
  Icon: JSX.Element;
  heading: string;
  description: string;
  PlusIcon: JSX.Element;
};

export type DetailsItemsHeadingProp = {
  heading: string;
};

export type DetailsItemHeadingProps = {
  Icon: JSX.Element;
  heading: string;
};

export type DetailsDescriptionProp = {
  description: string;
};

export type DropDownContainerProps = {
  dropDownHeadingOne?: string;
  dropDownHeadingTwo?: string;
  dropDownMenu: DropDownMenu;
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

export type HeroQuoteCardProps = {
  quoteHeading: string;
  quoteParagraph: string;
  pickupZip: InputProps;
  deliveryZip: InputProps;
  transportType: TransportRadioProps;
  submitBtn: LabelProps;
  securityNote: LabelProps;
  renderOffer: () => void;
};

export type QuoteDeliveryInputProps = {
  deliveryZip: InputProps;
  delivery: string;
  handleDeliveryChange: (e: ChangeEvent<HTMLInputElement>) => void;
  deliveryResult: DestinationResult;
  fetchData: (searchTerm: string) => void;
  deliverySearch: boolean;
  handleSelectDelivery: (el: SelectedLocation, field: string) => void;
  destinationErrors: ErrorState;
};

export type SearchDestinationAreaProp = {
  originResult: DestinationResult;
};

export type DestinationFormState = {
  origin: string;
  delivery: string;
  transport: string;
  year: string;
  make: string;
  model: string;
  isDriving: boolean;
  email: string;
  priority: string;
  phone?: string;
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

type Fields = {
  name: string;
  type: string;
}[];

type OptionsConfig = {
  YEARS_STATIC: YEARS_STATIC;
  MAKE_REMOTE: MAKE_REMOTE;
  MODEL_REMOTE_DYNAMIC: MODEL_REMOTE_DYNAMIC;
};

type YEARS_STATIC = {
  type: string;
  options: Options;
};

type MAKE_REMOTE = {
  type: string;
  path: string;
  labelKey: string;
  valueKey: string;
};

type MODEL_REMOTE_DYNAMIC = {
  type: string;
  dependencies: string[];
  path: string;
  labelKey: string;
  valueKey: string;
};

type Options = {
  label: string;
  value: string;
}[];

export type PriorityItemsProp = {
  value: string;
};

export type VehicleState = {
  id: string;
  year: string;
  make: string;
  model: string;
}[];

type Year = {
  id: string;
  year: string;
}[];

type Make = {
  id: string;
  make: string;
}[];

type Model = {
  id: string;
  model: string;
}[];

export type VehicleSelectInputProps = {
  years: VehicleYears;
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
  data: number[];
  loading: boolean;
  error: VehicleDataError;
};

type VehicleMakes = {
  data: string[];
  loading: boolean;
  error: VehicleDataError;
};

type VehicleDataError = {
  message: string;
};

export type VehicleElement = {
  id: string;
  year: number;
  make: string;
  model: string;
};

export type QuoteContactProps = {
  handleActiveStep: (state: number) => void;
  renderOffer: () => void;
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

export type PriorityInputProps = {
  id: string;
  label: string;
  name: string;
  handleInputChange: (event: ChangeEvent) => void;
  priorityList: PriorityList;
  priority: string;
};

type PriorityList = {
  data: PriorityListData;
  error: PriorityListError;
};

type PriorityListData = {
  id: string;
  value: string;
}[];

type PriorityListError = {
  message: string;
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

export type QuoteSideBarProps = {
  handleEdit: () => void;
  edit: boolean;
};

export type QuoteValuesState = {
  origin: string;
  delivery: string;
  transport: string;
  year: string;
  make: string;
  model: string;
  isDriving: boolean;
  email: string;
  priority: string;
  phone: string;
};

export type QuoteValuesAction = {
  type: string;
  origin: string;
  delivery: string;
  transport: string;
  year: string;
  make: string;
  model: string;
  isDriving: boolean;
  email: string;
  priority: string;
  phone: string;
};

export type QuoteDBValues = {
  origin: string;
  delivery: string;
  transport: string;
  year: string;
  make: string;
  model: string;
  isDriving: boolean;
  email: string;
  priority: string;
  phone: string;
}[];

export type QuoteResultState = {
  success: boolean;
  message: string;
  quote: Quote | null;
};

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

export type QuoteResultAction = {
  type: string;
  success: boolean;
  message?: string;
  quote?: Quote;
};

export type QuoteOfferCardProps = {
  price?: number;
  origin?: QuoteOrigin;
  destination?: QuoteDelivery;
  distance?: number;
  handleConfirm: () => void;
};

const RADIO_STATE = "";
const NAME = "";
const EMAIL = "";
const PHONE = "";
const COMPANY = "";

export type CheckOutTransportValue =
  | typeof RADIO_STATE
  | typeof NAME
  | typeof EMAIL
  | typeof PHONE
  | typeof COMPANY;

// { radioState, name, email, phone, company }
type CheckoutTransportValue = {
  radioState: string;
  name: string;
  email: string;
  phone: string;
  company: string;
};

export type InitialCheckoutDataProp = {
  transportForm: TransportForm;
  vehiclePickupForm: VehiclePickupForm;
  vehicleDeliveryForm: VehicleDeliveryForm;
  bookShipmentForm: BookShipmentForm;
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

type VehicleDeliveryErrorState = {
  streetAddressError: string;
  addressDetailsError: string;
  accompanyingNameError: string;
  accompanyingPhoneError: string;
};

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


export type OfferDetailsProps = {
    pickupLocation?: string,
    deliveryLocation?: string,
    miles?: number,
    price?: number,
    pickupDate?: string,
    carrierType?: string,
    serviceType?: 'string',
    insuranceStatus?: 'string',
    transitTime?: 'string'
}

export type QuoteCardData = {
  recordData: QuoteRecordData | null,
  updateRecordOffer?: (price: number, miles: string) => void
  updateRecordData: (props:{field: string, inputValue: string}) => void,
  confirmQuote: (e: MouseEvent<HTMLButtonElement>) => void
}

export type QuoteRecordData = {
  destinationForm: DestinationForm,
  vehicleDetails: VehicleDetails
  contactDetails: ContactDetails
  price?: number | null,
  miles?: string,
  id: string
}


export type QuoteContactFormProp = {
  handleActiveStep: (state: number) => void
}

type DashboardErrorProp = {
  errorMessage: string
}

const RESET_EMAIL = 'RESET_EMAIL'
const RESET_PHONE = 'RESET_PHONE'

export type ActionTypeInputError = typeof RESET_EMAIL | typeof RESET_PHONE;

export type ResetInputAction = {
  type: ActionTypeInputError,
  field: string,
  value: string
}

export type LoginFormProps = {
  credentials: AdminCredentials
}

type AdminCredentials = {
  email: string,
  password: string
}

type InitialPortalState = {
    showDashboard: boolean,
    showShipments: boolean,
    showQuotes: boolean
}

export type SideBarProps = {
  updatePortalState: (state: InitialPortalState) => void
}

export type SideBarNavProps = {
  updatePortalState: (state: InitialPortalState) => void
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

/*
  row: {
          name: 'Georgi Ivanov',
          vehicle: '2020 BMW 3 Series',
          status: 'Awaiting pickup',
          deadline: '3 days overdue'
        }
*/