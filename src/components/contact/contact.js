import Section from "@/components/ui/Section";
import ContactForm from "@/components/ui/ContactForm";
import Accordion from "@/components/ui/Accordion";

export const metadata = {
  title: "Contact Us | Project Kabir",
  description: "Get in touch with Project Kabir",
};

const faqItems = [
  {
    title: "What is Project Kabir?",
    content:
      "Project Kabir is an initiative to document and showcase the heritage of Agra.",
    isOpen: true,
  },
  {
    title: "Is the mobile app free?",
    content:
      "Yes, the Project Kabir mobile app is free to download and use.",
  },
  {
    title: "Do I need an account to use the map?",
    content:
      "You can browse maps without an account. But saving routes requires login.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#c2634b] to-[#ad5541] text-white py-24 text-center">
        <h1 className="text-4xl font-bold">Get in Touch</h1>
        <p className="mt-3 text-lg opacity-90">
          Have questions? We'd love to hear from you!
        </p>
      </div>

      {/* Contact Info + Form */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[1100px] mx-auto">

          {/* LEFT SIDE */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
            <p className="text-gray-600 mb-6">
              Reach out through any channel or fill the contact form.
            </p>

            <div className="space-y-6">

              <div className="flex gap-4">
                <div className="bg-[#c2634b]/10 p-3 rounded-xl text-[#c2634b]">
                  📞
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Phone</h4>
                  <p>+91 91763 96060</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-[#c2634b]/10 p-3 rounded-xl text-[#c2634b]">
                  ✉️
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Email</h4>
                  <p>
                    <a href="mailto:sagar@kabir-ai.com" className="text-[#c2634b]">
                      sagar@kabir-ai.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-[#c2634b]/10 p-3 rounded-xl text-[#c2634b]">
                  📍
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Address</h4>
                  <p>
                    ECHOSTORY EXPERIENCES PRIVATE LIMITED, Gurgaon - 122002, Haryana
                  </p>
                </div>
              </div>

            </div>

            <h3 className="text-xl font-semibold mt-10">Connect With Us</h3>
            <div className="flex gap-4 mt-3 text-[#c2634b]">
              <a href="#">📘</a>
              <a href="#">🐦</a>
              <a href="#">📸</a>
              <a href="#">▶️</a>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="bg-white shadow-xl rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-2">Send Us a Message</h2>
            <p className="text-gray-600 mb-6">
              We will respond as soon as possible.
            </p>

            <ContactForm withName withPhone withSubject submitButtonText="Send Message" />
          </div>

        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="max-w-[800px] mx-auto">
          <Accordion items={faqItems} allowMultiple={false} />
        </div>
      </Section>

    </>
  );
}
