import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import "../../styles/FAQ.css";

const faqData = [
  {
    question: "What home services does Housecaller provide?",
    answer:
      "Housecaller provides a wide range of professional home services including house cleaning, deep cleaning, AC repair, plumbing, electrical work, and many other household services. All services are designed to make home maintenance easy, reliable, and hassle-free.",
  },
  {
    question: "Are the service professionals verified and trained?",
    answer:
      "Yes. Every professional is background verified, trained, and experienced to provide high-quality service.",
  },
  {
    question: "Does Housecaller provide services in my city?",
    answer:
      "Currently we provide services in selected cities and are continuously expanding to more locations.",
  },
  {
    question: "How can I book a home service?",
    answer:
      "Simply choose a service, select your preferred date and time, and confirm your booking online.",
  },
  {
    question: "What if I face an issue with the service?",
    answer:
      "Our customer support team is available to help resolve any issue quickly and ensure customer satisfaction.",
  },
];

function FAQ() {
  const [active, setActive] = useState(0);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq-section">

      <div className="container">

        <h2 className="faq-title">FAQ's</h2>

        <div className="faq-container">

          {faqData.map((item, index) => (

            <div className="faq-item" key={index}>

              <button
                className={active === index ? "faq-question active" : "faq-question"}
                onClick={() => toggle(index)}
              >

                {item.question}

                {active === index ? (
                  <FaChevronUp />
                ) : (
                  <FaChevronDown />
                )}

              </button>

              {active === index && (

                <div className="faq-answer">

                  <p>{item.answer}</p>

                </div>

              )}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FAQ;