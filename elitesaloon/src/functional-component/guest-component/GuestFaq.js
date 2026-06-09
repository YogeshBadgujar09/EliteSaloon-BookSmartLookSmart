import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";


const faqsData = [
  {
    id: 1,
    question: "How do I book an appointment?",
    answer:
      "You can book an appointment through our website, first login and click the 'Book Now' button then select salon, select your preferred service and time slot, or call us directly at +91 82004-88821. We also accept walk-ins based on availability.",
    category: "general",
  },
  {
    id: 2,
    question: "What is your cancellation policy?",
    answer:
      "We request that you cancel or reschedule at least 24 hours in advance. Late cancellations is effect our earnings.",
    category: "general",
  },
  // {
  //   id: 3,
  //   question: "Do you offer walk-in services?",
  //   answer:
  //     "Yes, we accept walk-ins based on availability. However, we recommend booking an appointment in advance to ensure your preferred time slot and service.",
  //   category: "general",
  // },
  {
    id: 3,
    question: "What are your operating hours?",
    answer:
      "We are open Monday through Saturday from 9:00 AM to 8:00 PM, and Sunday from 10:00 AM to 6:00 PM.",
    category: "general",
  },
  {
    id: 4,
    question: "Do you provide services for both men and women?",
    answer:
      "Absolutely! Elite Salon is a unisex salon catering to all genders. We have specialized services and professionals for both male and female clients.",
    category: "general",
  },
  // {
  //   id: 6,
  //   question: "How long does a typical bridal makeup session take?",
  //   answer:
  //     "Bridal makeup typically takes 90-180 minutes depending on the style complexity. We recommend a trial session before your wedding day.",
  //   category: "female",
  // },
  {
    id: 5,
    question: "What hair treatments do you offer for damaged hair?",
    answer:
      "We offer various treatments including keratin, botox, and hair spa treatments. Our experts will recommend the best option based on your hair condition.",
    category: "female",
  },
  // {
  //   id: 8,
  //   question: "Do you have men's grooming packages?",
  //   answer:
  //     "Yes! We offer various grooming packages for men including haircuts, beard styling, facials, and complete grooming packages at discounted rates.",
  //   category: "male",
  // },
  {
    id: 6,
    question: "What beard styles do you specialize in?",
    answer:
      "Our expert barbers specialize in various styles including stubble, full beard, fade beard, designer beard, and traditional shaves.",
    category: "male",
  },
  {
    id: 7,
    question: "Are your products suitable for sensitive skin?",
    answer:
      "We use premium products that are generally suitable for all skin types. Please inform our staff about any allergies or skin sensitivities before your treatment.",
    category: "general",
  },
  // {
  //   id: 11,
  //   question: "Do you offer gift vouchers?",
  //   answer:
  //     "Yes, we offer gift vouchers in various denominations that can be used for any service or product at our salon.",
  //   category: "general",
  // },
  {
    id: 12,
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, credit/debit cards, UPI, and digital wallets. We also offer online payment options for advance bookings.",
    category: "general",
  },
];

const GuestFaq = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section className="faq-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
         
        </div>

        <div className="faq-grid">
          {faqsData.map((faq) => (
            <div
              key={faq.id}
              className={`faq-item ${openFaq === faq.id ? "active" : ""}`}
            >
              <button
                className="faq-question"
                onClick={() => toggleFaq(faq.id)}
                aria-expanded={openFaq === faq.id}
              >
                <span>{faq.question}</span>
                {openFaq === faq.id ? <FaMinus /> : <FaPlus />}
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GuestFaq;