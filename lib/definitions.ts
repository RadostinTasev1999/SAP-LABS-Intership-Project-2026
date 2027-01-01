import React, { ChangeEvent, ReactNode } from "react";
import { JSX } from "react/jsx-runtime";
import { DestinationResultState } from "@/components/forms/destinationForm/QuoteDestinationForm";
import { LucideIcon } from "lucide-react";

export type OriginRecord = {
  id: string;
  city: string;
  state: string;
  zip: string;
};

export type DashboardErrorProp = {
  errorMessage: string;
};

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
  url: string;
  text: string;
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
  url: string;
  text: string;
}[];

export type DesktopNav = {
  id: number;
  url: string;
  text: string;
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
  url: string;
  text: string;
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
}[];

export type HeroCardTypes = {
  Icon: JSX.Element;
  title: string;
  description: string;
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

export type OriginResultState = {
  id: string;
  city: string;
  state: string;
  zip: string;
}[];

export type QuotePickupInputProps = {
  pickupZip: InputProps;
  origin: string;
  handleOriginChange: (event: ChangeEvent<HTMLInputElement>) => void;
  handleSelectOrigin: (data: OriginRecord, field: string) => void;
  originResult: OriginResultState | null;
  showResult: boolean;
  hideResult: (e: React.MouseEvent<HTMLInputElement>) => void;
  destinationErrors: ErrorState;
  updateOriginState: (newState: OriginResultState) => void;
};

// type DestinationResult = {
//   id: string;
//   zip: string;
//   city: string;
//   state: string;
//   state_name: string;
//   type: string;
//   county_fips: string;
//   county_name: string;
//   county_fips_all: string[];
//   lat: number;
//   lng: number;
// }[];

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

// create QuoteAction Type
export type QuoteStateActionType =
  | "SHOW_DESTINATION"
  | "HIDE_DESTINATION"
  | "SHOW_VEHICLE"
  | "HIDE_VEHICLE"
  | "SHOW_CONTACT"
  | "HIDE_CONTACT";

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
  icon: FooterGridRecord;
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
  url: string;
  name: string;
}[];

export type FooterColItemProp = {
  name: string;
  url: string;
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
  id: number;
  city: string;
  state: string;
  zip: string;
};

export type QuoteDeliveryInputProps = {
  deliveryZip: InputProps;
  delivery: string;
  handleDeliveryChange: (e: ChangeEvent<HTMLInputElement>) => void;
  deliveryResult: DestinationResultState;
  deliverySearch: boolean;
  handleSelectDelivery: (el: DestinationRecordState, field: string) => void;
  destinationErrors: ErrorState;
  updateDeliveryState: (newState: DestinationResultState) => void;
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
  years?: QuoteYears;
  makes?: VehicleMakes;
  models?: VehicleModels;
  label: string;
  id: string;
  name: string;
  defaultValue: string;
  handleSelectChange?: (e: ChangeEvent<HTMLSelectElement>) => void;
};

type VehicleModels = {
  data: string[];
  loading: boolean;
  errors: VehicleDataError;
};

export type QuoteYears = {
  year: number;
}[];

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
  handleInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  contactErrors: ContactErrorState;
};

export type PhoneInputProps = {
  id: string;
  label: string;
  name: string;
  placeholder: string;
  handleInputChange: (event: ChangeEvent<HTMLInputElement>) => void;
  phone: string;
  contactErrors: ContactErrorState;
};

export type PriorityListType = {
  id: string;
  value: string;
}[];

export type PriorityInputProps = {
  id: string;
  label: string;
  name: string;
  handleInputChange: (event: ChangeEvent<HTMLSelectElement>) => void;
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

export type ActionType =
  | "SHOW_TRANSPORT"
  | "HIDE_TRANSPORT"
  | "SHOW_VEHICLEPICKUP"
  | "HIDE_VEHICLEPICKUP"
  | "SHOW_DELIVERY"
  | "HIDE_DELIVERY"
  | "SHOW_BOOKSHIPMENT"
  | "HIDE_BOOKSHIPMENT"
  | "SHOW_THANKYOU"
  | "HIDE_THANKYOU";

export type CheckoutReducerAction = {
  type: ActionType;
  field: string;
  value: string | boolean;
};

export type PickupErrorActionType =
  | "SET_STREET_ERROR"
  | "SET_ADDRESS_DETAIL_ERROR"
  | "SET_ACCOMPANYING_NAME_ERROR"
  | "SET_ACCOMPANYING_PHONE_ERROR"
  | "CLEAR_STREET_ERROR"
  | "CLEAR_ADDRESS_DETAIL_ERROR"
  | "CLEAR_ACCOMPANYING_NAME_ERROR"
  | "CLEAR_ACCOMPANYING_PHONE_ERROR";

export type VehiclePickupErrorAction = {
  type: PickupErrorActionType;
  field: string;
  value: string;
};

export type CheckoutDataActionType =
  | "SET_TRANSPORT_DATA"
  | "SET_PICKUP_DATA"
  | "SET_DELIVERY_DATA"
  | "SET_BOOKING_DATA";

export type CheckoutDataAction = {
  type: CheckoutDataActionType;
  field: string;
  value: CheckoutTypeValues;
};

export type CheckoutTypeValues =
  TransportForm | VehiclePickupForm | VehicleDeliveryForm | BookShipmentForm;

export type DeliveryErrorActionType =
  | "SET_STREET_ERROR"
  | "SET_ADDRESS_DETAIL_ERROR"
  | "SET_ACCOMPANYING_NAME_ERROR"
  | "SET_ACCOMPANYING_PHONE_ERROR"
  | "CLEAR_STREET_ERROR"
  | "CLEAR_ADDRESS_DETAIL_ERROR"
  | "CLEAR_ACCOMPANYING_NAME_ERROR"
  | "CLEAR_ACCOMPANYING_PHONE_ERROR";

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
  condition?: string;
};
type ContactDetails = {
  email: string;
  pickupDate: string;
  phone: string;
};

export type QuoteActionType =
  "SET_DESTINATION" | "SET_VEHICLEDATA" | "SET_CONTACTDATA";

export type QuoteDataAction = {
  type: QuoteActionType;
  field: string;
  value: DestinationForm | VehicleDetails | ContactDetails;
};

// type definitions for Stepper component

export type StepKeys = "FIRST" | "SECOND" | "THIRD";
export type StepValues = number;

export type QuoteOfferCardProps = {
  recordData: QuoteRecordData;
  updateRecordOffer: (price: number | null, miles?: string) => void;
  confirmQuote: () => void;
};

export type QuoteSideBarProps = {
  recordData: QuoteRecordData;
  // updateRecordOffer: (price: number | null, miles?: string) => void
  updateRecordData: (props: { field: string; inputValue: string }) => void;
};

export type QuoteCardData = {
  recordData: QuoteRecordData;
  updateRecordOffer?: (price: number, miles: string) => void;
  updateRecordData?: (props: { field: string; inputValue: string }) => void;
  confirmQuote?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export type QuoteRecordData = {
  pickupLocation: string;
  deliveryLocation: string;
  transportType: string;
  year: number | null;
  make: string;
  model: string;
  email: string;
  pickupDate: string;
  phone: string;
  price: number | null;
  miles: string;
  condition: string;
  id: string;
};

export type QuoteContactFormProp = {
  handleActiveStep: (state: number) => void;
  hideQuoteForm: (action: QuoteStateAction) => void;
  showQuoteForm: (action: QuoteStateAction) => void;
};

export type ActionTypeInputError = "RESET_EMAIL" | "RESET_PHONE";

export type ResetInputAction = {
  type: ActionTypeInputError;
  field: string;
  value: string;
};

type InitialPortalState = {
  showDashboard: boolean;
  showShipments: boolean;
  showQuotes: boolean;
};

export type PortaldData = {
  header: PortalHeader;
  statistics: PortalStatistics;
  tableData: PortalTableData;
};

type PortalHeader = {
  heading: string;
  text: string;
};

type PortalStatistics = {
  id: number;
  stat: number;
  text: string;
}[];

type PortalTableData = {
  heading: string;
  link: string;
  tableHead: PortalTableHead;
  tableBody: PortalTableBody;
};

type PortalTableHead = {
  id: number;
  col: string;
}[];

type PortalTableBody = {
  id: number;
  row: DashboardTableRow | ShipmentTableRow | QuoteTableRow;
}[];

type QuoteTableRow = {
  quoteId: string;
  email: string;
  pickupLocation: string;
  deliveryLocation: string;
  vehicle: string;
  price: string;
};

type ShipmentTableRow = {
  orderId: string;
  customer: string;
  vehicle: string;
  total: string;
};

type DashboardTableRow = {
  name: string;
  vehicle: string;
  transportRoute?: string;
  status: string;
  deadline: string;
};

export type CardProps = {
  statistic: number;
  text: string;
  id: number;
};

export type TableHeadProps = {
  id: number;
  text: string;
};

export type TableRowProps = {
  dashboardRow?: TableRow;
  shipmentsRow?: ShipmentTableRow;
  quotesRow: QuoteTableRow;
  portalState: InitialPortalState;
};

// type QuoteTableRow = {
//     quoteId: string,
//     email: string,
//     pickupLocation: string,
//     deliveryLocation: string,
//     vehicle: string,
//     price: string
// }

type TableRow = {
  name: string;
  vehicle: string;
  transportRoute?: string;
  status: string;
  deadline: string;
};

export type RecordKeyType = "CheckBadge" | "RouteIcon" | "TruckIcon";
export type RecordValueType = React.FC;

// ----------------------------------------------------

export type RecordKeys =
  | "CheckBadge"
  | "MapPinCheck"
  | "ClockIcon"
  | "TruckIcon"
  | "MessageSquareIcon";

// -------------------------------------------------------------
// RecordKeys for global types

export type FooterGridRecord = "LinkedInIcon" | "FacebookIcon" | "TwitterIcon";

export type RecordKeysType =
  | "CheckBadge"
  | "RouteIcon"
  | "TruckIcon"
  | "MapPinCheck"
  | "ClockIcon"
  | "MessageSquareIcon"
  | "ChevronRight"
  | "DetailsDivider"
  | "PlusIcon"
  | "SportCarIcon"
  | "SteeringWheelIcon"
  | "MapMarkerDistanceIcon"
  | "LinkedInIcon"
  | "FacebookIcon"
  | "TwitterIcon";

export type RecordValues = React.FC;

export type AppSectionHeader = {
  header: string;
  sub_header: string;
  text: string;
};

export type ServiceCards = {
  id: number;
  icon: LucideIcon;
  badge: string;
  heading: string;
  description: string;
  checkIcon: LucideIcon;
  cardFacts: CardFacts;
}[];

export type CardFacts = {
  id: number;
  fact: string;
}[];

export type ServiceDetails = {
  motto: string;
  heading: string;
  description: string;
  detailsCards: DetailsCards;
};

type DetailsCards = {
  id: number;
  icon: LucideIcon;
  heading: string;
  description: string;
}[];

export type HeroTimelineSteps = {
  id: number;
  text: string;
  count: string;
  heading: string;
}[];

export type HeroTimelineHeading = {
  text: string;
  badge: string;
  heading: string;
};
