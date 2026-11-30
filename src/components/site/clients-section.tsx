// Lucian UX/UI Prompt #421 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#421
import Image from "next/image";
import { clients } from "@/lib/site-data";
import "./clients-section.css";

export function ClientsSection() {
  return (
    <section id="clients" className="w-full bg-[#f5f4f3] px-5 pt-16 pb-32 md:px-12">
      <div className="u421 mx-auto max-w-6xl">
        <p className="u421-cp">Businesses I&apos;ve worked with</p>
        <ul className="u421-row" aria-label="Businesses">
          {clients.map((client) => (
            <li key={client.name} className="u421-lg">
              {client.logo && (
                <Image src={client.logo} alt="" width={80} height={80} />
              )}
              <span>{client.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
