import React from "react";

const companies = [
  { name: "Google", logo: "https://logo.clearbit.com/google.com" },
  { name: "Amazon", logo: "https://logo.clearbit.com/amazon.com" },
  { name: "Microsoft", logo: "https://logo.clearbit.com/microsoft.com" },
  { name: "Accenture", logo: "https://logo.clearbit.com/accenture.com" },
  { name: "Capgemini", logo: "https://logo.clearbit.com/capgemini.com" },
  { name: "Cognizant", logo: "https://logo.clearbit.com/cognizant.com" },
  { name: "TCS", logo: "https://logo.clearbit.com/tcs.com" },
  { name: "Infosys", logo: "https://logo.clearbit.com/infosys.com" },
  { name: "Wipro", logo: "https://logo.clearbit.com/wipro.com" },
  { name: "IBM", logo: "https://logo.clearbit.com/ibm.com" },
  { name: "HCLTech", logo: "https://logo.clearbit.com/hcltech.com" },
];

export default function CompanyMarquee() {
  return (
    <div className="marquee-wrapper">
      <div className="marquee-inner wrap">
        <h2 className="marquee-title">Our Hiring Partners</h2>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {companies.concat(companies).map((c, i) => (
              <div className="logo" key={i}>
                <img src={c.logo} alt={c.name} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .marquee-wrapper { padding: 48px 0; background: #f8fafc; overflow: hidden; }
        .wrap { max-width:1100px; margin:0 auto; padding: 0 16px; box-sizing:border-box; }
        .marquee-title { color:#0f172a; font-size:1.6rem; font-weight:800; margin:0 0 18px; text-align:left; }

        .marquee { overflow:hidden; width:100%; }
        .track {
          display:flex;
          flex-wrap: nowrap;            /* prevent logos wrapping to next line */
          align-items:center;
          gap: 36px;
          min-width: 200%;              /* duplicated set fits in track for smooth translate */
          animation: scroll 28s linear infinite;
        }

        .logo { flex: 0 0 auto; display:flex; align-items:center; justify-content:center; }
        .logo img { height:48px; width:auto; object-fit:contain; display:block; filter:grayscale(20%); }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* responsive */
        @media (max-width: 900px) {
          .track { gap: 24px; }
          .logo img { height:40px; }
          .marquee-title { font-size:1.25rem; }
        }

        @media (max-width: 420px) {
          .track { gap:16px; }
          .logo img { height:34px; }
          .marquee-wrapper { padding: 28px 0; }
        }
      `}</style>
    </div>
  );
}
