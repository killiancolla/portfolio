"use client"

import { BookOpen, Briefcase, CpuIcon, Flag, FolderOpenDot, House, Menu, Moon, Phone, ScanSearch, School, Sun, X } from 'lucide-react';
import { Dock, DockIcon } from "@/components/magicui/dock";
import { useTranslations } from 'next-intl'
import { handleMouseEnter } from '../../utils/handleMouseEnter';
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_HREF } from '@/lib/seo/business';
import { getTranslatedBlogSlug } from '@/lib/blogTranslations';
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useEffect, useRef, useState } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';

const navItems = [
    { icon: House, section: 'home', labelKey: 'home' as const },
    { icon: ScanSearch, section: 'about', labelKey: 'about' as const },
    { icon: Briefcase, section: 'services', labelKey: 'service' as const },
    { icon: CpuIcon, section: 'skills', labelKey: 'skills' as const },
    { icon: FolderOpenDot, section: 'projects', labelKey: 'projects' as const },
    { icon: School, section: 'portfolio', labelKey: 'portfolio' as const },
];

export default function NavBar() {

    const pathName = usePathname();
    const router = useRouter();
    const { setTheme, theme } = useTheme();
    const t = useTranslations('NavBar');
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
            // Compare positions: the menu order differs from the order of the sections on the page.
            // Pages without these sections have no active item.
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

    const handleMenuClosed = () => {
        if (pendingSection.current) {
            handleMouseEnter(pendingSection.current);
            pendingSection.current = null;
        }
    };

    return (
        <>
            {/* Desktop dock */}
            <motion.div
                className="hidden md:block"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            >
                <Dock className="fixed top-0 mt-4 left-4 lg:left-1/2 lg:-translate-x-1/2 z-10 border border-border bg-background/80 backdrop-blur-md">
                    {navItems.map(({ icon: Icon, section, labelKey }) => (
                        <DockIcon
                            key={section}
                            className={`group relative transition-colors ${activeSection === section ? 'text-primary' : ''}`}
                            onClick={() => handleNav(section)}
                            aria-current={activeSection === section ? 'true' : undefined}
                        >
                            <Icon />
                            <p className='whitespace-nowrap transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 opacity-0 pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 text-xs text-foreground bg-background/90 border border-border rounded-md px-2 py-0.5'>
                                {t(labelKey)}
                            </p>
                        </DockIcon>
                    ))}

                    <DockIcon className="w-px h-5 self-center bg-border pointer-events-none rounded-none bg-transparent" style={{ width: '1px' }}>
                        <div className="w-px h-5 bg-border" />
                    </DockIcon>

                    <DockIcon
                        className={`group relative transition-colors ${isBlog ? 'text-primary' : ''}`}
                        onClick={() => router.push('/' + currentLocale + '/blog')}
                        aria-current={isBlog ? 'true' : undefined}
                    >
                        <BookOpen className="w-4 h-4" />
                        <p className='whitespace-nowrap transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 opacity-0 pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 text-xs text-foreground bg-background/90 border border-border rounded-md px-2 py-0.5'>
                            {t('blog')}
                        </p>
                    </DockIcon>

                    <DockIcon className="w-px h-5 self-center bg-border pointer-events-none rounded-none bg-transparent" style={{ width: '1px' }}>
                        <div className="w-px h-5 bg-border" />
                    </DockIcon>

                    <DockIcon
                        className="group relative transition-colors"
                        onClick={() => {
                            if (typeof window.gtag === 'function') {
                                window.gtag('event', 'phone_click', { page_location: window.location.href });
                            }
                            window.location.href = BUSINESS_PHONE_HREF;
                        }}
                    >
                        <Phone className="w-4 h-4" />
                        <p className='whitespace-nowrap transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 opacity-0 pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 text-xs text-foreground bg-background/90 border border-border rounded-md px-2 py-0.5'>
                            {BUSINESS_PHONE_DISPLAY}
                        </p>
                    </DockIcon>

                    <DockIcon className="group relative">
                        <DropdownMenu>
                            <DropdownMenuTrigger aria-label={t('language')} className="flex items-center justify-center w-full h-full outline-none rounded-full focus-visible:ring-2 focus-visible:ring-primary">
                                <Flag className="w-4 h-4" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="center" className="mt-2">
                                <DropdownMenuItem onClick={() => router.push('/fr/' + getLocalizedPath('fr'))}>🇫🇷 Français</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => router.push('/en/' + getLocalizedPath('en'))}>🇬🇧 English</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </DockIcon>

                    <DockIcon className="group relative">
                        <DropdownMenu>
                            <DropdownMenuTrigger aria-label={t('toggle')} className="flex items-center justify-center w-full h-full outline-none rounded-full focus-visible:ring-2 focus-visible:ring-primary relative">
                                <Sun className="w-4 h-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                                <Moon className="absolute w-4 h-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="center" className="mt-2">
                                <DropdownMenuItem onClick={() => setTheme("light")}>{t('light')}</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setTheme("dark")}>{t('dark')}</DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setTheme("system")}>{t('system')}</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </DockIcon>
                </Dock>
            </motion.div>

            {/* Mobile burger nav */}
            <div className="md:hidden fixed top-0 left-0 right-0 z-50">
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
                                        if (typeof window.gtag === 'function') {
                                            window.gtag('event', 'phone_click', { page_location: window.location.href });
                                        }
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
