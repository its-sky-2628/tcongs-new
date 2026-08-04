import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Globe2,
  MonitorSmartphone,
  Smartphone,
} from "lucide-react";

const products = [
  {
    id: "website",
    label: "Website",
    icon: Globe2,
    type: "DIGITAL EXPERIENCE",
    description:
      "High-performance websites designed around clarity, credibility and conversion.",
    features: [
      "Product strategy",
      "UX structure",
      "Responsive UI",
      "Frontend development",
      "Performance",
      "Launch support",
    ],
  },
  {
    id: "webapp",
    label: "Web App",
    icon: MonitorSmartphone,
    type: "PRODUCT PLATFORM",
    description:
      "Scalable browser-based products built around intuitive workflows and clean product experiences.",
    features: [
      "Product discovery",
      "UX architecture",
      "Design system",
      "React development",
      "Backend integration",
      "QA + launch",
    ],
  },
  {
    id: "mobile",
    label: "Mobile App",
    icon: Smartphone,
    type: "MOBILE PRODUCT",
    description:
      "Mobile-first experiences designed to feel intuitive, perform smoothly and evolve with your users.",
    features: [
      "Product planning",
      "Mobile UX",
      "Interface design",
      "App development",
      "API integration",
      "Launch support",
    ],
  },
];

export default function ProductEstimator() {
  const [selected, setSelected] = useState("webapp");

  const product =
    products.find((item) => item.id === selected) ||
    products[1];

  return (
    <section className="v3-estimator" id="build">
      <div className="v3-wrap">
        <div className="v3-heading">
          <div>
            <p className="v3-kicker">BUILD WITH TCONGS</p>

            <h2>
              WHAT ARE WE
              <br />
              <span>BUILDING?</span>
            </h2>
          </div>

          <p className="v3-heading-copy">
            Select your product type and explore how
            strategy, design and engineering come
            together in one connected workflow.
          </p>
        </div>

        <div className="v3-estimator-grid">
          <div className="v3-tabs">
            {products.map((item, index) => {
              const Icon = item.icon;

              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setSelected(item.id)}
                  className={`v3-tab ${
                    selected === item.id
                      ? "active"
                      : ""
                  }`}
                >
                  <span>0{index + 1}</span>

                  <Icon size={21} />

                  <strong>{item.label}</strong>

                  <ArrowUpRight size={17} />
                </button>
              );
            })}
          </div>

          <div
            key={product.id}
            className="v3-product-result"
          >
            <p className="v3-result-label">
              {product.type}
            </p>

            <h3>{product.label}</h3>

            <p className="v3-result-copy">
              {product.description}
            </p>

            <div className="v3-feature-grid">
              {product.features.map((feature) => (
                <div
                  className="v3-feature"
                  key={feature}
                >
                  <span>
                    <Check size={12} strokeWidth={3} />
                  </span>

                  {feature}
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="v3-project-button"
            >
              DISCUSS THIS PROJECT

              <span>
                <ArrowUpRight size={17} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
