import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  Dumbbell,
  Heart,
  Lightbulb,
  Mountain,
  Scale,
  Users,
} from "lucide-react";
import Hero from "../components/Hero.jsx";
import BusinessStrip from "../components/BusinessStrip.jsx";

const values = [
  {
    title: "Strength",
    description: "Like the elephant, powerful alone and unstoppable together.",
    Icon: Dumbbell,
  },
  {
    title: "Wisdom",
    description: "Experience, data and long-term thinking guide our decisions.",
    Icon: BookOpen,
  },
  {
    title: "Integrity",
    description: "Honest, transparent, trustworthy and fair. We do what is right.",
    Icon: Scale,
  },
  {
    title: "Excellence",
    description: "Built to last. Done properly the first time.",
    Icon: Award,
  },
  {
    title: "Unity / Ubuntu",
    description: "One herd, one vision. One family, one standard.",
    Icon: Users,
  },
  {
    title: "Innovation",
    description: "New technology and ideas to keep Africa moving ahead.",
    Icon: Lightbulb,
  },
  {
    title: "Community",
    description: "Create jobs, develop skills and respect our land and communities.",
    Icon: Heart,
  },
  {
    title: "Resilience",
    description: "We endure, learn and adapt through tough markets and times.",
    Icon: Mountain,
  },
];
const wrap = "mx-auto w-full max-w-[1440px] px-5 sm:px-8 xl:px-[66px]";

export default function About() {
  return (
    <>
      {/*HERO section*/}
      <Hero height={435} position="center top">
        <p className="absolute left-5 right-5 top-[24px] text-[11px] leading-4 sm:text-[12px] lg:left-[66px] lg:right-auto">
          <Link to="/">Home</Link> &nbsp;/&nbsp; About Us
        </p>
        <p className="eyebrow absolute left-5 right-5 top-[76px] text-gold sm:top-[86px] lg:left-[66px] lg:right-auto">
          About Mohavi Group
        </p>
        <h1 className="absolute left-5 right-5 top-[102px] text-[34px] leading-[40px] sm:top-[116px] sm:text-[44px] sm:leading-[52.5px] lg:left-[66px] lg:right-auto">
          Strength. Wisdom.
          <br />
          Unity.
        </h1>
        <p className="absolute left-5 right-5 top-[212px] text-[15px] leading-6 sm:top-[244px] sm:text-[16px] lg:left-[66px] lg:right-auto">
          A diversified business group built on strength, wisdom and unity.
          <br />
          Nine business units. One vision: lasting value.
        </p>
      </Hero>

      {/*WHO WE ARE SECTION*/}
      <section className="bg-paper">
        <div
          className={`${wrap} grid gap-10 py-12 lg:grid-cols-[3fr_2fr] lg:items-start lg:gap-0 lg:py-0 lg:pb-[26px] lg:pt-[44px]`}
        >
          <div className="min-w-0">
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-[15px] text-[30px] leading-[36px] sm:text-[34px] sm:leading-[40px]">
              Diverse expertise.
              <br />
              One shared vision.
            </h2>
            <p className="mt-[19.5px] max-w-[700px] text-[16px] leading-[23px]">
              Nine business units span Technology, Mining, Property, Accounting
              Services and more —<br />
              creating lasting value for clients, people and communities.
            </p>
            <p className="mt-[27px] max-w-[720px] text-[16px] leading-[23px]">
              Founded on the belief that diversity is strength, we share
              knowledge, resources and values to
              <br />
              achieve more together.
            </p>
          </div>
          <img
            src="/images/about-meeting.jpg"
            alt="Colleagues in a meeting"
            className="h-auto w-full min-w-0"
            decoding="async"
          />
        </div>
      </section>

      {/*VISION & MISION SECTION*/}
      <section className="bg-ink text-white">
        <div
          className={`${wrap} grid gap-10 py-12 lg:min-h-[239px] lg:grid-cols-2 lg:gap-0 lg:py-0 lg:pt-[41px]`}
        >
          <div className="min-w-0 lg:pr-[40px]">
            <p className="eyebrow text-gold">Our mission</p>
            <h2 className="mt-[20px] text-[24px] leading-[30px] sm:text-[27px] sm:leading-[34px]">
              Africa’s most trusted group.
            </h2>
            <p className="mt-[24px] text-[16px] leading-[23px]">
              To be Africa’s most trusted diversified group, uniting strength,
              wisdom and
              <br />
              innovation to build lasting value and uplift our employees,
              businesses and
              <br />
              communities.
            </p>
          </div>
          <div className="min-w-0 border-t border-white/20 pt-8 lg:min-h-[159px] lg:border-l lg:border-t-0 lg:pl-[40px] lg:pt-0">
            <p className="eyebrow text-gold">Our vision</p>
            <h2 className="mt-[20px] text-[24px] leading-[30px] sm:text-[27px] sm:leading-[34px]">
              A legacy of excellence.
            </h2>
            <p className="mt-[24px] text-[16px] leading-[23px]">
              To leverage our collective expertise to deliver innovative,
              reliable and ethical
              <br />
              solutions that drive growth, empower people and build a legacy of
              excellence.
            </p>
          </div>
        </div>
      </section>

      {/*CORE VALUES SECTION*/}
      <section className="bg-paper">
        <div className={`${wrap} pb-14 pt-12 lg:pb-16 lg:pt-14`}>
          <p className="eyebrow text-gold">What guides us</p>
          <h2 className="mt-3 text-[30px] leading-[36px] sm:text-[34px] sm:leading-[40px]">
            Our core values
          </h2>
          <p className="mt-3 max-w-[620px] text-[15px] leading-[22px] text-muted">
            The principles that shape how we work, grow and serve our communities.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ title, description, Icon }, index) => (
              <li
                key={title}
                className="group relative h-full min-h-[205px] overflow-hidden rounded-[6px] border border-line bg-white p-5 shadow-sm transition duration-300 hover:border-gold/60 hover:shadow-[0_12px_28px_rgba(16,35,48,0.12)]"
              >
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-gold/10 text-deep transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                    <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="font-serif text-[25px] leading-none text-gold/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 font-sans! text-[18px] font-semibold leading-6 text-ink">
                  {title}
                </h3>
                <p className="mt-2 text-[14px] leading-[21px] text-muted">
                  {description}
                </p>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/*OUR BUSINESSES SECTION*/}
      <BusinessStrip
        heading={
          <>
            One group.
            <br />
            Diverse expertise.
          </>
        }
        text={
          <>
            Nine business units, connected by shared expertise,
            <br />
            strong values and a commitment to lasting value.
          </>
        }
      />

      {/*BEYOND BUSINESS SECTION*/}
      <section className="bg-white">
        <div
          className={`${wrap} grid gap-10 py-10 lg:grid-cols-[3fr_4fr] lg:items-start lg:gap-12 lg:pt-[39.5px] lg:pb-[40px] lg:min-h-[299px] xl:gap-16`}
        >
          <img
            src="/images/about-plant.jpg"
            alt="Hands holding a seedling"
            className="aspect-[3/2] w-full min-w-0 object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="min-w-0">
            <p className="eyebrow">Beyond business</p>
            <h2 className="mt-[12px] text-[30px] leading-[36px] sm:text-[32px] sm:leading-[39.5px]">
              Growing businesses.
              <br />
              Strengthening communities.
            </h2>
            <p className="mt-[22px] max-w-[760px] text-[16px] leading-[23px]">
              We create jobs, develop skills and respect the land and
              communities around us. Through the
              <br />
              Mohavi Foundation, we help build a better future.
            </p>
            <a
              href="#"
              className="mt-[33px] inline-block text-[15.3px] leading-5 underline underline-offset-2"
            >
              Discover Mohavi Foundation
            </a>
          </div>
        </div>
      </section>

      {/* GET IN TOUCH SECTION*/}
      <section className="bg-ink text-white">
        <div
          className={`${wrap} flex flex-col gap-6 py-12 xl:min-h-[179px] xl:flex-row xl:items-center xl:justify-between xl:py-0`}
        >
          <div className="min-w-0 xl:flex-1">
            <h2 className="text-[30px] leading-[36px] sm:text-[32px] sm:leading-[40px]">
              Let’s build a stronger tomorrow.
            </h2>
            <p className="mt-[23px] text-[16px] leading-[23px]">
              Connect with Mohavi Group to explore opportunities across our
              businesses.
            </p>
          </div>
          <Link
            to="/contact"
            className="btn h-[42px] w-[151px] shrink-0 justify-center gap-[2px] text-[15px]!"
          >
            Get in Touch <ArrowRight size={20} strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </>
  );
}
