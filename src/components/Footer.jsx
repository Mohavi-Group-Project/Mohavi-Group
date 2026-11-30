import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { businesses, contact, navLinks } from "../data.js";

export default function Footer() {
  return (
    <footer className="text-white">
      <div className="bg-deep">
        <div className="relative mx-auto grid max-w-[1440px] gap-10 px-5 py-10 xl:block xl:h-[251px] xl:p-0">
          <div className="flex items-center xl:absolute xl:left-[55px] xl:top-[23px]">
            <img
              src="/images/logo-footer.png"
              alt=""
              className="h-[88px] w-[88px]"
              style={{ marginTop: -2 }}
            />
            <div className="ml-[11px]">
              <p className="font-serif text-[22.4px] uppercase leading-none">
                Mohavi Group
              </p>
              <p className="mt-[20px] text-[11.3px] leading-none">
                Different by nature. Connected by Mohavi.
              </p>
            </div>
          </div>

          <div className="xl:absolute xl:left-[467px] xl:top-[28px]">
            <h3 className="mb-[13px] font-sans! text-[15px] font-medium leading-5">
              Quick Links
            </h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[14px] leading-5 xl:block">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-block py-1.5">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="xl:absolute xl:left-[695px] xl:top-[28px]">
            <h3 className="mb-[11.5px] font-sans! text-[15px] font-medium leading-5">
              Our Businesses
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-[13.6px] leading-[19px] sm:grid-cols-3 xl:block">
              {businesses.map((b) => (
                <li key={b.name}>{b.name}</li>
              ))}
            </ul>
          </div>

          <div className="xl:absolute xl:left-[1010px] xl:top-[28px]">
            <h3 className="mb-[13.5px] font-sans! text-[15px] font-medium leading-5">
              Contact Us
            </h3>
            <ul className="text-[14px] leading-[19px]">
              <li className="flex gap-[19px]">
                <MapPin
                  className="mt-[0px] shrink-0"
                  size={22}
                  strokeWidth={1.3}
                />
                <span>
                  {contact.address[0]}
                  <br />
                  {contact.address[1]}
                </span>
              </li>
              <li className="mt-[12.5px] flex items-center gap-[19px]">
                <Phone className="shrink-0" size={22} strokeWidth={1.3} />
                {contact.phone}
              </li>
              <li className="mt-[14px] flex items-center gap-[19px]">
                <Mail className="shrink-0" size={22} strokeWidth={1.3} />
                {contact.email}
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="bg-bar">
        <div className="mx-auto flex min-h-[66px] max-w-[1440px] flex-col justify-center gap-1 px-5 py-4 text-[14px] lg:flex-row lg:items-center lg:justify-between lg:pl-[66px] lg:pr-[133px]">
          <div>
            <p>© 2026 Mohavi Group. All rights reserved.</p>
            <p className="mt-1 text-[12px] text-white/70">
              This website is for informational purposes only and does not constitute professional, financial or investment advice.
            </p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
              <Link to="/privacy-policy" className="underline underline-offset-2">Privacy Policy</Link>
              <Link to="/terms-of-use" className="underline underline-offset-2">Terms of Use</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
