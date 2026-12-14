import { useState } from "react";
import type { FormEvent } from "react";
import { buildWhatsAppLink, company, defaultWhatsAppMessage, enquiryTopics, hero } from "../data/content";
import { MailIcon, PinIcon } from "./Icons";
import Reveal from "./Reveal";

type FormStatus = "idle" | "sending" | "sent" | "error";

const inputClasses =
  "w-full rounded-xl border border-[#AEB6BF] bg-white px-3.5 py-3 text-base transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30";

export default function Contact() {
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [topic, setTopic] = useState(enquiryTopics[0]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");

  // Sends the enquiry to Formspree, which emails it to the business.
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch(company.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: fullName, phone: phoneNumber, topic, message }),
      });
      if (!response.ok) throw new Error("Form submission failed");
      setStatus("sent");
      setFullName("");
      setPhoneNumber("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  const contactDetails = [
    { icon: <MailIcon className="h-[22px] w-[22px]" />, text: company.email },
    { icon: <PinIcon className="h-[22px] w-[22px]" />, text: company.address },
  ];

  return (
    <section id="contact" className="mx-auto max-w-[1240px] px-4 py-24 md:px-8 md:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[28px] bg-night">
          <img src={hero.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-night/85" />

          <div className="relative grid gap-12 p-6 text-white md:p-16 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-light">Get started</p>
              <h2 className="font-heading text-3xl font-bold leading-tight md:text-[40px]">
                Ready for reliable power and security?
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[#DCE5EF]">
                Send us your enquiry and we will get back to you. For the fastest reply, message us on WhatsApp.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={company.phoneLink}
                  className="rounded-full bg-brand px-7 py-3.5 text-center font-semibold text-white transition hover:bg-white hover:text-ink"
                >
                  Call {company.phone}
                </a>
                <a
                  href={buildWhatsAppLink(defaultWhatsAppMessage)}
                  className="rounded-full border-2 border-white/70 px-7 py-3 text-center font-semibold text-white transition hover:bg-white hover:text-ink"
                >
                  Chat on WhatsApp
                </a>
              </div>

              <ul className="mt-9 flex flex-col gap-3.5 text-[#E6ECF3]">
                {contactDetails.map((detail) => (
                  <li key={detail.text} className="flex items-center gap-3.5">
                    <span className="flex-none text-brand-light">{detail.icon}</span>
                    {detail.text}
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 rounded-2xl bg-white p-6 text-[#14202E] md:p-8">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="full-name" className="text-sm font-semibold">Full name</label>
                <input id="full-name" type="text" required value={fullName} onChange={(event) => setFullName(event.target.value)} className={inputClasses} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone-number" className="text-sm font-semibold">Phone or WhatsApp number</label>
                <input id="phone-number" type="tel" required value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} className={inputClasses} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="topic" className="text-sm font-semibold">What do you need?</label>
                <select id="topic" value={topic} onChange={(event) => setTopic(event.target.value)} className={inputClasses}>
                  {enquiryTopics.map((enquiryTopic) => (
                    <option key={enquiryTopic}>{enquiryTopic}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-semibold">Message</label>
                <textarea id="message" rows={3} value={message} onChange={(event) => setMessage(event.target.value)} className={`${inputClasses} resize-y`} />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="min-h-[44px] rounded-full bg-ink px-6 py-4 font-semibold text-white transition hover:bg-brand disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send enquiry"}
              </button>
              <p
                role="status"
                className={`text-center text-sm transition-opacity duration-300 ${
                  status === "sent" || status === "error" ? "opacity-100" : "opacity-0"
                } ${status === "error" ? "text-red-600" : "text-muted"}`}
              >
                {status === "error"
                  ? "Sorry, that did not send. Please message us on WhatsApp instead."
                  : "Thank you. We have received your enquiry and will get back to you soon."}
              </p>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
