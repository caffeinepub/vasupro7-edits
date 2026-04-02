const SPONSORS = [
  {
    name: "Google",
    logo: "/assets/ff7497ef1d4c1e879686e90a23629c52-019d4e72-1551-71e9-9582-0ce1469dfece.jpg",
  },
  {
    name: "Garena Free Fire",
    logo: "/assets/image8-2-019d4e72-152a-708f-a127-d1651fb90efb.jpg",
  },
  {
    name: "Twitter",
    logo: "/assets/new-2023-twitter-logo-x-icon-design_1017-45418-019d4e6b-fee2-71be-86b1-12cf9dd5e434.jpg",
  },
  {
    name: "LinkedIn",
    logo: "/assets/linkedin-logo_578229-227-019d4e6b-ffba-757a-8b65-4ec15d1c2e54.jpg",
  },
  {
    name: "Instagram",
    logo: "/assets/instagram-logo_976174-11-019d4e6b-fe36-714d-911a-f7f2e8110968.jpg",
  },
  {
    name: "Gemini",
    logo: "/assets/google-gemini-new-rainbow-colours-019d4e6b-ff4b-771c-997f-d092a22182fb.jpg",
  },
  {
    name: "YouTube",
    logo: "/assets/red-youtube-logo-social-media-logo_197792-1803-019d4e6b-ff04-7355-8f64-7ecfa30a5bad.jpg",
  },
  {
    name: "Facebook",
    logo: "/assets/logo_de_facebook-019d4e6c-0117-749d-985e-4599372bbe84.png",
  },
  {
    name: "ChatGPT",
    logo: "/assets/chatgpt-logo-vector-illustration-chat-600nw-2659160215-019d4e6b-ff38-71ac-adcd-37134b09e30e.jpg",
  },
];

// Duplicate for seamless infinite scroll
const ITEMS = [...SPONSORS, ...SPONSORS];

export default function SponsorsBar() {
  return (
    <div
      className="w-full overflow-hidden border-t border-border"
      style={{ background: "oklch(0.10 0.015 275)" }}
    >
      <p className="text-center text-[10px] uppercase tracking-widest text-text-muted-brand pt-3 pb-1 opacity-60">
        Sponsored by
      </p>
      <div className="relative flex overflow-hidden py-3">
        <div
          className="flex gap-10 whitespace-nowrap"
          style={{
            animation: "marquee 32s linear infinite",
            willChange: "transform",
          }}
        >
          {ITEMS.map((sponsor, i) => (
            <span
              key={`${sponsor.name}-${i}`}
              className="inline-flex items-center gap-3 text-sm font-semibold text-text-muted-brand hover:text-foreground transition-colors cursor-default select-none px-2"
            >
              <img
                src={sponsor.logo}
                alt={sponsor.name}
                className="h-7 w-7 object-contain rounded"
                style={{ background: "white", padding: "2px" }}
              />
              <span>{sponsor.name}</span>
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
