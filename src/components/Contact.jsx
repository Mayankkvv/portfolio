import useMotionPreference from '../hooks/useMotionPreference'
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiChevronRight, FiLoader } from "react-icons/fi";
import emailjs from "@emailjs/browser";
import RippleButton from "./RippleButton";
import RevealText from "./RevealText";
import "./Contact.css";

const contactEmail = "mayankkumar2325@gmail.com";

function trackPointer(event) {
  const field = event.currentTarget;
  const bounds = field.getBoundingClientRect();
  field.style.setProperty("--mouse-x", (event.clientX - bounds.left) + "px");
  field.style.setProperty("--mouse-y", (event.clientY - bounds.top) + "px");
}

function Field({ name, label, error, ...props }) {
  const Control = name === "message" ? "textarea" : "input";
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <div className="contact-glow" onPointerMove={trackPointer}>
        <Control
          id={name}
          name={name}
          required
          aria-invalid={!!error}
          aria-describedby={error ? name + "-error" : undefined}
          {...props}
        />
      </div>
      {error && <p className="form-error" role="alert" id={name + "-error"}>{error}</p>}
    </div>
  );
}

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: undefined }));
    if (status !== "sending") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending" || !validate()) return;

    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const sending = status === "sending";
  const fieldProps = name => ({
    name, value: formData[name], error: errors[name], onChange: handleChange, readOnly: sending,
  });

  return (
    <div className="contact-card">
      <h3>Contact Form</h3>
      <p className="contact-intro">
        Please contact me directly at{" "}
        <a href={"mailto:" + contactEmail}>{contactEmail.replace("@", "(at)")}</a>{" "}
        or drop your info here.
      </p>
      <form className="contact-form" onSubmit={handleSubmit} noValidate aria-busy={sending}>
        <div className="contact-row">
          <Field {...fieldProps("name")} label="Full name" placeholder="Your Name" autoComplete="name" type="text" />
          <Field {...fieldProps("email")} label="Email Address" placeholder="you@example.com" autoComplete="email" type="email" />
        </div>
        <div>
          <Field {...fieldProps("message")} label="Your Message" placeholder="Tell me about your project" data-lenis-prevent="" />
          <p className="contact-hint">Include your preferred contact details so I can get back to you.</p>
        </div>
        <RippleButton type="submit" className="contact-submit" disabled={sending}>
          {sending ? <><FiLoader aria-hidden /> Please wait</> : <>Send Message <FiChevronRight aria-hidden /></>}
        </RippleButton>
        {status === "success" && (
          <motion.p className="form-success" role="status" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            Message sent successfully. I'll get back to you soon.
          </motion.p>
        )}
        {status === "error" && (
          <p className="form-error" role="alert">Something went wrong. Please try again.</p>
        )}
      </form>
    </div>
  );
}

export default function Contact() {
  const section = useRef(null);
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);

  return (
    <section id="contact" ref={section} className="contact">
      <motion.div style={reduced ? {} : { opacity, scale }}>
        <RevealText text={<>LET'S WORK<br />TOGETHER</>} />
        <div className="contact-layout">
          <ContactForm />
        </div>
      </motion.div>
    </section>
  );
}
