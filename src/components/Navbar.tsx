import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Flame, Menu, ShoppingBag, X } from 'lucide-react'
import { siteConfig } from '../config/site'

const links = [
  { to: '/', key: 'home' },
  { to: '/shop', key: 'shop' },
  { to: '/gifts', key: 'gifts' },
  { to: '/customize', key: 'customize' },
  { to: '/about', key: 'about' },
  { to: '/contact', key: 'contact' },
] as const

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const cartCount = 0 // wired to the cart context in phase 5

  const toggleLang = () =>
    i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      isActive ? 'bg-plum text-butter' : 'hover:bg-candy/50'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-plum/10 bg-butter/95 backdrop-blur">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3"
        aria-label="Main"
      >
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-candy">
            <Flame size={20} />
          </span>
          <span className="font-heading-en text-xl font-semibold">
            {siteConfig.brandName}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.to === '/'} className={linkClass}>
                {t(`nav.${l.key}`)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="rounded-full border border-plum/20 px-3 py-1.5 text-sm font-medium hover:bg-lavender/40"
          >
            {t('nav.switchLang')}
          </button>

          <Link
            to="/cart"
            aria-label={t('nav.cart')}
            className="relative grid h-10 w-10 place-items-center rounded-full bg-peach"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -end-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-plum px-1 text-xs text-butter">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            className="grid h-10 w-10 place-items-center rounded-full lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={t('nav.menu')}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-plum/10 px-4 py-3 lg:hidden">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {t(`nav.${l.key}`)}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
