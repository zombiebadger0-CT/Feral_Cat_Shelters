// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

// Google Maps links for each hub's area, shared by the Request a Shelter and
// Donate Materials pages. Change a link here and both pages update.
const HUB_MAPS = {
  glastonbury:
    'https://www.google.com/maps/place/Staples/@41.7237867,-72.6207976,16z/data=!4m9!1m2!2m1!1s2+CT-3,+Glastonbury,+CT!3m5!1s0x89e6522caaf8c741:0x67fb09b27176e393!8m2!3d41.7256886!4d-72.6171067!16s%2Fg%2F1tkc7q2x',
  litchfield:
    'https://www.google.com/maps/place/CT-109+%26+CT-63,+Morris,+CT+06763/@41.6881702,-73.1828144,17z/data=!3m1!4b1!4m6!3m5!1s0x89e794071107ce43:0xa90e7e9f3db4e63d!8m2!3d41.6881662!4d-73.1802395!16s%2Fg%2F11gdsd0lgh',
  terryville:
    'https://www.google.com/maps/place/US-6+%26+CT-72,+Plymouth,+CT+06786/@41.6791121,-73.0034206,17z/data=!4m15!1m8!3m7!1s0x89e7bc0f1799f667:0x86fd6e11726995b!2sUS-6+%26+CT-72,+Plymouth,+CT+06786!3b1!8m2!3d41.6791081!4d-73.0008403!16s%2Fg%2F11f3b8stnr!3m5!1s0x89e7bc0f1799f667:0x86fd6e11726995b!8m2!3d41.6791081!4d-73.0008403!16s%2Fg%2F11f3b8stnr',
};

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Connecticut Cat Shelters',
  tagline: 'Free winter shelters for the feral community cats of Connecticut.',
  favicon: 'img/favicon.ico',

  // Icon used when someone saves the site to a phone's home screen.
  headTags: [
    {
      tagName: 'link',
      attributes: {rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png'},
    },
  ],

  future: {
    v4: true,
  },

  // GitHub Pages deployment config, served at the custom domain.
  // The domain itself is also set in static/CNAME and in the repo's Pages settings.
  url: 'https://ctcatshelters.org',
  baseUrl: '/',
  organizationName: 'zombiebadger0-CT',
  projectName: 'Feral_Cat_Shelters',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  customFields: {
    // Contact options shown on the Request a Shelter and Donate Materials pages.
    // Any left empty show as a greyed-out "coming soon" button.
    contact: {
      // Messenger link for the project's Facebook page, e.g. 'https://m.me/yourpagename'
      messengerUrl: '',
      // WhatsApp number with country code, digits only, e.g. '18605551234'
      whatsappNumber: '',
      // Texting number with country code, digits only, e.g. '18605551234'
      textNumber: '',
      // General project email. Also the fallback for "no hub near you / not sure".
      email: 'info@ctcatshelters.org',
    },
    // Pickup hubs, shown on the Request a Shelter page.
    // The page sorts these alphabetically by town.
    // To add a hub, copy one entry and change it:
    //   town:     the hub's town (the card heading)
    //   pickup:   a rough landmark shown on the card after "Pickup near", e.g. 'Rte 6 x Rte 72'.
    //   mapUrl:   Google Maps link for the pickup area (add it to HUB_MAPS at the top)
    //   serves: towns this hub covers, e.g. ['Bristol', 'Plainville', 'Southington'].
    //           Leave empty [] to hide the "Serves" line.
    //   email:  the hub's address, named for the town, not the volunteer.
    //           Leave '' to show a greyed-out "coming soon" button.
    // Don't add volunteers' names here: this file is public on GitHub.
    hubs: [
      {
        town: 'Terryville',
        pickup: 'Rte 6 x Rte 72',
        mapUrl: HUB_MAPS.terryville,
        serves: [],
        email: 'terryville@ctcatshelters.org',
      },
      {
        town: 'Glastonbury',
        pickup: 'Rte 2 x Rte 3',
        mapUrl: HUB_MAPS.glastonbury,
        serves: [],
        email: 'glastonbury@ctcatshelters.org',
      },
      {
        town: 'Litchfield',
        pickup: 'Rte 63 x Rte 109',
        mapUrl: HUB_MAPS.litchfield,
        serves: [],
        email: 'ctrescuecollection@gmail.com',
      },
    ],
    // Where materials donations go, shown on the Donate Materials page.
    // The page sorts these alphabetically by town.
    //   town:    the hub's name (the card heading and button label)
    //   email:   where donation messages go
    //   dropOff: shown on the card after "Drop off donations near"
    //   mapUrl:  Google Maps link for the drop-off area
    //   wishlistUrl: Amazon wishlist that ships to this hub
    donationHubs: [
      {
        town: 'Glastonbury',
        email: 'glastonbury@ctcatshelters.org',
        dropOff: 'Rte 2 x Rte 3',
        mapUrl: HUB_MAPS.glastonbury,
        wishlistUrl:
          'https://www.amazon.com/hz/wishlist/ls/38E2ET674BAAD?ref_=wl_share',
      },
      {
        town: 'Litchfield',
        email: 'ctrescuecollection@gmail.com',
        dropOff: 'Rte 63 x Rte 109',
        mapUrl: HUB_MAPS.litchfield,
        wishlistUrl:
          'https://www.amazon.com/hz/wishlist/ls/1CCHQ2DESJDXP?ref_=wl_share',
      },
    ],
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: false,
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Picture shown in link previews (Facebook, texts, and so on).
      image: 'img/social-card.jpg',
      colorMode: {
        defaultMode: 'light',
        disableSwitch: true,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'Connecticut Cat Shelters',
        // No alt text: the site name is right next to it, so screen readers
        // would otherwise read the name twice.
        logo: {src: 'img/logo.png', width: 32, height: 32},
        items: [
          {to: '/request-a-shelter', label: 'Request Shelters', position: 'right'},
          {to: '/donate-materials', label: 'Donate Materials', position: 'right'},
          {to: '/instructions', label: 'Download Instructions', position: 'right'},
        ],
      },
      footer: {
        style: 'dark',
        copyright: `© ${new Date().getFullYear()} Connecticut Cat Shelters`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
