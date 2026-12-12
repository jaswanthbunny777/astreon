/**
 * ASTREON Site & Contact Configuration
 * Update boutique address, social handles, and contact channels here.
 * Web3Forms key is loaded strictly from VITE_WEB3FORMS_ACCESS_KEY in .env.
 */
export interface SocialLinkConfig {
  id: 'instagram' | 'facebook' | 'pinterest' | 'youtube';
  label: string;
  handle: string;
  url: string; // Leave empty until official profile URL is supplied
}

export const SITE_CONFIG = {
  brandName: 'ASTREON',
  tagline: 'A LEGACY OF BRILLIANCE',
  conciergeName: 'Jaswanth Thiriveedhi',
  businessEmail: 'bunnyj335@gmail.com',
  phoneDisplay: '+91 93817 72114',
  phoneHref: 'tel:+919381772114',
  whatsappNumber: '919381772114',
  whatsappDisplay: '+91 93817 72114',
  whatsappHref:
    'https://wa.me/919381772114?text=Hello%20ASTREON%20Atelier%2C%20I%20would%20like%20to%20inquire%20about%20a%20piece.',
  // Editable placeholder — replace with exact flagship boutique street address when finalized
  businessAddress: 'Private Atelier Address — Available Upon Appointment (Update in siteConfig.ts)',
  atelierHours: 'Monday – Saturday · 10:30 AM – 8:00 PM IST',
  web3formsEndpoint: 'https://api.web3forms.com/submit',
  getWeb3FormsAccessKey: (): string => {
    return (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ?? '';
  },
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@astreon.official (Configure URL)',
      url: '',
    },
    {
      id: 'pinterest',
      label: 'Pinterest',
      handle: 'ASTREON Haute Joaillerie (Configure URL)',
      url: '',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'ASTREON Fine Jewellery (Configure URL)',
      url: '',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      handle: 'ASTREON Atelier Films (Configure URL)',
      url: '',
    },
  ] as SocialLinkConfig[],
} as const;
