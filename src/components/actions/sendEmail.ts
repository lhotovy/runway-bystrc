import emailjs from "@emailjs/browser";

export async function sendRegistrationEmail(e: any, formData: any) { 
    e.preventDefault();

    return emailjs.send('service_4f8z9dq', 'template_ioei8ib', formData, "KwTzFCyd2YuMwJvT-");
};

export function sendKontaktEmail(formData: { name: string; email: string; message: string }, captchaToken?: string) {
    return emailjs.send('service_4f8z9dq', 'template_l0x7752', {
        ...formData,
        ...(captchaToken ? { 'g-recaptcha-response': captchaToken } : {}),
    }, "KwTzFCyd2YuMwJvT-");
}
