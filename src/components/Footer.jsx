import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { businesses, contact, navLinks } from "../data.js";

export default function Footer() {
  return (
    <footer className="text-white">
      <div className="bg-deep">
        <div className="relative mx-auto grid max-w-[1440px] gap-10 px-5 py-10 lg:block lg:h-[251px] lg:p-0">
          <div className="flex items-center lg:absolute lg:left-[55px] lg:top-[23px]">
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

          <div className="lg:absolute lg:left-[467px] lg:top-[28px]">
            <h3 className="mb-[13px] font-sans! text-[15px] font-medium leading-5">
              Quick Links
            </h3>
            <ul className="space-y-0 text-[14px] leading-5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:absolute lg:left-[695px] lg:top-[28px]">
            <h3 className="mb-[11.5px] font-sans! text-[15px] font-medium leading-5">
              Our Businesses
            </h3>
            <ul className="text-[13.6px] leading-[19px]">
              {businesses.map((b) => (
                <li key={b.name}>{b.name}</li>
              ))}
            </ul>
          </div>

          <div className="lg:absolute lg:left-[1010px] lg:top-[28px]">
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
        <div className="mx-auto flex h-[66px] max-w-[1440px] flex-col items-start justify-center gap-1 px-5 text-[14px] lg:flex-row lg:items-center lg:justify-between lg:pl-[66px] lg:pr-[133px]">
          <p>© 2026 Mohavi Group. All rights reserved.</p>

          {/* site map and privacy policy has been commented out
              <p className="flex gap-[20px]">
            <a href="#">Privacy Policy</a>|<a href="#">Terms of Use</a>|
            <a href="#">Site Map</a>
          </p>
              */}
        </div>
      </div>
    </footer>
  );
}
