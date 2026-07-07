import "../../styles/ItWorks.css";

function ItWorks() {
  const steps = [
    {
      number: "1",
      title: "Sign Up",
      desc: "Complete the partner registration form",
    },
    {
      number: "2",
      title: "Verification",
      desc: "Submit ID and skill proof for approval",
    },
    {
      number: "3",
      title: "Start Receiving Jobs",
      desc: "Get customer requests in your area",
    },
    {
      number: "4",
      title: "Deliver Service",
      desc: "Provide quality service to customers",
    },
    {
      number: "5",
      title: "Earn & Grow",
      desc: "Receive payment and grow your income",
    },
  ];

  return (
    <section className="itworks-section">
      <div className="itworks-container">
        <h2>How It Works</h2>
        <p className="subtitle">
          Simple steps to start earning with House Callers
        </p>

        <div className="steps-grid">
          {steps.map((step) => (
            <div className="step-card" key={step.number}>
              <div className="step-number">{step.number}</div>

              <h3>{step.title}</h3>

              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default ItWorks;