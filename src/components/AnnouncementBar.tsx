import { useTranslation } from 'react-i18next'

export default function AnnouncementBar() {
  const { t } = useTranslation()
  return (
    <div className="bg-plum px-4 py-2 text-center text-sm text-butter">
      {t('announcement')}
    </div>
  )
}
