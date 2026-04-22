import { useMemo, useState } from "react";
import axios from "axios";

const services = [
  {
    title: "Digital Transformation Strategy",
    description:
      "We help leadership teams translate growth targets into practical transformation roadmaps that reduce friction, improve visibility, and accelerate execution."
  },
  {
    title: "Process Automation & Workflow Design",
    description:
      "From manual approval chains to fragmented customer journeys, we redesign operations so teams work faster, with fewer errors and stronger control."
  },
  {
    title: "Risk, Compliance & Operational Control",
    description:
      "We align business growth with governance standards by strengthening documentation, review routines, escalation logic, and operational accountability."
  }
];

const proofPoints = [
  { value: "30%+", label: "average improvement in operational turnaround" },
  { value: "12 weeks", label: "to launch focused transformation workstreams" },
  { value: "95%", label: "client satisfaction across advisory engagements" }
];

const processSteps = [
  "Discovery and diagnostic review",
  "Strategy alignment and prioritization",
  "Solution design and execution support",
  "Measurement, optimization, and reporting"
];

const testimonials = [
  {
    quote:
      "Northstar gave us structure, speed, and confidence. Their team translated a broad vision into an executable roadmap that our leadership could immediately act on.",
    name: "Adaeze Nnaji",
    role: "Chief Operations Officer, Primewell Holdings"
  },
  {
    quote:
      "The engagement felt high-caliber from day one. They improved our internal process flow, tightened controls, and helped us present a stronger experience to customers.",
    name: "Kehinde Afolabi",
    role: "Head of Business Operations, Verity Capital"
  }
];

const faqs = [
  {
    question: "What kind of companies do you work with?",
    answer:
      "We work with growth-stage businesses, mid-sized enterprises, and leadership teams that need sharper operating systems, stronger customer journeys, and better execution discipline."
  },
  {
    question: "How quickly can a project start?",
    answer:
      "Most engagements can begin within one to three weeks after the initial discovery call, depending on scope, stakeholder availability, and priority level."
  },
  {
    question: "Do you support implementation or only strategy?",
    answer:
      "We do both. We can deliver strategic recommendations, lead implementation workstreams, or support internal teams through an advisory-retainer model."
  }
];

const initialFormState = {
  fullName: "",
  email: "",
  company: "",
  phone: "",
  service: "Digital Transformation Strategy",
  budget: "₦2M - ₦5M",
  timeline: "Within 30 days",
  projectGoal: "",
  message: ""
};

function App() {
  const apiBase = useMemo(() => import.meta.env.VITE_API_BASE_URL || "", []);
  const [formData, setFormData] = useState(initialFormState);
  const [activeFaq, setActiveFaq] = useState(0);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: "", message: "" });
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${apiBase}/api/inquiries`, formData);

      if (response.data?.success) {
        setStatus({
          type: "success",
          message:
            "Thank you. Your inquiry has been received successfully. A member of our advisory team will reach out shortly."
        });
        setFormData(initialFormState);
      } else {
        throw new Error("Unexpected response from server.");
      }
    } catch (error) {
      const fallback =
        "We could not submit your request at the moment. Please review your details and try again.";
      setStatus({
        type: "error",
        message: error.response?.data?.message || fallback
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container nav">
          <div className="brand">
            <span className="brand-mark">N</span>
            <div>
              <p className="brand-name">Northstar Advisory Group</p>
              <p className="brand-subtitle">Operational clarity for ambitious brands</p>
            </div>
          </div>

          <nav className="nav-links">
            <a href="#services">Services</a>
            <a href="#approach">Approach</a>
            <a href="#insights">Insights</a>
            <a href="#contact" className="nav-cta">
              Book a Consultation
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Transformation advisory for modern businesses</p>
              <h1>
                Build a stronger operation, deliver a sharper customer experience,
                and scale with confidence.
              </h1>
              <p className="hero-text">
                Northstar Advisory Group partners with ambitious companies to improve
                business operations, streamline execution, and design growth systems
                that leadership teams can trust.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="button button-primary">
                  Schedule a Discovery Call
                </a>
                <a href="#services" className="button button-secondary">
                  Explore Our Services
                </a>
              </div>

              <div className="hero-proof">
                {proofPoints.map((item) => (
                  <div key={item.label} className="proof-card">
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-panel">
              <div className="panel-card">
                <p className="panel-label">Trusted strategic partner</p>
                <h2>From strategy sessions to execution support</h2>
                <p>
                  We combine commercial thinking, operational design, and delivery
                  discipline to help organizations move from complexity to control.
                </p>

                <div className="panel-metrics">
                  <div>
                    <span>Engagement focus</span>
                    <strong>Growth • Control • Experience</strong>
                  </div>
                  <div>
                    <span>Delivery model</span>
                    <strong>Advisory • Project • Retainer</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">What we do</p>
              <h2>Strategic services built for execution</h2>
              <p>
                We work where growth, process, and accountability intersect—helping
                businesses move faster without sacrificing quality or control.
              </p>
            </div>

            <div className="card-grid">
              {services.map((service) => (
                <article key={service.title} className="content-card">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="section section-alt">
          <div className="container two-column">
            <div>
              <p className="eyebrow">How we work</p>
              <h2>A clear engagement model designed to reduce noise and create momentum</h2>
              <p className="section-text">
                Every engagement is structured around measurable outcomes, focused
                collaboration, and practical implementation—not presentation-heavy
                recommendations that sit on a shelf.
              </p>
            </div>

            <div className="process-list">
              {processSteps.map((step, index) => (
                <div key={step} className="process-item">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="insights" className="section">
          <div className="container insights-grid">
            <div className="insight-feature">
              <p className="eyebrow">Why clients choose us</p>
              <h2>We translate complexity into confident action</h2>
              <p>
                Clients come to us when the business is growing, expectations are
                rising, and internal systems need to mature quickly. Our role is to
                bring structure, momentum, and visibility to the work that matters.
              </p>
            </div>

            <div className="insight-list">
              <div className="insight-card">
                <h3>Executive-ready thinking</h3>
                <p>
                  We communicate clearly with founders, senior leaders, and delivery
                  teams so alignment is maintained throughout the engagement.
                </p>
              </div>
              <div className="insight-card">
                <h3>Practical recommendations</h3>
                <p>
                  Every output is tied to action—whether that means workflow design,
                  governance improvement, customer journey refinement, or execution support.
                </p>
              </div>
              <div className="insight-card">
                <h3>Professional client experience</h3>
                <p>
                  From discovery to closeout, we maintain a delivery standard that
                  reflects the level of confidence our clients want to project to their stakeholders.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Client perspective</p>
              <h2>What our clients say</h2>
            </div>

            <div className="testimonial-grid">
              {testimonials.map((testimonial) => (
                <article key={testimonial.name} className="testimonial-card">
                  <p className="testimonial-quote">“{testimonial.quote}”</p>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <p>{testimonial.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container faq-layout">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2>Answers to common questions</h2>
              <p className="section-text">
                We structure every engagement around clarity, pace, and measurable value.
              </p>
            </div>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div key={faq.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setActiveFaq(index === activeFaq ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    <span>{activeFaq === index ? "−" : "+"}</span>
                  </button>
                  {activeFaq === index && <p className="faq-answer">{faq.answer}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow">Start the conversation</p>
              <h2>Let’s discuss the next stage of your growth</h2>
              <p>
                If your business needs sharper operations, stronger execution, or a
                more structured transformation roadmap, we’d be glad to help.
              </p>

              <div className="contact-note">
                <strong>Typical uses of this form</strong>
                <ul>
                  <li>Request a discovery call</li>
                  <li>Discuss a transformation or operations project</li>
                  <li>Explore advisory support for a leadership team</li>
                </ul>
              </div>
            </div>

            <form className="contact-form" onSubmit={onSubmit}>
              <div className="field-grid">
                <label>
                  Full Name
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={onChange}
                    placeholder="Your full name"
                    required
                  />
                </label>

                <label>
                  Work Email
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={onChange}
                    placeholder="name@company.com"
                    required
                  />
                </label>

                <label>
                  Company
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={onChange}
                    placeholder="Company or organization"
                    required
                  />
                </label>

                <label>
                  Phone
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={onChange}
                    placeholder="+234..."
                  />
                </label>

                <label>
                  Service Area
                  <select name="service" value={formData.service} onChange={onChange}>
                    <option>Digital Transformation Strategy</option>
                    <option>Process Automation & Workflow Design</option>
                    <option>Risk, Compliance & Operational Control</option>
                  </select>
                </label>

                <label>
                  Estimated Budget
                  <select name="budget" value={formData.budget} onChange={onChange}>
                    <option>Below ₦2M</option>
                    <option>₦2M - ₦5M</option>
                    <option>₦5M - ₦10M</option>
                    <option>₦10M+</option>
                  </select>
                </label>

                <label>
                  Target Timeline
                  <select name="timeline" value={formData.timeline} onChange={onChange}>
                    <option>Within 30 days</option>
                    <option>Within 60 days</option>
                    <option>Within 90 days</option>
                    <option>Exploring options</option>
                  </select>
                </label>

                <label>
                  Primary Goal
                  <input
                    type="text"
                    name="projectGoal"
                    value={formData.projectGoal}
                    onChange={onChange}
                    placeholder="What outcome are you trying to achieve?"
                    required
                  />
                </label>
              </div>

              <label>
                Project Context
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={onChange}
                  rows="5"
                  placeholder="Share a brief overview of your challenge, priorities, or the support you need."
                  required
                />
              </label>

              {status.message && (
                <div className={`status-message ${status.type}`}>{status.message}</div>
              )}

              <button type="submit" className="button button-primary form-button" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Inquiry"}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-layout">
          <div>
            <p className="brand-name">Northstar Advisory Group</p>
            <p className="footer-copy">
              Strategy, operations, and transformation support for organizations
              ready to scale with confidence.
            </p>
          </div>
          <p className="footer-meta">© 2026 Northstar Advisory Group. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
