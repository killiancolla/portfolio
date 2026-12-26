import type { Metadata } from "next";
import BookingClient from "./BookingClient";

const siteUrl = 'https://www.killian-colla.com';

const titles: Record<string, string> = {
    fr: "Réserver un appel - Killian Colla | Développeur Web Freelance",
    en: "Book a call - Killian Colla | Freelance Web Developer",
};

const descriptions: Record<string, string> = {
    fr: "Réservez un appel gratuit de 30 minutes avec Killian Colla, développeur web freelance. Discutons de votre projet.",
    en: "Book a free 30-minute call with Killian Colla, freelance web developer. Let's talk about your project.",
};

const headings: Record<string, { title: string; subtitle: string }> = {
    fr: { title: "Réservez un appel gratuit", subtitle: "30 minutes pour parler de votre projet — sans engagement." },
    en: { title: "Book a free call", subtitle: "30 minutes to talk about your project — no commitment." },
};

const intros: Record<string, string[]> = {
    fr: [
        "Cet appel découverte gratuit de 30 minutes sert à faire connaissance et à voir si je peux vous aider. Nous parlerons de votre projet, de vos objectifs, de votre budget et de vos délais.",
        "Pour en profiter au mieux, préparez une courte description de votre activité, l'adresse de votre site actuel si vous en avez un, et deux ou trois sites qui vous plaisent. Pas besoin de cahier des charges : quelques notes suffisent.",
        "Après l'appel, vous recevez un devis sous 48 h, sans engagement. Choisissez le créneau qui vous convient ci-dessous.",
    ],
    en: [
        "This free 30-minute discovery call is a chance to get to know each other and see whether I can help. We'll talk about your project, your goals, your budget and your timeline.",
        "To make the most of it, have a short description of your business ready, the address of your current website if you have one, and two or three sites you like. You don't need a detailed brief: a few notes are enough.",
        "After the call, you'll receive a quote within 48 hours, with no commitment. Pick the time that suits you below.",
    ],
};

export async function generateMetadata(
    { params }: { params: Promise<{ locale: string }> }
): Promise<Metadata> {
    const { locale } = await params;

    return {
        title: titles[locale] ?? titles['en'],
        description: descriptions[locale] ?? descriptions['en'],
        alternates: {
            canonical: `${siteUrl}/${locale}/booking`,
            languages: {
                'x-default': `${siteUrl}/fr/booking`,
                'fr': `${siteUrl}/fr/booking`,
                'en': `${siteUrl}/en/booking`,
            },
        },
    };
}

export default async function BookingPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const h = headings[locale] ?? headings['en'];
    const intro = intros[locale] ?? intros['en'];

    return (
        <div className="flex flex-col items-center pt-20 pb-10 w-11/12 max-w-3xl mx-auto gap-6 min-h-screen">
            <div className="text-center">
                <h1 className="text-3xl font-bold">{h.title}</h1>
                <p className="text-muted-foreground text-sm mt-2">{h.subtitle}</p>
            </div>
            <div className="max-w-2xl space-y-3 text-sm leading-relaxed text-muted-foreground">
                {intro.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                ))}
            </div>
            <div className="w-full">
                <BookingClient />
            </div>
        </div>
    );
}
