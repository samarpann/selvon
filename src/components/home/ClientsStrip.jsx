import React from "react";
import { clients } from "../../data/clients";

const ClientsStrip = () => {
  // Duplicate the clients list to ensure a seamless infinite scroll loop
  const marqueeClients = [...clients, ...clients, ...clients, ...clients];

  return (
    <section className="py-12 bg-white overflow-hidden border-y border-gray-100">
      <div className="container mx-auto px-4 mb-8 text-center">
        <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-2">
          Our Trusted Partners
        </h2>
        <h3 className="text-2xl md:text-3xl font-bold text-dark">
          Clients We Serve
        </h3>
      </div>

      <div className="relative w-full flex overflow-x-hidden group">
        <div className="flex w-max animate-marquee space-x-12 px-6 group-hover:[animation-play-state:paused]">
          {marqueeClients.map((client, index) => (
            <div
              key={`${client.id}-${index}`}
              className="w-40 h-20 flex-shrink-0 flex items-center justify-center grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              {/* Fallback to text if image is missing to ensure it renders something */}
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "block";
                  }}
                />
              ) : null}
              <div
                className="font-bold text-gray-400"
                style={{ display: client.logo ? "none" : "block" }}
              >
                {client.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsStrip;
