"use client";

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="bg-[#1a1a1a] py-24 lg:py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mb-4" />
          <p className="text-[#c9a84c] text-sm tracking-[0.2em] uppercase mb-3 font-medium">
            Get In Touch
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl lg:text-4xl font-semibold text-white mb-4">
            Contact Us
          </h2>
          <p className="text-[#b0b0b0] max-w-2xl mx-auto">
            Schedule a private consultation with our team to discuss your
            property requirements
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="border border-[#c9a84c]/30 p-12 text-center">
                <p className="font-[family-name:var(--font-playfair)] text-2xl text-white mb-2">
                  Thank You
                </p>
                <p className="text-[#b0b0b0]">
                  We will be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-6"
              >
                <div>
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white px-5 py-4 text-sm focus:border-[#c9a84c] focus:outline-none transition-colors placeholder:text-[#707070]"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white px-5 py-4 text-sm focus:border-[#c9a84c] focus:outline-none transition-colors placeholder:text-[#707070]"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white px-5 py-4 text-sm focus:border-[#c9a84c] focus:outline-none transition-colors placeholder:text-[#707070]"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Tell us about your property requirements..."
                    rows={5}
                    required
                    className="w-full bg-[#0a0a0a] border border-[#2a2a2a] text-white px-5 py-4 text-sm focus:border-[#c9a84c] focus:outline-none transition-colors placeholder:text-[#707070] resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#c9a84c] text-[#0a0a0a] py-4 text-sm font-semibold uppercase tracking-widest hover:bg-[#a08839] transition-colors duration-300"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </div>

          {/* Info + Map */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin size={20} className="text-[#c9a84c] mt-1 shrink-0" />
                <div>
                  <p className="text-white font-medium mb-1">Office</p>
                  <p className="text-[#b0b0b0] text-sm leading-relaxed">
                    One Raffles Place, Tower 2<br />
                    #28-01, Singapore 048616
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone size={20} className="text-[#c9a84c] mt-1 shrink-0" />
                <div>
                  <p className="text-white font-medium mb-1">Phone</p>
                  <p className="text-[#b0b0b0] text-sm">+65 6812 3456</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail size={20} className="text-[#c9a84c] mt-1 shrink-0" />
                <div>
                  <p className="text-white font-medium mb-1">Email</p>
                  <p className="text-[#b0b0b0] text-sm">enquiries@ghlresources.sg</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="border border-[#2a2a2a] overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8!2d103.851!3d1.2847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da190f2f215e01%3A0x7ae9e4a8e26a0c08!2sOne%20Raffles%20Place!5e0!3m2!1sen!2ssg!4v1"
                width="100%"
                height="250"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GHL Resources Office Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
