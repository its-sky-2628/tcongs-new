import {
  useEffect,
  useState,
} from "react";
import {
  ArrowUpRight,
  Check,
} from "lucide-react";

import FormField from "./FormField";

import {
  validateProjectForm,
} from "../utils/validation";

import {
  getProjectInquiry,
  clearProjectInquiry,
} from "../utils/projectInquiry";

const initialForm = {
  name: "",
  email: "",
  service: "",
  message: "",
};

const services = [
  "Web Development",
  "Mobile Applications",
  "UI / UX Design",
  "E-Commerce",
  "SEO & Growth",
  "Digital Marketing",
  "Something Else",
];

export default function ContactForm() {
  const [form, setForm] =
    useState(initialForm);

  const [errors, setErrors] =
    useState({});

  const [submitted, setSubmitted] =
    useState(false);

  useEffect(() => {
    const inquiry =
      getProjectInquiry();

    if (!inquiry) return;

    setForm((current) => ({
      ...current,
      service: inquiry,
    }));
  }, []);

  function updateField(event) {
    const {
      name,
      value,
    } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: "",
      }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors =
      validateProjectForm(form);

    if (
      Object.keys(validationErrors).length
    ) {
      setErrors(validationErrors);
      return;
    }

    /*
      Backend/API integration will be
      connected later.

      For now this confirms the frontend
      form flow is working correctly.
    */

    clearProjectInquiry();

    setSubmitted(true);
  }

  function resetForm() {
    setForm(initialForm);
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div
        className="
          flex
          min-h-[520px]
          flex-col
          items-start
          justify-center
          rounded-[28px]
          border
          border-white/10
          bg-white/[0.035]
          p-8
          md:p-12
        "
      >
        <div
          className="
            flex h-14 w-14
            items-center
            justify-center
            rounded-full
            bg-[#2563EB]
            text-black
          "
        >
          <Check
            size={21}
            strokeWidth={3}
          />
        </div>

        <h3
          className="
            mt-8
            text-4xl
            font-black
            leading-[0.95]
            tracking-[-0.06em]
            text-white
            md:text-5xl
          "
        >
          LOOKS GOOD.
          <br />
          LET'S TALK.
        </h3>

        <p
          className="
            mt-6
            max-w-md
            text-sm
            leading-7
            text-white/40
          "
        >
          Your project details passed the
          frontend validation. We'll connect
          this form to the final submission
          service before deployment.
        </p>

        <button
          type="button"
          onClick={resetForm}
          className="
            mt-8
            text-xs
            font-bold
            uppercase
            tracking-[0.12em]
            text-[#2563EB]
          "
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="
        rounded-[28px]
        border
        border-white/10
        bg-white/[0.035]
        p-6
        md:p-9
      "
    >
      <div
        className="
          grid
          gap-7
          md:grid-cols-2
        "
      >
        <FormField
          label="Your name"
          error={errors.name}
        >
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={updateField}
            placeholder="John Smith"
            autoComplete="name"
            className="
              contact-input
              w-full
            "
          />
        </FormField>

        <FormField
          label="Email address"
          error={errors.email}
        >
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={updateField}
            placeholder="hello@company.com"
            autoComplete="email"
            className="
              contact-input
              w-full
            "
          />
        </FormField>
      </div>

      <div className="mt-7">
        <FormField
          label="What can we help with?"
          error={errors.service}
        >
          <select
            name="service"
            value={form.service}
            onChange={updateField}
            className="
              contact-input
              w-full
              appearance-none
            "
          >
            <option
              value=""
              className="text-black"
            >
              Select a service
            </option>

            {services.map((service) => (
              <option
                key={service}
                value={service}
                className="text-black"
              >
                {service}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="mt-7">
        <FormField
          label="Tell us about the project"
          error={errors.message}
        >
          <textarea
            name="message"
            value={form.message}
            onChange={updateField}
            rows={5}
            placeholder="A little about your idea, goals or what you need help building..."
            className="
              contact-input
              w-full
              resize-none
            "
          />
        </FormField>
      </div>

      <div
        className="
          mt-9
          flex
          flex-col
          gap-5
          border-t
          border-white/10
          pt-7
          sm:flex-row
          sm:items-center
          sm:justify-between
        "
      >
        <p
          className="
            max-w-[300px]
            text-xs
            leading-5
            text-white/25
          "
        >
          Share the basics. The details can
          be figured out together.
        </p>

        <button
          type="submit"
          className="
            group
            inline-flex
            items-center
            justify-center
            gap-5
            rounded-full
            bg-[#2563EB]
            px-6
            py-3
            text-sm
            font-black
            text-black
            transition
            hover:bg-white
          "
        >
          Send inquiry

          <span
            className="
              flex h-9 w-9
              items-center
              justify-center
              rounded-full
              bg-black
              text-[#2563EB]
              transition-transform
              duration-300
              group-hover:rotate-45
            "
          >
            <ArrowUpRight size={16} />
          </span>
        </button>
      </div>
    </form>
  );
}
