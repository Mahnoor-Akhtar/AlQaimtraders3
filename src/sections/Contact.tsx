import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button } from '../components/Button';
import { buildWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../config/contact';
import { PRODUCT_CATALOGUE } from '../data/products';

interface ContactProps {
  preselectedProduct?: string;
}

export const Contact: React.FC<ContactProps> = ({ preselectedProduct = '' }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [productInterest, setProductInterest] = useState(
    preselectedProduct || 'Fiber Doors'
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProduct) {
      setProductInterest(preselectedProduct);
      setSubmitted(false);
    }
  }, [preselectedProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#F7F9FC]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-10 h-[1.5px] bg-[#D99A16]" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#D99A16]">
                Get In Touch
              </span>
            </div>

            <h2 className="font-serif font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#0B2A63] leading-tight">
              Discuss Your Door &amp; Project Requirements
            </h2>

            <p className="mt-4 text-[15.5px] text-[#0B2A63]/80 leading-relaxed">
              Whether you need architectural doors, frames, kitchen cabinets, sheets,
              or outdoor sheds, our specialists are ready to assist you.
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  icon: Phone,
                  label: 'WhatsApp & Direct Consultation',
                  value: WHATSAPP_DISPLAY_NUMBER,
                  href: buildWhatsAppUrl(
                    'Hello Al Qaim Traders, I would like to discuss my project requirements.'
                  ),
                },
                {
                  icon: Mail,
                  label: 'Project Quotations',
                  value: 'info@alqaimtraders.com',
                },
                {
                  icon: MapPin,
                  label: 'Operations',
                  value: 'Al Qaim Traders — Al Qaim Doors Factory',
                },
                {
                  icon: Clock,
                  label: 'Support Hours',
                  value: 'Monday – Saturday, 9:00 AM – 7:00 PM',
                },
              ].map((info) => {
                const Icon = info.icon;
                const cardClass =
                  'flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#0B2A63]/[0.08] shadow-[0_6px_22px_rgba(6,29,73,0.04)] transition-all';

                return info.href ? (
                  <a
                    key={info.label}
                    href={info.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${cardClass} hover:border-[#D99A16]/45 hover:shadow-[0_10px_28px_rgba(217,154,22,0.12)]`}
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#0B2A63]/[0.06] text-[#0B2A63] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D99A16]">
                        {info.label}
                      </div>
                      <div className="text-sm font-semibold text-[#0B2A63] mt-0.5">
                        {info.value}
                      </div>
                    </div>
                  </a>
                ) : (
                  <div key={info.label} className={cardClass}>
                    <div className="w-11 h-11 rounded-xl bg-[#0B2A63]/[0.06] text-[#0B2A63] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#D99A16]">
                        {info.label}
                      </div>
                      <div className="text-sm font-semibold text-[#0B2A63] mt-0.5">
                        {info.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Consultation Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-[28px] p-6 sm:p-9 shadow-[0_20px_54px_rgba(6,29,73,0.08)] border border-[#0B2A63]/10">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#D99A16]/15 text-[#D99A16] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="mt-5 font-serif font-bold text-2xl text-[#0B2A63]">
                    Inquiry Received
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#0B2A63]/75 max-w-[420px] mx-auto">
                    Thank you, <span className="font-semibold text-[#0B2A63]">{name}</span>. Our
                    Al Qaim Traders consultation team will reach out regarding{' '}
                    <span className="font-semibold text-[#D99A16]">{productInterest}</span>.
                  </p>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="mt-7"
                  >
                    Submit Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-[0.1em] text-[#0B2A63] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#0B2A63]/15 bg-[#F7F9FC] px-4 py-3 text-sm text-[#0B2A63] placeholder:text-[#0B2A63]/40 focus:border-[#D99A16] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D99A16]/25 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-[0.1em] text-[#0B2A63] mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your phone number"
                        className="w-full rounded-xl border border-[#0B2A63]/15 bg-[#F7F9FC] px-4 py-3 text-sm text-[#0B2A63] placeholder:text-[#0B2A63]/40 focus:border-[#D99A16] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D99A16]/25 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-[0.1em] text-[#0B2A63] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-[#0B2A63]/15 bg-[#F7F9FC] px-4 py-3 text-sm text-[#0B2A63] placeholder:text-[#0B2A63]/40 focus:border-[#D99A16] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D99A16]/25 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-product"
                        className="block text-xs font-bold uppercase tracking-[0.1em] text-[#0B2A63] mb-2"
                      >
                        Product Category
                      </label>
                      <select
                        id="contact-product"
                        value={productInterest}
                        onChange={(e) => setProductInterest(e.target.value)}
                        className="w-full rounded-xl border border-[#0B2A63]/15 bg-[#F7F9FC] px-4 py-3 text-sm text-[#0B2A63] focus:border-[#D99A16] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D99A16]/25 transition-all"
                      >
                        {PRODUCT_CATALOGUE.map((cat) => (
                          <option key={cat.slug} value={cat.name}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-[#0B2A63] mb-2"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your project requirements, quantity, or preferred category..."
                      className="w-full rounded-xl border border-[#0B2A63]/15 bg-[#F7F9FC] px-4 py-3 text-sm text-[#0B2A63] placeholder:text-[#0B2A63]/40 focus:border-[#D99A16] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D99A16]/25 transition-all resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <Button type="submit" variant="primary" className="w-full sm:w-auto">
                      <Send className="w-4 h-4" />
                      <span>Send Project Inquiry</span>
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
