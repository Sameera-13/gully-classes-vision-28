import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import lankanGrooveImg from "@/assets/media-lankan-groove-ghatkopar.jpg";
import fpjAbdulMunafImg from "@/assets/media-fpj-abdul-munaf.jpg";
import fpjAbdulKareemImg from "@/assets/media-fpj-abdul-kareem.jpg";

interface MediaArticleImage {
    src: string;
    caption: string;
}

interface MediaItem {
    title: string;
    subtitle?: string;
    source: string;
    byline?: string;
    date?: string;
    excerpt: string;
    link?: string;
    image?: string;
    articleImages?: MediaArticleImage[];
    articleParagraphs?: string[];
}

export default function MediaCoverage() {
    const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);

    const mediaItems: MediaItem[] = [
        {
            title: "Lankan groove in Ghatkopar",
            source: "Press Feature",
            excerpt: "Less-privileged students of the Gully Classes Foundation (GCF) in Ghatkopar gave Sri Lankan actor and dancer Damithri Subasinghe a memorable welcome to the city, spending the day dancing, singing, and discussing shared dreams as part of AIESEC.",
            image: lankanGrooveImg
        },
        {
            title: "Abdul Munaf, founder of Gully Classes Foundation",
            subtitle: "Endorser: Abdul Kareem, chartered accountant",
            source: "Free Press Journal",
            byline: "FPJ Web Desk",
            date: "May 8, 2025",
            excerpt: "Starting with a community page called 'Help others' in 2017, Abdul Munaf built Gully Classes Foundation across Kota, Jagruti Nagar, and Azad Nagar, educating 90 students and organizing weekend Mithi river clean-ups.",
            image: fpjAbdulMunafImg,
            articleImages: [
                {
                    src: fpjAbdulMunafImg,
                    caption: "Abdul Munaf, founder of Gully Classes Foundation"
                },
                {
                    src: fpjAbdulKareemImg,
                    caption: "Abdul Kareem, chartered accountant"
                }
            ],
            articleParagraphs: [
                "Abdul Munaf was 17 years old when he started a Facebook page named 'Help others', in 2017. Keen to support people in need, he began distributing idlis, biscuits, and poha with his school friends to residents in Ghatkopar.",
                "He also worked for his family's dairy business and used his pocket money to fund his social activities. In 2018, while in Kota, Rajasthan, he started Gully Classes with his friends, teaching students in a garden and on a street corner. He now runs Gully Classes in Jagruti Nagar in Ghatkopar (West), where 90 students study.",
                "Alongside classroom teaching, volunteers conduct extracurricular activities and provide books, stationery, snacks, a tiffin box, a water bottle, and school bags. While Jagruti Nagar's centre runs in a garden, the foundation also opened an Azad Nagar centre in a rented space, later moving to a larger flat at Rs 13,000 per month as student numbers grew. On weekends, the foundation also joins Mithi river clean-up drives at two locations with students and families."
            ]
        }
    ];

    return (
        <Layout>
            <PageHero
                title="Media Coverage"
                subtitle="In the News"
                description="See what the press and media are saying about our impact and initiatives."
            />

            <section className="py-20 bg-background">
                <div className="container mx-auto px-4">
                    <SectionTitle
                        subtitle="Press & Media"
                        title="Gully Classes in the Headlines"
                        description="Our work has been recognized by leading publications."
                    />

                    <div className={mediaItems.length === 1 ? "max-w-md mx-auto" : mediaItems.length === 2 ? "grid md:grid-cols-2 gap-8 max-w-4xl mx-auto" : "grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"}>
                        {mediaItems.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="card-elevated overflow-hidden flex flex-col h-full"
                            >
                                {item.image && (
                                    <button
                                        type="button"
                                        onClick={() => setSelectedItem(item)}
                                        className="w-full h-56 overflow-hidden bg-muted border-b cursor-pointer group"
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </button>
                                )}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="mb-4">
                                        <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
                                            {item.source}
                                        </span>
                                        {item.date && (
                                            <span className="text-muted-foreground text-sm ml-2 border-l border-border pl-2">
                                                {item.date}
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="text-xl font-bold font-display text-foreground mb-2">
                                        {item.title}
                                    </h3>
                                    {item.subtitle && (
                                        <p className="text-sm italic text-muted-foreground mb-3">
                                            {item.subtitle}
                                        </p>
                                    )}
                                    <p className="text-muted-foreground mb-6 flex-grow">
                                        {item.excerpt}
                                    </p>
                                    {item.articleParagraphs ? (
                                        <button
                                            type="button"
                                            onClick={() => setSelectedItem(item)}
                                            className="text-primary font-medium hover:underline inline-flex items-center gap-1 mt-auto text-left"
                                        >
                                            Read Article →
                                        </button>
                                    ) : item.image ? (
                                        <button
                                            type="button"
                                            onClick={() => setSelectedItem(item)}
                                            className="text-primary font-medium hover:underline inline-flex items-center gap-1 mt-auto text-left"
                                        >
                                            View Clipping →
                                        </button>
                                    ) : (
                                        <a
                                            href={item.link || "#"}
                                            className="text-primary font-medium hover:underline inline-flex items-center gap-1 mt-auto"
                                        >
                                            Read Article →
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
                <DialogContent className="max-w-3xl w-[95vw] max-h-[90vh] flex flex-col p-6">
                    <DialogHeader>
                        <DialogTitle className="text-xl font-display pr-6">{selectedItem?.title}</DialogTitle>
                        {(selectedItem?.subtitle || selectedItem?.byline || selectedItem?.date) && (
                            <div className="pt-1 space-y-1 text-left">
                                {selectedItem?.subtitle && (
                                    <p className="text-sm italic text-muted-foreground">{selectedItem.subtitle}</p>
                                )}
                                <p className="text-xs text-muted-foreground">
                                    {selectedItem?.byline ? `${selectedItem.byline} • ` : ""}
                                    {selectedItem?.source}
                                    {selectedItem?.date ? ` • ${selectedItem.date}` : ""}
                                </p>
                            </div>
                        )}
                    </DialogHeader>
                    <div className="flex-1 overflow-auto bg-background rounded-lg space-y-6 pr-1">
                        {selectedItem?.articleParagraphs ? (
                            <>
                                {selectedItem.articleImages && selectedItem.articleImages.length > 0 && (
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        {selectedItem.articleImages.map((img, i) => (
                                            <figure key={i} className="space-y-2">
                                                <img
                                                    src={img.src}
                                                    alt={img.caption}
                                                    className="w-full h-56 object-cover object-top rounded-lg border"
                                                />
                                                <figcaption className="text-xs italic text-muted-foreground text-center">
                                                    {img.caption}
                                                </figcaption>
                                            </figure>
                                        ))}
                                    </div>
                                )}
                                <div className="space-y-4 text-foreground/90 leading-relaxed">
                                    {selectedItem.articleParagraphs.map((para, i) => (
                                        <p key={i}>{para}</p>
                                    ))}
                                </div>
                            </>
                        ) : selectedItem?.image ? (
                            <img
                                src={selectedItem.image}
                                alt={selectedItem.title}
                                className="w-full h-auto object-contain rounded border"
                            />
                        ) : null}
                    </div>
                </DialogContent>
            </Dialog>
        </Layout>
    );
}
