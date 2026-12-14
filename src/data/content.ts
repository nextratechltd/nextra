/**
 * All the text on the site lives in this file.
 * Anything in [square brackets] is a placeholder waiting for real content from Nextra.
 * To update the site, edit the values here. The components do not need to change.
 */

export const company = {
  name: "Nextra Technologies Ltd",
  shortName: "nextra",
  phone: "0813 007 2341",
  phoneLink: "tel:+2348130072341",
  // Contact form submissions are emailed by Formspree (formspree.io) to the address set up there.
  formEndpoint: "https://formspree.io/f/xkjbrppr",
  rcNumber: "RC 7072722",
  // Digits only, with country code (234 replaces the leading 0). Used for WhatsApp links.
  whatsappNumber: "2347088627584",
  email: "info@nextratechnologiesltd.com",
  address: "15 Tunde Bello Street, Isashi Road, off Akute, Ogun State",
  serviceArea: "Lagos, Ogun and across Nigeria",
};

/** Social media profiles, shown in the footer. Remove a line to hide it. */
export const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/collinsinstallationservices" },
  { name: "Instagram", href: "https://www.instagram.com/nextratechnologiesltd" },
  { name: "TikTok", href: "https://www.tiktok.com/@nextratechnologiesltd" },
];

/** Builds a WhatsApp link that opens a chat with a ready-typed message. */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsAppMessage = "Hello Nextra Technologies, I would like to make an enquiry.";

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Industries", href: "#industries" },
  { label: "Solutions", href: "#solutions" },
  { label: "Our work", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  image: "/images/hero.jpg",
  headline: "Solar power and security,",
  highlight: "installed properly",
  text: "Complete solar, inverter and CCTV systems for homes, shops and businesses, supplied and installed by a team that stays with you after the job.",
  startingPrice: "₦1,000,000",
};

export const stats = [
  { value: "500+", label: "Installations" },
  { value: "10+", label: "Years in business" },
  { value: "12+", label: "States served" },
];

export const about = {
  heading: "Ten years of keeping homes and businesses powered and protected",
  story:
    "Nextra Technologies Ltd designs, supplies and installs solar power and CCTV security systems for homes and businesses in more than 12 states, and we are available for projects anywhere in Nigeria. With more than ten years in the field and over 500 installations behind us, we have learned that a good system is more than good equipment. It is the right size for your load, installed cleanly, and backed by a team that picks up the phone when you need us.",
  promise: "Reliable power. Secure property.",
  mainImage: "/images/installs/home-felicity.jpg",
  secondImage: "/images/installs/home-vomi.jpg",
  points: [
    {
      title: "Sized to your actual load",
      text: "We work out what you need to power before we recommend anything, so you never overpay or run short.",
    },
    {
      title: "Solar and security under one roof",
      text: "One team for your inverter, batteries and CCTV, planned together so everything works as one system.",
    },
    {
      title: "Clean installation, proper handover",
      text: "Neat wiring, a tested system and a walkthrough, so you know exactly how everything works.",
    },
  ],
};

export const reasons = [
  {
    title: "Professionally installed",
    text: "Every system is fitted, tested and handed over by a trained team.",
  },
  {
    title: "Quality equipment",
    text: "Clear specifications on every package, so you know what you are paying for.",
  },
  {
    title: "Quotes without pressure",
    text: "Message us or send the form. We confirm details before any payment.",
  },
  {
    title: "Support after install",
    text: "Technical help and maintenance when you need it, not only on day one.",
  },
];

/** Property types Nextra serves. `icon` must match a key in PropertyIcon (components/Icons.tsx). */
export const industries = [
  { icon: "home", title: "Homes", quoteFor: "my home", text: "Keep lights, fans, fridges and gates running through outages." },
  { icon: "shop", title: "Shops and markets", quoteFor: "my shop", text: "Keep tills, freezers and lighting on all day without a generator." },
  { icon: "office", title: "Offices", quoteFor: "my office", text: "Power computers, networks and cooling without interruption." },
  { icon: "school", title: "Schools", quoteFor: "my school", text: "Reliable power for classrooms and admin blocks, plus CCTV for the grounds." },
  { icon: "clinic", title: "Clinics and pharmacies", quoteFor: "my clinic or pharmacy", text: "Dependable power for equipment, lighting and medicine storage." },
  { icon: "venue", title: "Churches and event centres", quoteFor: "my church or event centre", text: "Power sound systems, lighting and cooling for services and events." },
  { icon: "hotel", title: "Hotels and restaurants", quoteFor: "my hotel or restaurant", text: "Keep rooms, kitchens and cold rooms running for your guests." },
  { icon: "factory", title: "Factories and warehouses", quoteFor: "my factory or warehouse", text: "Large-capacity systems for machinery, plus CCTV across the site." },
];
export const solutions = [
  {
    tier: "Package one",
    name: "3kVA system",
    spec: "3kVA inverter · 2.5kWh lithium battery",
    features: [
      "4 × 650W solar panels",
      "PV and AC cables",
      "AC and DC breakers",
      "Voltage surge protection",
      "Bypass switch and accessories",
      "Installation and delivery included",
      "2-year inverter warranty",
      "5-year battery warranty",
    ],
    loads: "1 TV, 5 lighting points, 2 fans, 1 freezer, 1 blender and a laptop",
    price: "₦2,200,000",
  },
  {
    tier: "Package two",
    name: "4kVA system",
    spec: "4kVA inverter · 5kWh lithium battery",
    features: [
      "5 × 650W solar panels",
      "PV and AC cables",
      "AC and DC breakers",
      "Voltage surge protection",
      "Bypass switch and accessories",
      "Installation and delivery included",
      "2-year inverter warranty",
      "5-year battery warranty",
    ],
    loads: "2 TVs, 10 lighting points, 3 fans, 1 fridge or freezer, 1 blender, a washing machine and a pumping machine",
    price: "₦3,200,000",
  },
  {
    tier: "Package three",
    name: "6kVA system",
    spec: "6kVA inverter · 16kWh lithium battery",
    features: [
      "12 × 650W solar panels",
      "PV and AC cables",
      "AC and DC breakers",
      "Voltage surge protection",
      "Bypass switch and accessories",
      "Installation and delivery included",
      "2-year inverter warranty",
      "5-year battery warranty",
    ],
    loads: "3 TVs, 20 lighting points, 4 fans, 2 fridges or freezers, 1 blender, 1 AC, a washing machine and a pumping machine",
    price: "₦5,500,000",
  },
];

/** The wide "custom quote" card under the three packages. */
export const customQuote = {
  tier: "Custom",
  title: "Need something different?",
  text: "Tell us what you want to power. We will recommend a system sized to your load and send you a quote.",
  features: [
    "Sized to your actual load",
    "Solar, inverter and battery systems of any size",
    "CCTV and surveillance for homes and businesses",
    "Free quote",
  ],
  whatsappMessage: "Hello Nextra Technologies, I would like a custom quote.",
};

/**
 * Photos for the "Our work" gallery. Files live in public/images/gallery.
 * To add a photo, drop the file in that folder and add a line here.
 * To remove one, delete its line.
 */
export const gallery = [
  { image: "/images/gallery/01-roof-panels-1.jpg", alt: "Solar panels installed on a corrugated metal roof" },
  { image: "/images/gallery/02-roof-panels-2.jpg", alt: "Solar panels mounted on a dark metal roof" },
  { image: "/images/gallery/03-roof-panels-3.jpg", alt: "Solar panel array on a commercial rooftop" },
  { image: "/images/gallery/04-wall-chrisolar-1.jpg", alt: "Wall-mounted solar inverter with battery below" },
  { image: "/images/gallery/05-roof-panels-4.jpg", alt: "Two solar panel arrays on a grey roof" },
  { image: "/images/gallery/06-wall-gospower-vami.jpg", alt: "Two inverters with a lithium battery cabinet" },
  { image: "/images/gallery/07-wall-foresolar-pattern.jpg", alt: "Hybrid inverter and battery on a textured wall" },
  { image: "/images/gallery/08-wall-felicity-dual.jpg", alt: "Dual inverter setup with battery cabinet" },
  { image: "/images/gallery/09-wall-chrisolar-2.jpg", alt: "Inverter and wall battery on a yellow wall" },
  { image: "/images/gallery/10-wall-gospower-cworth.jpg", alt: "Inverter and lithium battery in a corner installation" },
  { image: "/images/gallery/11-wall-chrisolar-itel.jpg", alt: "Inverter with a large wall-mounted battery" },
  { image: "/images/gallery/12-wall-sms-gold.jpg", alt: "Hybrid inverter and lithium battery installation" },
  { image: "/images/gallery/13-wall-luxsun.jpg", alt: "Inverter and battery cabinet installed beside a window" },
  { image: "/images/gallery/14-wall-gospower-four.jpg", alt: "Large installation with four inverters and four batteries" },
  { image: "/images/gallery/15-wall-deye-four-batteries.jpg", alt: "Hybrid inverter with four lithium batteries, breakers and DC distribution box" },
];

// Reviews are switched off for now (the Reviews section is not rendered in App.tsx).
// To bring them back: add real reviews here (with the customer's permission),
// then add <Reviews /> back to App.tsx.
export const reviews = [
  { text: "[Paste a real customer review here.]", name: "[Customer name]", location: "[Location]" },
  { text: "[Paste a real customer review here.]", name: "[Customer name]", location: "[Location]" },
  { text: "[Paste a real customer review here.]", name: "[Customer name]", location: "[Location]" },
];

export const steps = [
  { title: "Enquire", text: "Message us or send the form. Tell us what you need to power or protect." },
  { title: "Assess", text: "We review your load and recommend a system." },
  { title: "Quote", text: "You get a clear quote with the full specification." },
  { title: "Inspect", text: "Where needed, we visit the site before scheduling the install." },
  { title: "Install", text: "Our engineers install, test and hand over your system." },
  { title: "Support", text: "Technical help and maintenance after the job is done." },
];

export const faqs = [
  {
    question: "Do I pay to request a quote?",
    answer:
      "No. Quotes are free. There is a small fee only if you want us to visit and inspect your site.",
  },
  {
    question: "How much does a solar system cost?",
    answer:
      "It depends on the size of the system, and on the price of goods and logistics at the time. Tell us what you want to power and we will send you a quote.",
  },
  {
    question: "How do I pay?",
    answer:
      "By bank transfer. We take 80% up front. We do not offer instalment payments.",
  },
  {
    question: "How long does installation take?",
    answer:
      "Installation takes two to three days after payment is made.",
  },
  {
    question: "Which areas do you cover?",
    answer:
      "We install across Nigeria. States outside Lagos have an additional cost for installation and logistics.",
  },
  {
    question: "Can you add solar to my generator or the grid?",
    answer:
      "Yes. We can add solar to your existing power sources, such as a generator or the grid.",
  },
  {
    question: "What size system do I need?",
    answer:
      "We design your system around your loads and appliances. As a guide, a 5kVA system can comfortably run lighting points, a TV, fans, a freezer, an AC, a washing machine and a pumping machine.",
  },
  {
    question: "What batteries and warranty do you offer?",
    answer:
      "We use lithium batteries only. Our packages come with a 2-year inverter warranty and a 5-year battery warranty, and solar panels carry up to 10 years.",
  },
  {
    question: "What happens after installation?",
    answer:
      "We handle the full setup, including wiring and testing, before handing over to you. You also get 6 months of free system checks and maintenance.",
  },
  {
    question: "What kinds of CCTV do you install, and what do they cost?",
    answer:
      "We offer solar-powered stand-alone CCTV from ₦100,000, and wired systems with a traditional DVR or NVR from ₦250,000.",
  },
  {
    question: "Can I watch my cameras on my phone?",
    answer:
      "Yes. Every CCTV installation, solar-powered or wired, can be viewed on your mobile device from anywhere in the world.",
  },
];

export const enquiryTopics = [
  "General enquiry",
  "Quote for solar & inverter",
  "Quote for CCTV & surveillance",
  "Maintenance or support",
];

export const footerLinks = {
  company: [
    { label: "About", href: "#about" },
    { label: "Our work", href: "#gallery" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  solutions: [
    { label: "Solar & inverter", href: "#solutions" },
    { label: "CCTV", href: "#solutions" },
    { label: "Industries", href: "#industries" },
    { label: "Custom quote", href: "#custom-quote" },
  ],
};
