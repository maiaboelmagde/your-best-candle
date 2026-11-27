import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Flame, Menu, ShoppingBag, X } from 'lucide-react'
import { siteConfig } from '../config/site'
import { useCart } from '../features/cart/cartContext'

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
    const { itemCount: cartCount } = useCart()

    const toggleLang = () =>
        i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `relative py-1 text-lg tracking-wide transition-colors duration-300 hover:text-accent ${isActive
            ? 'text-accent after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-accent'
            : ''
        }`

    return (
        <header className="sticky top-0 z-40 border-b border-gold bg-cream/95 backdrop-blur">
            <nav
                className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3"
                aria-label="Main"
            >
                <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
                    <Flame size={18} className="text-accent" aria-hidden="true" />
                    <span className="font-heading-en text-2xl">{siteConfig.brandName}</span>
                </Link>

                <ul className="hidden items-center gap-7 lg:flex">
                    {links.map((l) => (
                        <li key={l.to}>
                            <NavLink to={l.to} end={l.to === '/'} className={linkClass}>
                                {t(`nav.${l.key}`)}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-3">
                    <button
                        onClick={toggleLang}
                        className="rounded-sm border border-brown/30 px-3 py-1.5 text-sm transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                        {t('nav.switchLang')}
                    </button>

                    <Link
                        title="Cart"
                        to="/cart"
                        aria-label={t('nav.cart')}
                        className="relative grid h-10 w-10 place-items-center transition-colors duration-300 hover:text-accent"
                    >
                        <ShoppingBag size={20} />
                        {cartCount > 0 && (
                            <span className="absolute -end-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-xs text-cream">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    <button
                        className="grid h-10 w-10 place-items-center lg:hidden"
                        onClick={() => setOpen((o) => !o)}
                        aria-label={t('nav.menu')}
                        aria-expanded={open}
                    >
                        {open ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </nav>

            {open && (
                <ul className="flex flex-col gap-3 border-t border-gold px-4 py-4 lg:hidden">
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
