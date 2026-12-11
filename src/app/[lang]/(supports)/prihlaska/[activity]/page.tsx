import { registrations } from "@/data/registrations";
import { RegistrationPageClient } from "./client";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { LangOptions } from "@/types";

// Generate metadata for the page
export async function generateMetadata(
    {
        params
    }: {
        params: Promise<{lang: string, activity: string}>
    }
): Promise<Metadata> {
    const { lang, activity } = await params;
    const registration = registrations.find((reg) => activity === reg.slug);
    if (!registration) {
        notFound();
    }
    const registrationData = registration.translations[lang as keyof typeof registration.translations];
    if (!registrationData) {
        notFound();
    }

    return {
        title: `${registrationData.name} | Runway Bystrc`,
        description: registrationData.description[0]
    };
};

export async function generateStaticParams() {
    return [{ lang: "cs" }, { lang: "en" }];
};
export default async function Registration(
    {
    params
}: {
    params: Promise<{lang: LangOptions, activity: string}>
}) {
    const { lang, activity } = await params;
    const registration = registrations.find((reg) => activity === reg.slug);
    if (!registration) {
        notFound();
    }
    const registrationData = registration.translations[lang as keyof typeof registration.translations];
    if (!registrationData) {
        notFound();
    }
        
    return (
        <RegistrationPageClient data={registrationData} lang={lang} />
    )
}
