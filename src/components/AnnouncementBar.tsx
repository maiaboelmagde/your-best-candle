import { useTranslation } from 'react-i18next'

export default function AnnouncementBar() {
  const { t } = useTranslation()
  return (
    <div className="bg-brown px-4 py-2 text-center text-xs tracking-wide text-cream">
      {t('announcement')}
    </div>
  )
}
