import { Section } from "@/components/shared/section";
import { services } from "@/data/services";

export function Services() {
  return (
    <Section id="services" spacing="lg">
      <h2>Services (debug)</h2>
      <ul>
        {services.map((service) => (
          <li key={service.title}>{service.title} — icon: {String(!!service.icon)}</li>
        ))}
      </ul>
    </Section>
  );
}