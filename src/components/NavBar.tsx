"use client"

import { BookOpen, Briefcase, ChevronDown, CpuIcon, FolderOpenDot, House, Menu, Moon, Phone, ScanSearch, School, Sun, X } from 'lucide-react';
import { useTranslations } from 'next-intl'
import { handleMouseEnter } from '../../utils/handleMouseEnter';
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF } from '@/lib/seo/business';
import { getTranslatedBlogSlug } from '@/lib/blogTranslations';
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

// Same order as the sections on the homepage
const navItems = [
    { icon: House, section: 'home', labelKey: 'home' as const },
    { icon: Briefcase, section: 'services', labelKey: 'service' as const },
    { icon: FolderOpenDot, section: 'projects', labelKey: 'projects' as const },
    { icon: ScanSearch, section: 'about', labelKey: 'about' as const },
    { icon: CpuIcon, section: 'skills', labelKey: 'skills' as const },
    { icon: School, section: 'portfolio', labelKey: 'portfolio' as const },
];

const iconButton = 'flex items-center justify-center h-9 min-w-9 px-2 gap-1 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-card transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary';
const navLink = (active: boolean) =>
    `px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        active ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
    }`;

export default function NavBar() {

    const pathName = usePathname();
    const router = useRouter();
    const { setTheme, theme } = useTheme();
    const t = useTranslations('NavBar');
    const tContact = useTranslations('Contact');
    const [activeSection, setActiveSection] = useState<string | null>(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    // Section to scroll to once the mobile menu has finished closing
    const pendingSection = useRef<string | null>(null);

    const currentLocale = pathName.split('/')[1];
    const currentPath = pathName.split('/').slice(2).join('/');
    const isHome = currentPath === '';
    const isBlog = currentPath.split('/')[0] === 'blog';

    // For blog post pages, map to the translated slug (or fall back to the blog index)
    const getLocalizedPath = (targetLocale: string): string => {
        const parts = currentPath.split('/');
        if (parts[0] === 'blog' && parts.length > 1 && parts[1]) {
            const translatedSlug = getTranslatedBlogSlug(currentLocale, targetLocale, parts[1]);
            return translatedSlug ? `blog/${translatedSlug}` : 'blog';
        }
        return currentPath;
    };

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY + window.innerHeight * 0.35;
            // The active section is the lowest one already reached. Pages without these sections have no active item.
            let current: string | null = null;
            let currentTop = -1;
            for (const { section } of navItems) {
                const el = document.getElementById(section);
                if (el && el.offsetTop <= scrollY && el.offsetTop > currentTop) {
                    current = section;
                    currentTop = el.offsetTop;
                }
            }
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, [pathName]);

    // Close mobile menu on scroll
    useEffect(() => {
        const handleScroll = () => setMobileMenuOpen(false);
        if (mobileMenuOpen) {
            window.addEventListener('scroll', handleScroll, { passive: true });
        }
        return () => window.removeEventListener('scroll', handleScroll);
    }, [mobileMenuOpen]);

    const handleNav = (section: string) => {
        if (!isHome) {
            setMobileMenuOpen(false);
            router.push('/' + currentLocale + '#' + section);
        } else if (mobileMenuOpen) {
            // Closing the menu interrupts a smooth scroll, so wait for the exit animation
            pendingSection.current = section;
            setMobileMenuOpen(false);
        } else {
            handleMouseEnter(section);
        }
    };

    // On the homepage, scroll to the section instead of navigating (modified clicks keep the default)
    const handleSectionLink = (event: MouseEvent<HTMLAnchorElement>, section: string) => {
        if (!isHome || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        handleMouseEnter(section);
    };

    const trackPhoneClick = () => {
        if (typeof window.gtag === 'function') {
            window.gtag('event', 'phone_click', { page_location: window.location.href });
        }
    };

    const handleMenuClosed = () => {
        if (pendingSection.current) {
            handleMouseEnter(pendingSection.current);
            pendingSection.current = null;
        }
    };

    return (
        <>
            {/* Desktop header */}
            <motion.header
                className="hidden lg:block fixed top-0 inset-x-0 z-50 bg-background/90 backdrop-blur-md border-b border-border"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            >
                <div className="max-w-screen-xl mx-auto h-16 px-6 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                    <Link
                        href={`/${currentLocale}`}
                        onClick={(event) => handleSectionLink(event, 'home')}
                        className="justify-self-start font-bold text-primary whitespace-nowrap rounded-md outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        Killian Colla
                    </Link>

                    <nav className="flex items-center">
                        {navItems.filter(({ section }) => section !== 'home').map(({ section, labelKey }) => (
                            <Link
                                key={section}
                                href={`/${currentLocale}#${section}`}
                                onClick={(event) => handleSectionLink(event, section)}
                                className={navLink(activeSection === section)}
                                aria-current={activeSection === section ? 'true' : undefined}
                            >
                                {t(labelKey)}
                            </Link>
                        ))}
                        <Link
                            href={`/${currentLocale}/blog`}
                            className={navLink(isBlog)}
                            aria-current={isBlog ? 'true' : undefined}
                        >
                            {t('blog')}
                        </Link>
                    </nav>

                    <div className="justify-self-end flex items-center gap-1">
                        <a
                            href={BUSINESS_PHONE_HREF}
                            onClick={trackPhoneClick}
                            className={iconButton}
                            aria-label={BUSINESS_PHONE_DISPLAY}
                            title={BUSINESS_PHONE_DISPLAY}
                        >
                            <Phone className="w-4 h-4" />
                        </a>

                        <DropdownMenu modal={false}>
                            <DropdownMenuTrigger aria-label={t('language')} title={t('language')} className={iconButton}>
                                {currentLocale.toUpperCase()}
                                <ChevronDown className="w-3 h-3" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="mt-2">
                                <DropdownMenuItem onClick={() => router.push('/fr/' + getLocalizedPath('fr'))}>🇫🇷 Français</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => router.push('/en/' + getLocalizedPath('en'))}>🇬🇧 English</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <DropdownMenu modal={false}>
                            <DropdownMenuTrigger aria-label={t('toggle')} title={t('toggle')} className={`${iconButton} relative`}>
                                <Sun className="w-4 h-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                                <Moon className="absolute w-4 h-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="mt-2">
                                <DropdownMenuItem onClick={() => setTheme("light")}>{t('light')}</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setTheme("dark")}>{t('dark')}</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setTheme("system")}>{t('system')}</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <Button asChild size="sm" className="ml-2">
                            <Link href={`/${currentLocale}/contact`}>{tContact('contact-button')}</Link>
                        </Button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile burger nav */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50">
                <motion.div
                    className="flex items-center justify-between px-4 py-3 bg-background/90 backdrop-blur-md border-b border-border"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <span className="font-bold text-sm text-primary">Killian Colla</span>
                    <button
                        onClick={() => {
                            pendingSection.current = null;
                            setMobileMenuOpen(!mobileMenuOpen);
                        }}
                        aria-expanded={mobileMenuOpen}
                        className="p-2 rounded-md hover:bg-card transition-colors"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </motion.div>

                <AnimatePresence onExitComplete={handleMenuClosed}>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                            className="bg-background/95 backdrop-blur-md border-b border-border overflow-hidden"
                        >
                            <div className="px-4 py-3 flex flex-col gap-1">
                                {navItems.map(({ icon: Icon, section, labelKey }) => (
                                    <button
                                        key={section}
                                        onClick={() => handleNav(section)}
                                        className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors text-left w-full ${
                                            activeSection === section
                                                ? 'text-primary bg-primary/10'
                                                : 'text-foreground hover:bg-card'
                                        }`}
                                    >
                                        <Icon className="w-4 h-4 shrink-0" />
                                        {t(labelKey)}
                                    </button>
                                ))}

                                <button
                                    onClick={() => { router.push('/' + currentLocale + '/blog'); setMobileMenuOpen(false); }}
                                    className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-colors text-left w-full ${
                                        isBlog ? 'text-primary bg-primary/10' : 'text-foreground hover:bg-card'
                                    }`}
                                >
                                    <BookOpen className="w-4 h-4 shrink-0" />
                                    {t('blog')}
                                </button>

                                <a
                                    href={BUSINESS_PHONE_HREF}
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        trackPhoneClick();
                                    }}
                                    className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-foreground hover:bg-card transition-colors text-left w-full"
                                >
                                    <Phone className="w-4 h-4 shrink-0 text-primary" />
                                    {BUSINESS_PHONE_DISPLAY}
                                </a>

                                <div className="h-px bg-border my-2" />

                                {/* Language switcher */}
                                <div className="flex gap-2 px-3">
                                    {[
                                        { code: 'fr', flag: '🇫🇷', label: 'FR' },
                                        { code: 'en', flag: '🇬🇧', label: 'EN' },
                                    ].map(({ code, flag, label }) => (
                                        <button
                                            key={code}
                                            onClick={() => { router.push('/' + code + '/' + getLocalizedPath(code)); setMobileMenuOpen(false); }}
                                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs border transition-colors ${
                                                pathName.startsWith('/' + code)
                                                    ? 'border-primary text-primary bg-primary/10'
                                                    : 'border-border hover:border-primary/50'
                                            }`}
                                        >
                                            {flag} {label}
                                        </button>
                                    ))}
                                </div>

                                {/* Theme switcher */}
                                <div className="flex gap-2 px-3 pb-2">
                                    {[
                                        { value: 'light', label: t('light') },
                                        { value: 'dark', label: t('dark') },
                                        { value: 'system', label: t('system') },
                                    ].map(({ value, label }) => (
                                        <button
                                            key={value}
                                            onClick={() => { setTheme(value); setMobileMenuOpen(false); }}
                                            className={`px-3 py-1.5 rounded-md text-xs border transition-colors ${
                                                theme === value
                                                    ? 'border-primary text-primary bg-primary/10'
                                                    : 'border-border hover:border-primary/50'
                                            }`}
                                        >
                                            {label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
}
