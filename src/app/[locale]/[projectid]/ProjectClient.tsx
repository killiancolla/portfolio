"use client"

import { projects } from '../../../../data/projects';
import { useParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink, Calendar, Users, PlayCircle, Wrench } from 'lucide-react';
import { useState } from 'react';

function YouTubeFacade({ src, title }: { src: string; title: string }) {
    const [playing, setPlaying] = useState(false);
    const videoId = src.split('/embed/')[1]?.split('?')[0] ?? src.split('youtu.be/')[1];
    const thumbnail = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

    if (playing) {
        return (
            <iframe
                className="w-full aspect-video"
                src={`${src}?autoplay=1`}
                title={title}
                style={{ border: 0 }}
                allow="autoplay; fullscreen"
                allowFullScreen
            />
        );
    }

    return (
        <div className="relative w-full aspect-video cursor-pointer group" onClick={() => setPlaying(true)}>
            <Image src={thumbnail} alt={title} fill className="object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                <PlayCircle className="w-16 h-16 text-white drop-shadow-lg" />
            </div>
        </div>
    );
}

export default function ProjectClient() {
    const { projectid, locale } = useParams() as { projectid: string; locale: string };
    const t = useTranslations('Projects');

    const project = projects.find(p => p.code === projectid);

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Projet non trouvé</h1>
                    <Link href="/">
                        <Button>
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Retour à l&apos;accueil
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12 lg:pt-24 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <Link href="/">
                        <Button variant="outline" className="mb-6">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Retour
                        </Button>
                    </Link>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <div className="space-y-6">
                        <div>
                            <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
                            <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                                <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4" />
                                    {project.date}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Users className="h-4 w-4" />
                                    {project.people} {project.people > 1 ? 'personnes' : 'personne'}
                                </div>
                            </div>
                        </div>

                        {/* Top CTA */}
                        <div className="border border-primary/20 rounded-sm bg-primary/5 p-4">
                          <p className="text-sm font-semibold mb-1">
                            {locale === 'fr'
                              ? 'Vous avez un projet similaire ?'
                              : 'Have a similar project?'}
                          </p>
                          <p className="text-xs text-muted-foreground mb-3">
                            {locale === 'fr'
                              ? 'Je développe des plateformes SaaS, sites web et applications sur mesure.'
                              : 'I build SaaS platforms, websites and custom web applications.'}
                          </p>
                          <div className="flex gap-2 flex-wrap">
                            {project.serviceSlug && (
                              <Link href={`/${locale}/${project.serviceSlug}`}>
                                <Button variant="outline" size="sm">
                                  {locale === 'fr' ? 'Voir ce service' : 'View this service'}
                                </Button>
                              </Link>
                            )}
                            <Link href={`/${locale}/contact`}>
                              <Button size="sm">
                                {locale === 'fr' ? 'Discutons de votre projet →' : "Let's discuss your project →"}
                              </Button>
                            </Link>
                          </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-semibold mb-4">{project.title} — Description</h2>
                            <p className="text-lg leading-relaxed">{t.has(project.code + '_fullDesc') ? t(project.code + '_fullDesc') : t(project.code + '_desc')}</p>
                        </div>

                        <div>
                            <h2 className="text-2xl font-semibold mb-4">{project.title} — Technologies</h2>
                            <div className="flex flex-wrap gap-2">
                                {project.techno.map((tech, index) => (
                                    <span
                                        key={index}
                                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {project.link && (
                            <div>
                                <h2 className="text-2xl font-semibold mb-4">{project.title} — Lien</h2>
                                <Link href={project.link} target="_blank" rel="noopener noreferrer">
                                    <Button>
                                        <ExternalLink className="mr-2 h-4 w-4" />
                                        Voir le projet
                                    </Button>
                                </Link>
                            </div>
                        )}

                        {project.serviceSlug && (
                            <div>
                                <h2 className="text-2xl font-semibold mb-4">Service associé</h2>
                                <Link href={`/${locale}/${project.serviceSlug}`}>
                                    <Button variant="outline">
                                        <Wrench className="mr-2 h-4 w-4" />
                                        En savoir plus sur ce service
                                    </Button>
                                </Link>
                            </div>
                        )}

                        {/* Bottom CTA */}
                        <div className="border border-primary/20 rounded-sm bg-gradient-to-br from-primary/10 via-card to-violet-500/5 p-6">
                          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                            {locale === 'fr' ? 'Votre projet' : 'Your project'}
                          </p>
                          <p className="font-bold mb-1">
                            {locale === 'fr'
                              ? 'Vous avez un projet similaire ?'
                              : 'Have a similar project?'}
                          </p>
                          <p className="text-sm text-muted-foreground mb-4">
                            {locale === 'fr'
                              ? 'Parlons-en. Devis gratuit sous 24h.'
                              : 'Let\'s talk. Free quote within 24h.'}
                          </p>
                          <Link href={`/${locale}/contact`}>
                            <Button className="w-full sm:w-auto">
                              {locale === 'fr' ? 'Me contacter' : 'Contact me'}
                            </Button>
                          </Link>
                        </div>
                    </div>

                    <div className="lg:sticky lg:top-12">
                        <div className="space-y-4">
                            {project.media && project.media.length > 0 ? (
                                project.media.map((media, index) => (
                                    <div key={index} className="rounded-lg overflow-hidden shadow-lg">
                                        {media.type === 'video' ? (
                                            media.src.includes('youtube.com') || media.src.includes('youtu.be') ? (
                                                <YouTubeFacade src={media.src} title={media.alt} />
                                            ) : (
                                                <video
                                                    className="w-full aspect-video object-cover"
                                                    controls
                                                    muted
                                                    playsInline
                                                >
                                                    <source src={`/${media.src}`} type={media.src.endsWith('.mov') ? 'video/quicktime' : 'video/mp4'} />
                                                    Votre navigateur ne supporte pas la balise vidéo.
                                                </video>
                                            )
                                        ) : (
                                            <Image
                                                className="w-full aspect-video object-cover"
                                                width={800}
                                                height={450}
                                                src={media.src.startsWith('http') ? media.src : `/${media.src}`}
                                                alt={media.alt}
                                                priority={index === 0}
                                            />
                                        )}
                                    </div>
                                ))
                            ) : (
                                <div className="rounded-lg bg-gray-100 aspect-video flex items-center justify-center">
                                    <p className="text-gray-500">Aucun média disponible</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
