import { Mail, Phone } from "lucide-react";
import DetailsDivider from "@/components/shared/divider/DetailsDivider";
import ChevronRight from "@/components/shared/icons/ChevronRight";
import PlusIcon from "@/components/shared/icons/PlusIcon";
import SportCarIcon from "@/components/shared/icons/SportCarIcon";
import SteeringWheelIcon from "@/components/shared/icons/SteeringWheelIcon";
// import TrailerIcon from '@/components/ui/TrailerIcon'
import MapMarkerDistanceIcon from "@/components/shared/icons/MapMarkerDistance";
import { PageDataType } from "@/lib/context/LandingPageContext";
import { HeroAboutType } from "@/features/hooks/landingPage/useAboutInfo";
import { ServiceInfoType } from "@/features/hooks/landingPage/useFetchServiceInfo";
import { CarFront, Check, ShieldCheck, MapPin } from "lucide-react";

export const appHeader = {
  desktopCta: {
    url: "/admin",
    text: "Admin Portal",
  },
  desktopNav: [
    {
      id: 1,
      url: "/#hero-services",
      text: "Services",
    },
    {
      id: 2,
      url: "/#hero-timeline",
      text: "How it Works",
    },
    {
      id: 3,
      url: "/#hero-about",
      text: "About",
    },
    {
      id: 4,
      url: "/#hero-faq",
      text: "FAQ",
    },
    {
      id: 5,
      url: "/#hero-contact",
      text: "Contact",
    },
  ],
  mobileDrawer: [
    {
      id: 1,
      url: "/",
      text: "Services",
    },
    {
      id: 2,
      url: "/",
      text: "How it Works",
    },
    {
      id: 3,
      url: "/",
      text: "About",
    },
    {
      id: 4,
      url: "/#hero-faq",
      text: "FAQ",
    },
    {
      id: 5,
      url: "/#hero-contact",
      text: "Contact",
    },
  ],
};

export const appFooter = {
  footerGrid: {
    footerGridOne: {
      logo: "FooterLogo",
      social: [
        {
          id: 1,
          icon: "LinkedInIcon",
        },
        {
          id: 2,
          icon: "FacebookIcon",
        },
        {
          id: 3,
          icon: "TwitterIcon",
        },
      ],
      description:
        "Nationwide vehicle shipping powered by 17,000+ drivers and a vetted carrier network. A SHIPPERS OS company.",
    },
    footerGridCols: [
      {
        id: 1,
        items: [
          {
            id: 1,
            name: "Open Transport",
          },
          {
            id: 2,
            name: "Enclosed Transport",
          },
          {
            id: 3,
            name: "Expedited Shipping",
          },
          {
            id: 4,
            name: "Motorcycle Transport",
          },
        ],
        heading: "Services",
      },
      {
        id: 2,
        items: [
          {
            id: 1,
            name: "About Us",
          },
          {
            id: 2,
            name: "Contact",
          },
          {
            id: 3,
            name: "Careers",
          },
          {
            id: 4,
            name: "Blog",
          },
        ],
        heading: "Company",
      },
      {
        id: 3,
        items: [
          {
            id: 1,
            name: "(800) 951-2284",
          },
          {
            id: 2,
            name: "support@shippers.com",
          },
          {
            id: 3,
            name: "Track My Order",
          },
          {
            id: 4,
            name: "FAQ",
          },
        ],
        heading: "Support",
      },
    ],
  },
  footerDetails: {
    footerInfo: [
      {
        id: 1,
        text: "Privacy Policy",
      },
      {
        id: 2,
        text: "Terms of Services",
      },
      {
        id: 3,
        text: "Sitemap",
      },
    ],
    footerRights: {
      text: "© 2026 SHIPPERS OS. All rights reserved.",
    },
  },
};

export const mainSectionData: PageDataType = {
  heroData: {
    emphasis: "anywhere",
    badgeText: "Trusted by 50,000+ customers",
    badgeType: "check-badge",
    pickupZip: {
      id: "pickup-origin",
      name: "origin",
      label: "Pickup Location",
      placeholder: "ZIP or City",
    },
    submitBtn: {
      icon: "arrow-right",
      label: "Start my Quote",
    },
    btnPrimary: {
      url: "/",
      icon: "arrow-right",
      label: "Get an Instant Quote",
    },
    headingOne: "Ship your car",
    headingTwo: "in the U.S.",
    deliveryZip: {
      id: "pickup-destination",
      name: "delivery",
      label: "Delivery Location",
      placeholder: "ZIP or City",
    },
    description:
      "Transparent pricing with no hidden fees. Automated updates\n            throughout the entire process. Backed by 17,000+ drivers\n            and a vetted carrier network.",
    btnSecondary: {
      url: "/",
      icon: "phone-icon",
      label: "Call (800) 951-3352",
    },
    quoteHeading: "Get your price in 60 seconds",
    securityNote: {
      icon: "lock-icon",
      label: "Your price is locked in, guaranteed. No bait-and-switch.",
    },
    transportType: {
      tipOpen:
        "Open trailers are the most cost effective and popular method to transport vehicles. Most new vehicles are transported to car dealerships on open trailers.",
      radioOne: "Open",
      radioTwo: "Enclosed",
      tipEnclosed:
        "Enclosed trailers protect vehicles from weather, dirt, and rock chips during transport. They are ideal for high-value vehicles.",
    },
    quoteParagraph: "No obligation. No credit card required.",
  },
  layoutCardData: [
    {
      id: 1,
      icon: "CheckBadge",
      title: "Ship your car safe & secure",
      description:
        "Get a quote through our state-of-the-art car shipping cost calculator, and we will connect you with an experienced, reputable driver.",
    },
    {
      id: 2,
      icon: "RouteIcon",
      title: "No-hassle car transport",
      description:
        "We coordinate your door-to-door car shipping order from start to finish and manage your car transportation with care and respect.",
    },
    {
      id: 3,
      icon: "TruckIcon",
      title: "More than an auto transport company",
      description:
        "We offer resources for local car sellers, car dealerships, and clients looking to connect with moving companies.",
    },
  ],
};

export const heroTimeline = {
  sectionHeader: {
    heading: "A simple process",
    sub_heading: "From quote to delivery",
    text: "Share your route and vehicle details, confirm your transport plan, then let us coordinate pickup and delivery with your carrier.",
  },
  timelineSteps: [
    {
      id: 1,
      text: "Provide your pickup and delivery locations along with your vehicle and contact details to receive a transport quote",
      count: "Step 1",
      heading: "Request a Quote",
    },
    {
      id: 2,
      text: "Choose your preferred transport option and complete your shipment booking",
      count: "Step 2",
      heading: "Review & Book",
    },
    {
      id: 3,
      text: "We coordinate with the transport carrier to arrange your vehicle's pickup and delivery",
      count: "Step 3",
      heading: "Pickup & Delivery",
    },
  ],
  timelineHeading: {
    text: "We make international car shipping simple and straightforward. From requesting your quote to final delivery, our team helps coordinate every step of the process.",
    badge: "How it works",
    heading: "Three steps to ship your vehicle",
  },
};

export const heroAbout: HeroAboutType = {
  sectionHeader: {
    header: "Why choose SHIPPERS OS",
    sub_header: "Vehicle shipping, made easier",
    text: "From verified carriers and shipment updates to support from real advisors, we help make every step of your vehicle’s journey easier to manage.",
  },
  valueCards: [
    {
      id: 1,
      icon: "CheckBadge",
      text: "Every carrier on our platform is required to carry cargo insurance on your vehicle, and we verify that coverage before they are assigned to your order.",
      heading: "Fully Insured",
    },
    {
      id: 2,
      icon: "MapPinCheck",
      text: "Get automated SMS and email updates throughout the entire process, at every milestone from pickup to delivery. No guessing.",
      heading: "Automated Updates",
    },
    {
      id: 3,
      icon: "ClockIcon",
      text: "Secure your booking with a small deposit, not hundreds upfront like competitors. Balance is not due until after delivery.",
      heading: "Flexible Deposit",
    },
    {
      id: 4,
      icon: "TruckIcon",
      text: "Every carrier on our platform is verified, insured, and rated. We match you with the best driver for your specific route.",
      heading: "17,000+ Drivers",
    },
    {
      id: 5,
      icon: "MessageSquareIcon",
      text: "Real humans, available by phone, text, and email. Your dedicated shipping advisor handles everything so you do not have to.",
      heading: "Concierge Support",
    },
  ],
};

export const heroService: ServiceInfoType = {
  sectionHeader: {
    header: "Car shipping costs",
    sub_header: "What affects your transport quote?",
    text: "Your quote can vary based on your vehicle’s size and condition, the route, transport type, carrier availability, and when you ship.",
  },
  serviceIntro: {
    url: "/",
    icon: "ChevronRight",
    link: "Shipping cost information",
    heading: "How much do car transport companies charge?",
    description: [
      {
        id: 1,
        text: "Car shipping costs are based on several factors, including current\n                 market trends, carrier availability, and fuel prices. Your total cost\n                 will also depend on the type of car you want to move, where it needs\n                 to go, its size, condition (or if it has any modifications), total\n                 transport distance, transport type (open or enclosed trailer\n                 shipment), and finally, the time of year when you book.",
      },
      {
        id: 2,
        text: "Get a quote with our car shipping calculator, use our Live Chat or call (844) 748-4550",
      },
    ],
  },
  serviceDetails: {
    divider: "DetailsDivider",
    plusIcon: "PlusIcon",
    detailsItems: [
      {
        id: 1,
        icon: "SportCarIcon",
        heading: "Size and weight of vehicle",
        description:
          "Longer, taller or heavier-than-average vehicles require special accommodations by car transport companies and, as a result, the price may vary.",
      },
      {
        id: 2,
        icon: "SteeringWheelIcon",
        heading: "The car condition",
        description:
          "Shipping inoperable vehicles costs more because it requires extra tools and labor for car shipping companies to accommodate the cargo. But if your car rolls, steers, and brakes, we can ship it.",
      },
      {
        id: 3,
        icon: "MapMarkerDistanceIcon",
        heading: "The shipping distance",
        description:
          "You can track your order by logging into your account and visiting the\n                                  Orders section. You will receive tracking information via email once your\n                                  order ships. For real-time updates, you can also use the tracking number\n                                  provided in your shipping confirmation email.",
      },
    ],
  },
};

export const appHeroProps = {
  badgeText: "Trusted by 50,000+ customers",
  badgeType: "check-badge",
  headingOne: "Ship your car",
  emphasis: "anywhere",
  headingTwo: "in the U.S.",
  description: `Transparent pricing with no hidden fees. Automated updates
            throughout the entire process. Backed by 17,000+ drivers
            and a vetted carrier network.`,
  btnPrimary: {
    label: "Get an Instant Quote",
    icon: "arrow-right",
    url: "/",
  },
  btnSecondary: {
    label: "Call (800) 951-3352",
    icon: "phone-icon",
    url: "/",
  },
  quoteHeading: "Get your price in 60 seconds",
  quoteParagraph: "No obligation. No credit card required.",
  pickupZip: {
    id: "pickup-origin",
    label: "Pickup Location",
    placeholder: "ZIP or City",
    name: "origin",
  },
  deliveryZip: {
    id: "pickup-destination",
    label: "Delivery Location",
    placeholder: "ZIP or City",
    name: "delivery",
  },
  transportType: {
    radioOne: "Open",
    tipOpen:
      "Open trailers are the most cost effective and popular method to transport vehicles. Most new vehicles are transported to car dealerships on open trailers.",
    radioTwo: "Enclosed",
    tipEnclosed:
      "Enclosed trailers protect vehicles from weather, dirt, and rock chips during transport. They are ideal for high-value vehicles.",
  },
  submitBtn: {
    label: "Start my Quote",
    icon: "arrow-right",
  },
  securityNote: {
    label: "Your price is locked in, guaranteed. No bait-and-switch.",
    icon: "lock-icon",
  },
};

export const heroLayoutCardData = [
  {
    id: 1,
    icon: "CheckBadge",
    title: "Ship your car safe & secure",
    description: `Get a quote through our state-of-the-art car shipping cost calculator, and we'll connect you with an experienced, reputable driver.`,
    link: "Get Quote",
    linkIcon: "ChevronRight",
  },
  {
    id: 2,
    icon: "RouteIcon",
    title: "No-hassle car transport",
    description: `We coordinate your door-to-door car shipping order from start to finish and manage your car transportation with care and respect.`,
    link: "Door-to-door Service",
    linkIcon: "ChevronRight",
  },
  {
    id: 3,
    icon: "TruckIcon",
    title: "More than an auto transport company",
    description: `We offer resources for local car sellers, car dealerships, and clients looking to connect with moving companies.`,
    link: " Moving calculator",
    linkIcon: "ChevronRight",
  },
];

export const heroTimelineData = {
  timelineHeading: {
    badge: "Process",
    heading: "Our Process",
    text: "From strategy to execution, our process ensures we create custom marketing plans that drive results. We understand your goals, tailor our approach, and execute with precision to deliver measurable success.",
  },
  timelineSteps: [
    {
      id: 1,
      count: "Step 1",
      heading: "Get an instant quote and book your order",
      text: "Use our free instant quote calculator to get an estimate or call a Montway advisor at (844) 748-4550. When you’re ready to book, just follow the directions in your email or give us a  call. At booking, a representative will review your shipment information and confirm your order. No payment is required until your shipment is scheduled for pickup. ",
    },
    {
      id: 2,
      count: "Step 2",
      heading: "We pick up your vehicle",
      text: "Schedule your pickup date, time and an easy-to-access pickup location with your trucker. You can even release your car while you’re at work.",
    },
    {
      id: 3,
      count: "Step 3",
      heading: "Receive your vehicle",
      text: "Reuniting you and your vehicle is an exciting moment—and one we look forward to at Montway! Your trucker will call you when your vehicle is almost home so you can greet them both right at your own driveway (or a nearby agreed-upon location).",
    },
  ],
};

export const heroAboutData = {
  sectionHeader: {
    heading: "Why choose SHIPPERS OS",
    text: "These principles guide everything we do, from how we develop our products to how we interact with our customers and each other.",
  },
  valueCards: [
    {
      id: 1,
      icon: "CheckBadge",
      heading: "Fully Insured",
      text: "Every carrier on our platform is required to carry cargo insurance on your vehicle, and we verify that coverage before they are assigned to your order.",
    },
    {
      id: 2,
      icon: "MapPinCheck",
      heading: "Automated Updates",
      text: "Get automated SMS and email updates throughout the entire process, at every milestone from pickup to delivery. No guessing.",
    },
    {
      id: 3,
      icon: "ClockIcon",
      heading: "Flexible Deposit",
      text: "Secure your booking with a small deposit, not hundreds upfront like competitors. Balance is not due until after delivery.",
    },
    {
      id: 4,
      icon: "TruckIcon",
      heading: "17,000+ Drivers",
      text: "Every carrier on our platform is verified, insured, and rated. We match you with the best driver for your specific route.",
    },
    {
      id: 5,
      icon: "MessageSquareIcon",
      heading: "Concierge Support",
      text: `Real humans, available by phone, text, and email. Your dedicated shipping advisor handles everything so you don't have to.`,
    },
  ],
};

export const heroServiceIntro = {
  heading: "How much do car transport companies charge?",
  description: [
    {
      id: 1,
      text: `Car shipping costs are based on several factors, including current
                market trends, carrier availability, and fuel prices. Your total cost
                will also depend on the type of car you want to move, where it needs
                to go, its size, condition (or if it has any modifications), total
                transport distance, transport type (open or enclosed trailer
                shipment), and finally, the time of year when you book.`,
    },
    {
      id: 2,
      text: "Get a quote with our car shipping calculator, use our Live Chat or call (844) 748-4550",
    },
  ],
  url: "/",
  link: "Shipping cost information",
  icon: ChevronRight,
};

export const heroServiceDetails = {
  divider: DetailsDivider,
  plusIcon: PlusIcon,
  detailsItems: [
    {
      id: 1,
      icon: SportCarIcon,
      heading: "Size and weight of vehicle",
      description:
        "Longer, taller or heavier-than-average vehicles require special accommodations by car transport companies and, as a result, the price may vary.",
    },
    {
      id: 2,
      icon: SteeringWheelIcon,
      heading: "The car condition",
      description:
        "Shipping inoperable vehicles costs more because it requires extra tools and labor for car shipping companies to accommodate the cargo. But if your car rolls, steers, and brakes, we can ship it.",
    },
    {
      id: 3,
      icon: MapMarkerDistanceIcon,
      heading: "The shipping distance",
      description: `You can track your order by logging into your account and visiting the
                                Orders section. You will receive tracking information via email once your
                                order ships. For real-time updates, you can also use the tracking number
                                provided in your shipping confirmation email.`,
    },
  ],
};

export const stepperSteps = {
  FIRST: 1,
  SECOND: 2,
  THIRD: 3,
  FOURTH: 4,
};

export const quoteRecordData = {
  pickupLocation: "",
  deliveryLocation: "",
  transportType: "",
  year: null,
  make: "",
  model: "",
  email: "",
  pickupDate: "",
  phone: "",
  price: null,
  miles: "",
  condition: "running",
  id: "",
};

export const portalDashboardData = {
  header: {
    heading: "Overview",
    text: "For the entire service",
  },
  statistics: [
    {
      id: 1,
      stat: 6,
      text: "Total quotes",
    },
    {
      id: 2,
      stat: 3,
      text: "Booked Shipments",
    },
    {
      id: 3,
      stat: 2,
      text: "Quotes Calculated Today",
    },
    {
      id: 4,
      stat: 1,
      text: "Orders Booked Today",
    },
  ],
  tableData: {
    heading: "Recent Bookings",
    link: "View all",
    tableHead: [
      {
        id: 1,
        col: "Customer",
      },
      {
        id: 2,
        col: "Vehicle / Route",
      },
      {
        id: 3,
        col: "Status",
      },
      {
        id: 4,
        col: "Deadline",
      },
    ],
    tableBody: [
      {
        id: 1,
        row: {
          name: "Georgi Ivanov",
          vehicle: "2020 BMW 3 Series",
          transportRoute: "Los Angeles → Phoenix",
          status: "Awaiting pickup",
          deadline: "3 days overdue",
        },
      },
      {
        id: 2,
        row: {
          name: "Georgi Ivanov",
          vehicle: "2020 BMW 3 Series",
          status: "Awaiting pickup",
          deadline: "3 days overdue",
        },
      },
      {
        id: 3,
        row: {
          name: "Georgi Ivanov",
          vehicle: "2020 BMW 3 Series",
          status: "Awaiting pickup",
          deadline: "3 days overdue",
        },
      },
      {
        id: 4,
        row: {
          name: "Georgi Ivanov",
          vehicle: "2020 BMW 3 Series",
          status: "Awaiting pickup",
          deadline: "3 days overdue",
        },
      },
    ],
  },
};

export const portalShipmentsData = {
  header: {
    heading: "Booked Shipments",
    text: "",
  },
  statistics: [
    {
      id: 1,
      stat: 128,
      text: "Total Bookings",
    },
    {
      id: 2,
      stat: 10,
      text: "Pending",
    },
    {
      id: 3,
      stat: 5,
      text: "Confirmed",
    },
  ],
  tableData: {
    heading: "Booked Orders",
    link: "View all",
    tableHead: [
      {
        id: 1,
        col: "ORDER ID",
      },
      {
        id: 2,
        col: "CUSTOMER",
      },
      {
        id: 3,
        col: "VEHICLE",
      },
      {
        id: 4,
        col: "TOTAL",
      },
    ],
    tableBody: [
      {
        id: 1,
        row: {
          orderId: "FIO3Hc0xQtU",
          customer: "Georgi Ivanov",
          vehicle: "2020 BMW 3 Series",
          total: "$ 1 890",
        },
      },
      {
        id: 2,
        row: {
          orderId: "FIO3Hc0xQtU",
          customer: "Georgi Ivanov",
          vehicle: "2020 BMW 3 Series",
          total: "$ 1 890",
        },
      },
      {
        id: 3,
        row: {
          orderId: "FIO3Hc0xQtU",
          customer: "Georgi Ivanov",
          vehicle: "2020 BMW 3 Series",
          total: "$ 1 890",
        },
      },
      {
        id: 4,
        row: {
          orderId: "FIO3Hc0xQtU",
          customer: "Georgi Ivanov",
          vehicle: "2020 BMW 3 Series",
          total: "$ 1 890",
        },
      },
    ],
  },
};

export const portalQuotesData = {
  header: {
    heading: "Calculated Quotes",
    text: "Overview of submitted quotes",
  },
  statistics: [
    {
      id: 1,
      stat: 128,
      text: "Total calculations",
    },
    {
      id: 2,
      stat: 10,
      text: "Confirmed",
    },
    {
      id: 3,
      stat: 5,
      text: "Booked",
    },
  ],
  tableData: {
    heading: "Calculated Quotes",
    link: "View all",
    tableHead: [
      {
        id: 1,
        col: "QUOTE ID",
      },
      {
        id: 3,
        col: "Email",
      },
      {
        id: 4,
        col: "Pickup Location",
      },
      {
        id: 5,
        col: "Delivery Location",
      },
      {
        id: 6,
        col: "VEHICLE",
      },
      {
        id: 6,
        col: "PRICE",
      },
    ],
    tableBody: [
      {
        id: 1,
        row: {
          quoteId: "4vbi3DaCVsM",
          email: "georgiivanov@gmail.com",
          pickupLocation: "Dallas, TX 75201",
          deliveryLocation: "Seattle, WA 98101",
          vehicle: "2020 BMW 3 Series",
          price: "$ 1 890",
        },
      },
      {
        id: 2,
        row: {
          quoteId: "4vbi3DaCVsM",
          email: "georgiivanov@gmail.com",
          pickupLocation: "Dallas, TX 75201",
          deliveryLocation: "Seattle, WA 98101",
          vehicle: "2020 BMW 3 Series",
          price: "$ 1 890",
        },
      },
      {
        id: 3,
        row: {
          quoteId: "4vbi3DaCVsM",
          email: "georgiivanov@gmail.com",
          pickupLocation: "Dallas, TX 75201",
          deliveryLocation: "Seattle, WA 98101",
          vehicle: "2020 BMW 3 Series",
          price: "$ 1 890",
        },
      },
      {
        id: 4,
        row: {
          quoteId: "4vbi3DaCVsM",
          email: "georgiivanov@gmail.com",
          pickupLocation: "Dallas, TX 75201",
          deliveryLocation: "Seattle, WA 98101",
          vehicle: "2020 BMW 3 Series",
          price: "$ 1 890",
        },
      },
    ],
  },
};

export const vehicleYears = [
  {
    year: 2026,
  },
  {
    year: 2025,
  },
  {
    year: 2024,
  },
  {
    year: 2023,
  },
  {
    year: 2022,
  },
  {
    year: 2021,
  },
  {
    year: 2020,
  },
  {
    year: 2019,
  },
  {
    year: 2018,
  },
  {
    year: 2017,
  },
  {
    year: 2016,
  },
  {
    year: 2015,
  },
  {
    year: 2014,
  },
  {
    year: 2013,
  },
  {
    year: 2012,
  },
  {
    year: 2011,
  },
  {
    year: 2010,
  },
  {
    year: 2009,
  },
  {
    year: 2008,
  },
  {
    year: 2007,
  },
  {
    year: 2006,
  },
  {
    year: 2005,
  },
  {
    year: 2004,
  },
  {
    year: 2003,
  },
  {
    year: 2002,
  },
  {
    year: 2001,
  },
  {
    year: 2000,
  },
  {
    year: 1999,
  },
  {
    year: 1998,
  },
  {
    year: 1997,
  },
  {
    year: 1996,
  },
  {
    year: 1995,
  },
  {
    year: 1994,
  },
  {
    year: 1993,
  },
  {
    year: 1992,
  },
  {
    year: 1991,
  },
  {
    year: 1990,
  },
];

export const priorityListData = [
  {
    id: "1",
    value: "As soon as possible",
  },
  {
    id: "2",
    value: "Within 2 weeks",
  },
  {
    id: "3",
    value: "Within 30 days",
  },
  {
    id: "4",
    value: "More than 30 days",
  },
];

export const dashboardTableColumns = [
  {
    id: 1,
    col: "Order_ID",
  },
  {
    id: 2,
    col: "Customer",
  },
  {
    id: 3,
    col: "Routes",
  },
  {
    id: 4,
    col: "Booking Date",
  },
  {
    id: 5,
    col: "Payment Status",
  },
];

export const shipmentsTableColumn = [
  {
    id: 1,
    col: "Order_ID",
  },
  {
    id: 2,
    col: "Customer",
  },
  {
    id: 3,
    col: "Routes",
  },
  {
    id: 4,
    col: "Booking Date",
  },
  {
    id: 5,
    col: "Payment Status",
  },
];

export const quotesSectionHeading = {
  heading: "Calculated Quotes",
  sub_heading:
    "Review customer quotes and track which have progressed to booking.",
};

export const quotesTableCols = [
  {
    id: 1,
    col: "quoteId",
  },
  {
    id: 2,
    col: "Routes",
  },
  {
    id: 3,
    col: "Vehicle",
  },
  {
    id: 4,
    col: "Email",
  },
  {
    id: 5,
    col: "Phone",
  },
  {
    id: 6,
    col: "Price",
  },
  {
    id: 7,
    col: "Miles",
  },
];

export const heroServiceData = {
  sectionHeader: {
    header: "Vehicle transport services",
    sub_header: "The right way to move your vehicle",
    text: `Choose the transport option that fits your vehicle, then coordinate a
        convenient pickup and delivery plan with your carrier.`,
  },
  serviceCards: [
    {
      id: 1,
      icon: CarFront,
      badge: "Popular and practical",
      heading: "Open car transport",
      description: `Your vehicle travels on an open carrier, similar to the trucks
              commonly used to deliver new cars. It is a widely available
              option for everyday vehicles.`,
      checkIcon: Check,
      cardFacts: [
        {
          id: 1,
          fact: "A practical choice for most standard vehicles",
        },
        {
          id: 2,
          fact: `Your vehicle is exposed to normal outdoor conditions during
                transit`,
        },
      ],
    },
    {
      id: 2,
      icon: ShieldCheck,
      badge: "Added coverage from the elements",
      heading: "Enclosed car transport",
      description: `Your vehicle travels inside an enclosed trailer, shielded from
              weather and road debris. This option is often selected for
              classic, luxury, or specialty vehicles.`,
      checkIcon: Check,
      cardFacts: [
        {
          id: 1,
          fact: "Protection from exposure to weather and road debris",
        },
        {
          id: 2,
          fact: "Carrier availability and timing can differ from open transport",
        },
      ],
    },
    // <CarFront aria-hidden="true" size={25} />
  ],
  serviceDetails: {
    motto: "From first mile to last",
    heading: "Pickup and delivery, coordinated",
    description: `Agree on accessible locations and timing with your carrier.
                Exact arrangements depend on your route and local access.`,
    detailsCards: [
      {
        id: 1,
        icon: MapPin,
        heading: "Choose a meeting point",
        description: `Share pickup and drop-off addresses. If a large carrier cannot safely
          reach a street, arrange a nearby accessible location together.`,
      },
      {
        id: 2,
        icon: MapPin,
        heading: "Coordinate your delivery",
        description: `Confirm the delivery address and timing with your carrier. If a truck cannot safely
          reach the address, arrange a nearby accessible meeting point together.`,
      },
    ],
  },
};

export const faqData = {
  sectionHeader: {
    heading: "FAQ",
    sub_heading: "Questions about vehicle shipping?",
    text: "Find helpful answers about quotes, transport options, and what to expect along the way.",
  },
  faqItems: [
    {
      id: 1,
      question: "What affects the cost of shipping a vehicle?",
      answer:
        "Pricing depends on factors such as the pickup and delivery locations, vehicle size and condition, transport type, and your timing. Request a quote with your route details for an estimate tailored to your shipment.",
    },
    {
      id: 2,
      question: "Open vs. enclosed transport?",
      answer:
        "Open transport is a popular option for everyday vehicles. Enclosed transport carries vehicles inside a covered trailer and can be a good fit for classic, luxury, or other high-value vehicles that need added protection from the elements.",
    },
    {
      id: 3,
      question: "How does the vehicle shipping process work?",
      answer:
        "Start with a quote and choose the option that works for you. Once your shipment is arranged, you’ll coordinate pickup details with the carrier, receive updates during transit, and confirm delivery when your vehicle arrives.",
    },
    {
      id: 4,
      question: "Can you transport a vehicle that does not run?",
      answer:
        "In many cases, non-running vehicles can be transported, but equipment and carrier availability may differ. Let us know the vehicle’s condition when requesting your quote so the right arrangements can be made.",
    },
    {
      id: 5,
      question: "How should I prepare my vehicle for pickup?",
      answer:
        "Before pickup, remove personal items and make sure the carrier knows about any operational issues or special handling needs. You’ll also review the vehicle’s condition with the carrier at pickup and delivery.",
    },
    {
      id: 6,
      question: "When will my vehicle be picked up and delivered?",
      answer:
        "Pickup and transit timing varies based on your route, carrier availability, and other shipment details. Your carrier will coordinate the schedule with you and share updates as your vehicle is on its way.",
    },
  ],
  additionalInfo: {
    heading: "Still have a question?",
    text: "Get in touch and we will help you plan your shipment.",
    linkText: "Contact support",
  },
};

export const faqItems = [
  {
    id: 1,
    question: "What affects the cost of shipping a vehicle?",
    answer:
      "Pricing depends on factors such as the pickup and delivery locations, vehicle size and condition, transport type, and your timing. Request a quote with your route details for an estimate tailored to your shipment.",
  },
  {
    id: 2,
    question: "Open vs. enclosed transport?",
    answer:
      "Open transport is a popular option for everyday vehicles. Enclosed transport carries vehicles inside a covered trailer and can be a good fit for classic, luxury, or other high-value vehicles that need added protection from the elements.",
  },
  {
    id: 3,
    question: "How does the vehicle shipping process work?",
    answer:
      "Start with a quote and choose the option that works for you. Once your shipment is arranged, you’ll coordinate pickup details with the carrier, receive updates during transit, and confirm delivery when your vehicle arrives.",
  },
  {
    id: 4,
    question: "Can you transport a vehicle that does not run?",
    answer:
      "In many cases, non-running vehicles can be transported, but equipment and carrier availability may differ. Let us know the vehicle’s condition when requesting your quote so the right arrangements can be made.",
  },
  {
    id: 5,
    question: "How should I prepare my vehicle for pickup?",
    answer:
      "Before pickup, remove personal items and make sure the carrier knows about any operational issues or special handling needs. You’ll also review the vehicle’s condition with the carrier at pickup and delivery.",
  },
  {
    id: 6,
    question: "When will my vehicle be picked up and delivered?",
    answer:
      "Pickup and transit timing varies based on your route, carrier availability, and other shipment details. Your carrier will coordinate the schedule with you and share updates as your vehicle is on its way.",
  },
];

export const additionalFaqInfo = {
  heading: "Still have a question?",
  text: "Get in touch and we will help you plan your shipment.",
  linkText: "Contact support",
};

export const contactInfoData = {
  sectionHeader: {
    heading: "Contact",
    sub_heading: "We are here to help",
    text: "Have a question about your vehicle shipment? Reach out to our support team by phone or email.",
  },
  contactOptions: [
    {
      id: 1,
      icon: Phone,
      eyebrow: "Call our team",
      title: "(800) 951-2284",
      description: "Talk with our support team about your vehicle shipment.",
      href: "tel:+18009512284",
    },
    {
      id: 2,
      icon: Mail,
      eyebrow: "Send us an email",
      title: "support@shippers.com",
      description:
        "Send your questions and we will help you with the next steps.",
      href: "mailto:support@shippers.com",
    },
  ],
};

export const contactOptions = [
  {
    id: 1,
    icon: Phone,
    eyebrow: "Call our team",
    title: "(800) 951-2284",
    description: "Talk with our support team about your vehicle shipment.",
    href: "tel:+18009512284",
  },
  {
    id: 2,
    icon: Mail,
    eyebrow: "Send us an email",
    title: "support@shippers.com",
    description:
      "Send your questions and we will help you with the next steps.",
    href: "mailto:support@shippers.com",
  },
];
