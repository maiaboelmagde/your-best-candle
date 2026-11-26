export const siteConfig = {
  brandName: 'Your Best Candle',
  tagline: {
    en: 'Light up your little happy moments.',
    ar: 'نوّر لحظاتك السعيدة الصغيرة.',
  },
  // PLACEHOLDERS: replace with the real business info
  whatsappNumber: '201000000000', // international format, no + or spaces
  instagramUrl: 'https://instagram.com/your_best_candle',
  facebookUrl: 'https://facebook.com/your.best.candle',
  location: { en: 'Tala, Menoufia, Egypt', ar: 'تلا، المنوفية، مصر' },
  currency: 'EGP',
  minimumOrder: 0,
  deliveryAreas: [
    { id: 'tala', name: { en: 'Tala', ar: 'تلا' }, fee: 0 },
    { id: 'menoufia', name: { en: 'Other Menoufia areas', ar: 'باقي مراكز المنوفية' }, fee: 30 },
    { id: 'other', name: { en: 'Other governorates', ar: 'محافظات أخرى' }, fee: 60 },
  ],
} as const

export type DeliveryArea = (typeof siteConfig.deliveryAreas)[number]
