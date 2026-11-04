export const PROFILE = {
  name: 'Dileep P',
  role: 'Team Lead — Visual Design',
  location: 'Bangalore, India',
  company: 'Open Financial Technologies',
  email: 'dileep.p@bankopen.co',
  phone: '+91 97423 20825',
  phoneHref: 'tel:+919742320825',
  behance: 'https://www.behance.net/dilee',
  linkedin: 'https://www.linkedin.com/in/dileep-p-52992859/',
  /* ?v= is a cache-buster. The filename never changes, so browsers and CDNs
     will happily keep serving an old copy after the PDF is replaced. Bump this
     whenever the resume is updated. */
  resume: '/assets/files/Dileep-P-Resume.pdf?v=2026-11',
  headline: ['Vivid yet cultivated.', 'Minimal but roaring.'],
  sub: '13+ years across advertising and fintech — now leading the visual design team at Open Financial Technologies, shaping the identity of six products end to end.'
};

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/work', label: 'Work' },
  { to: '/contact', label: 'Contact' }
];

export const ABOUT = [
  "I lead the visual design team at <strong>Open Financial Technologies</strong>, where I set the creative direction for six fintech products and turn it into work that ships — brand, campaigns, websites, decks, social and print.",
  "Thirteen years in advertising and product taught me the craft; leading a team taught me to scale it. I still design daily, but the bigger job now is building systems other designers can run with, and raising the bar on what leaves the studio.",
  "I believe in being <strong>vivid yet cultivated, and minimal but roaring</strong>. As much as I love colour, I think there's nothing as powerful as a well-edited greyscale image."
];

export const STATS = [
  { n: 13, plus: true, label: 'Years Experience' },
  { n: 8, plus: false, label: 'Years in Advertising' },
  { n: 5, plus: true, label: 'Years in Fintech' },
  { n: 6, plus: true, label: 'Products Designed' },
  { n: 1000, plus: true, label: 'Creative Assets Delivered' }
];

export const EXPERIENCE = [
  {
    date: '2021 — Present',
    org: 'Open Financial Technologies',
    role: 'Team Lead — Visual Design · Bangalore, India',
    products: ['Open Money', 'Zwitch', 'Open Capital', 'Open Books', 'Open Accountant', 'Optotax'],
    chips: ['Brand Design', 'Product Marketing', 'Campaigns', 'Landing Pages', 'Motion', 'Social', 'Sales Collateral', 'Design Systems']
  },
  {
    date: 'Earlier',
    org: 'Homebliss Online Pvt. Ltd. & Unigage',
    role: 'Art Director cum Team Lead',
    chips: ['Art Direction', 'Brand Campaigns', 'Team Leadership', 'Social Media']
  },
  {
    date: '2012 onward',
    org: 'Origami Creative Concepts Pvt. Ltd.',
    role: 'Senior Visualiser · Bangalore, India',
    chips: ['Print Design', 'Outdoor', 'Packaging', 'Pitch Decks', 'Client Presentations']
  }
];

export const EXPERTISE = [
  { name: 'Brand Identity',
    icon: <><path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4 6 9l6 11 6-11-3-5"/></> },
  { name: 'Marketing Campaigns',
    icon: <><path d="M4 10v4h3l8 4V6l-8 4H4z"/><path d="M18.5 9.2a3.2 3.2 0 0 1 0 5.6"/></> },
  { name: 'Product Branding',
    icon: <><path d="M12 3 3 7.5V16l9 4.5 9-4.5V7.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v8.5"/></> },
  { name: 'Creative Direction',
    icon: <><circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2.3 4.7-4.7 2.3 2.3-4.7z"/></> },
  { name: 'Art Direction',
    icon: <><path d="M12 3a9 9 0 1 0 0 18c1.3 0 2-.8 2-1.9 0-1.3 1-2.1 2.3-2.1H18a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><circle cx="7.5" cy="11.5" r=".8"/><circle cx="12" cy="7.8" r=".8"/><circle cx="16" cy="11" r=".8"/></> },
  { name: 'Landing Pages',
    icon: <><rect x="3" y="4.5" width="18" height="15" rx="2"/><path d="M3 9h18M6.5 13h7M6.5 16h10"/></> },
  { name: 'Website Design',
    icon: <><rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8 20h8M12 16.5V20"/><path d="m9.6 8.8-1.8 1.7 1.8 1.7M14.4 8.8l1.8 1.7-1.8 1.7"/></> },
  { name: 'Motion Graphics',
    icon: <><rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M10 9.3 14.8 12 10 14.7z"/></> },
  { name: 'Social Media Design',
    icon: <><circle cx="6" cy="12" r="2.3"/><circle cx="17" cy="6" r="2.3"/><circle cx="17" cy="18" r="2.3"/><path d="m8 11 7-3.7M8 13l7 3.7"/></> },
  { name: 'Email Marketing',
    icon: <><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7.5 8 6 8-6"/></> },
  { name: 'Performance Creatives',
    icon: <><path d="M4 19h16"/><path d="m4 15 4-4 3 3 6-7"/><path d="M17 7h3v3"/></> },
  { name: 'Presentation Design',
    icon: <><path d="M4 4h16"/><rect x="5" y="4.5" width="14" height="10" rx="1.5"/><path d="M12 14.5V17.5M12 17.5l-3 3M12 17.5l3 3"/></> },
  { name: 'Print Design',
    icon: <><path d="M7 8V4h10v4"/><rect x="4" y="8" width="16" height="7.5" rx="1.5"/><path d="M7 13h10v6H7z"/><circle cx="17" cy="11" r=".7"/></> },
  { name: 'Event Branding',
    icon: <><path d="M4 6.5h16v3.3a2.2 2.2 0 0 0 0 4.4v3.3H4v-3.3a2.2 2.2 0 0 0 0-4.4z"/><path d="M13.5 6.5v12"/></> },
  { name: 'AI-assisted Workflow',
    icon: <><path d="M11 3.5 12.7 8.3 17.5 10l-4.8 1.7L11 16.5 9.3 11.7 4.5 10l4.8-1.7z"/><path d="m18 14 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></> }
];

export const PROCESS = [
  { title: 'Discover',  text: 'Understand the audience, product and business goals.',
    icon: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.4 15.4 21 21"/></> },
  { title: 'Strategy',  text: 'Define the creative direction and visual system.',
    icon: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></> },
  { title: 'Design',    text: 'Craft brand, campaigns and product visuals.',
    icon: <><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/><path d="M14.5 5.5l3 3"/></> },
  { title: 'Launch',    text: 'Ship across channels with consistency at scale.',
    icon: <><path d="M13 3c4 1.2 7 4.6 8 8.5-2.4 4-6 6.4-9.5 7.5L8 16 5 12.5C6.4 9 9 5.6 13 3z"/><circle cx="14.5" cy="9.5" r="2"/><path d="M8 16l-3.5 3.5M6.5 14.5 4 15l-.5 2.5 2.5-.5z"/></> },
  { title: 'Measure & Iterate', text: 'Track performance and refine what works.',
    icon: <><path d="M3 20h18"/><path d="M6 20v-6M11 20V8M16 20v-9M21 20V5"/></> }
];

/* Official brand glyphs from Simple Icons (CC0 icon data). Only the brands that
   permit redistribution are here — Adobe, OpenAI and Firefly pulled their marks
   from open icon libraries, so those keep the brand-styled monogram tiles.
   Any tool can also be given `logo: '/assets/img/tools/<name>.svg'` to render a
   supplied official file instead. */
const FIGMA_PATH = 'M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z';
const CLAUDE_PATH = 'm4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z';

export const TOOLS = [
  { abbr: 'C',   name: 'Claude',       bg: '#d97757', svg: CLAUDE_PATH },
  { abbr: 'Ps',  name: 'Photoshop',    bg: '#31a8ff' },
  { abbr: 'Ai',  name: 'Illustrator',  bg: '#ff9a00' },
  { abbr: 'Ae',  name: 'After Effects',bg: '#9999ff' },
  { abbr: 'Fig', name: 'Figma',        bg: '#a259ff', svg: FIGMA_PATH },
  { abbr: 'Pr',  name: 'Premiere Pro', bg: '#9999ff' },
  { abbr: 'Lr',  name: 'Lightroom',    bg: '#0d9488' },
  { abbr: 'Id',  name: 'InDesign',     bg: '#ff3366' },
  { abbr: 'GPT', name: 'ChatGPT',      bg: '#10a37f' },
  { abbr: 'Ff',  name: 'Firefly',      bg: '#ff5a1f' }
];
