"use client";

import { sendKontaktEmail } from "@/components/actions/sendEmail";
import { Button } from "@/components/ui/button";
import { Building2, Mail, Phone, CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useRef, useState, type FormEvent } from "react";
import { kontaktData } from "@/data/staticPages/kontakt";
import placeholderImage from "@/public/placeholder.webp";
import { Hero } from "@/components/hero";
import { LangOptions } from "@/types";

const captchaSiteKey = process.env.NEXT_PUBLIC_CONTACT_RECAPTCHA_SITE_KEY;

type Recaptcha = {
  ready: (callback: () => void) => void;
  render: (container: HTMLElement, options: {
    sitekey: string;
    size: "compact";
    "error-callback": () => void;
  }) => number;
  getResponse: (widgetId: number) => string;
  reset: (widgetId: number) => void;
};

function getRecaptcha() {
  return (window as Window & { grecaptcha?: Recaptcha }).grecaptcha;
}

export default function KontaktClient({ lang }: { lang: LangOptions }) {
  const data = kontaktData.translations[lang];
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "blankError" | "captchaRequired" | "deliveryError"
  >("idle");
  const [captchaUnavailable, setCaptchaUnavailable] = useState(false);
  const captchaContainer = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);

  const renderCaptcha = () => {
    const captcha = getRecaptcha();
    const container = captchaContainer.current;
    if (!container || !captchaSiteKey) return;
    if (!captcha) {
      setCaptchaUnavailable(true);
      return;
    }

    captcha.ready(() => {
      if (!container.isConnected || widgetId.current !== null) return;
      try {
        widgetId.current = captcha.render(container, {
          sitekey: captchaSiteKey,
          size: "compact",
          "error-callback": () => setCaptchaUnavailable(true),
        });
      } catch {
        setCaptchaUnavailable(true);
      }
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending" || captchaUnavailable) return;

    const form = e.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setStatus("blankError");
      return;
    }

    const captcha = getRecaptcha();
    const id = widgetId.current;
    const token = id !== null ? captcha?.getResponse(id) : undefined;
    if (captchaSiteKey && !token) {
      setStatus("captchaRequired");
      return;
    }

    setStatus("sending");
    try {
      await sendKontaktEmail({ name, email, message }, token);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("deliveryError");
    } finally {
      if (id !== null) captcha?.reset(id);
    }
  };

  const errorMessage = captchaUnavailable ? data.form.captchaUnavailable
    : status === "blankError" ? data.form.blankError
    : status === "captchaRequired" ? data.form.captchaRequired
    : status === "deliveryError" ? data.form.deliveryError
    : undefined;

  return (
    <div className="flex flex-col items-center">
      <Hero name={data.title} image="bystrc.webp" />
      <div className="max-w-[1280px] w-full px-4 md:px-0">
        <h1 className="text-[32px] font-bold self-start mt-18 mb-12">{data.subtitle}</h1>
        <div className="flex flex-col items-center md:flex-row md:items-start mb-12 gap-y-8">     
          <div className="w-full flex flex-col md:flex-row gap-y-36 items-center md:items-start">
            {data.locations.map((location, index) => (
              <div key={index} className="flex flex-col gap-y-4 items-center w-full md:w-5/6">
                <Image 
                  src={location.image || placeholderImage} 
                  alt={location.name} 
                  width={400} 
                  height={400} 
                  className="rounded-4xl self-start h-92 w-92 object-cover" 
                />
                <div className="flex items-center md:items-start flex-col gap-y-4">
                  <p className="text-xl font-bold">{location.name}</p>
                  <p className="text-base w-full md:w-4/5">{location.description}</p>
                  <div className="flex items-center">
                    <Image src="/icons/place.png" alt="place icon" width={30} height={30} className="h-10 w-10 mr-4" />
                    <div className="flex flex-col">
                      <p className="w-full md:w-3/4">
                        {location.address}{" "}
                        <Link href={location.mapLink || "/"} target="blank">
                          <span className="text-blue-5 font-bold">{location.address ?? "/"}</span>
                        </Link>
                      </p>
                    </div>
                  </div>
                </div>
              </div>        
            ))}
          </div>
        </div>
      </div>
       <div className="flex flex-col md:flex-row bg-blue-2 mt-12 w-full md:p-12">
        <div className="max-w-[1000px] w-screen md:w-full flex flex-col md:flex-row mx-auto items-center">
          {/* Contacts Section */}
          <div className="bg-middle-blue md:w-1/3 w-full h-full flex flex-col items-center md:items-start gap-y-12 p-12 md:rounded-l-3xl text-blue-1">
            <div className="flex flex-col items-center md:items-start">
              <div className="flex mb-4 gap-x-2 items-center">
                <Building2 className="h-8 text-yellow font-bold" />
                <p className="text-lg font-bold">{data.contactDetails.officialAddress.title}</p>
              </div>
              <div className="flex flex-col gap-y-2">
                {data.contactDetails.officialAddress.lines.map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <div className="flex mb-4 gap-x-2 items-center">
                <Phone className="h-8 text-yellow font-bold" />
                <p className="text-lg font-bold">{data.contactDetails.phone.title}</p>
              </div>
              <div className="flex flex-col gap-y-2">
                <p>{data.contactDetails.phone.name}</p>
                <p className="text-yellow font-semibold">{data.contactDetails.phone.number}</p>
              </div>
            </div>
            <div className="flex flex-col items-center md:items-start">
              <div className="flex mb-4 gap-x-2 items-center">
                <Mail className="h-8 text-yellow font-bold" />
                <p className="text-lg font-bold">{data.contactDetails.email.title}</p>
              </div>
              <Link href={`mailto:${data.contactDetails.email.address ?? "/"}`} target="blank">
                <p className="text-yellow font-semibold">{data.contactDetails.email.address}</p>
              </Link>
            </div>
          </div>
          {/* Form Section */}
          <div className="md:w-2/3 w-full flex flex-col bg-white p-12 md:rounded-r-3xl">
            <h2 className="text-[32px] font-bold text-center">{data.form.title}</h2>
            {status === "sent" && (
              <div className="flex items-center text-green-700 mt-4" role="status">
                <CheckCircle className="h-6 w-6 mr-2" />
                <p>{data.form.successMessage}</p>
              </div>
            )}
            {/* form */}
            <form className="mt-12" onSubmit={handleSubmit}>
              <fieldset className="flex min-w-0 flex-col gap-y-10" disabled={status === "sending"}>
                <div className="flex flex-col gap-y-1">
                  <label htmlFor="name" className="text-base font-bold">
                    {data.form.fields.name}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="border border-gray-3 rounded-lg h-10 px-2"
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="flex flex-col gap-y-1">
                  <label htmlFor="email" className="text-base font-bold">
                    {data.form.fields.email}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="border border-gray-3 rounded-lg h-10 px-2"
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="flex flex-col gap-y-1">
                  <label htmlFor="message" className="text-base font-bold">
                    {data.form.fields.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className="border border-gray-3 rounded-lg h-24 p-2"
                    required
                  />
                </div>
                {captchaSiteKey && (
                  <>
                    <div ref={captchaContainer} />
                    <Script
                      src="https://www.google.com/recaptcha/api.js?render=explicit"
                      onReady={renderCaptcha}
                      onError={() => setCaptchaUnavailable(true)}
                    />
                  </>
                )}
                {errorMessage && <p role="alert" className="text-red-700">{errorMessage}</p>}
                <Button
                  variant="yellow"
                  text={status === "sending" ? data.form.sending : data.form.submitButton}
                  className="px-6 py-4 self-center"
                  type="submit"
                  disabled={captchaUnavailable}
                />
              </fieldset>
            </form>
            </div>
          </div>
        </div>
    </div>
  );
}
