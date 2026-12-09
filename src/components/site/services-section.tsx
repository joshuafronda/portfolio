import Image from "next/image";
import { WobbleCard } from "@/components/ui/wobble-card";
import speakerPhoto from "@/img/Speakers/Speaker3.jpeg";
import { projectImages } from "@/lib/project-images";
import { profile } from "@/lib/site-data";

const headingClass =
  "text-left text-balance text-lg sm:text-2xl lg:text-3xl font-semibold tracking-[-0.015em] text-white";
const bodyClass = "mt-3 text-left text-sm/5 text-neutral-200 sm:mt-4 sm:text-base/6";
// Same layout as desktop on every screen; phones get tighter padding.
const innerClass = "px-4 py-6 sm:px-10 sm:py-10 lg:py-20";

const included = [
  "Custom design",
  "Responsive on every screen",
  "Deployment & hosting setup",
  "Training after launch",
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="w-full bg-[#f5f4f3] px-5 pt-24 text-black md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Services</h2>
        <p className="mt-2 mb-8 text-black/60">
          What I can build for you or your business.
        </p>

        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          <WobbleCard containerClassName="col-span-1 lg:col-span-2 h-full bg-pink-800 min-h-[360px] sm:min-h-[460px] lg:min-h-[300px]" className={innerClass}>
            <div className="max-w-md">
              <h3 className={headingClass}>
                Full-package responsive websites
              </h3>
              <p className={bodyClass}>
                Design, build and deployment in one package. You get a website
                that looks right on phones, tablets and desktops, live and
                ready to use.
              </p>
            </div>
            <Image
              src={projectImages["Marboys Website"]}
              width={500}
              alt=""
              className="absolute -right-6 -bottom-6 h-auto w-[85%] rounded-xl object-contain grayscale filter sm:-right-4 sm:-bottom-10 sm:w-[500px] sm:rounded-2xl lg:-right-[40%]"
            />
          </WobbleCard>

          <WobbleCard containerClassName="col-span-1 min-h-[360px] sm:min-h-[460px] lg:min-h-[300px]" className={innerClass}>
            <h3 className={`max-w-80 ${headingClass}`}>What&apos;s included</h3>
            <ul className="mt-3 space-y-1.5 text-sm/5 text-neutral-200 sm:mt-4 sm:space-y-2 sm:text-base/6">
              {included.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </WobbleCard>

          <WobbleCard containerClassName="col-span-2 lg:col-span-3 bg-blue-900 min-h-[320px] sm:min-h-[400px] lg:min-h-[300px]" className={innerClass}>
            <div className="relative z-10 max-w-[58%] sm:max-w-lg">
              <h3 className={`max-w-sm md:max-w-lg ${headingClass}`}>
                Training and consultation
              </h3>
              <p className={`max-w-[26rem] ${bodyClass}`}>
                Not sure where to start? Book a consultation and we&apos;ll talk
                through your idea. After launch, I train you and your team to
                run and update the site yourselves.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-5 inline-block rounded-full bg-white px-4 py-2 text-xs font-medium text-black transition-colors hover:bg-neutral-200 sm:mt-6 sm:px-5 sm:text-sm"
              >
                Book a consultation
              </a>
            </div>
            <Image
              src={speakerPhoto}
              width={500}
              alt="Joshua with students after a tech talk, holding a certificate of appreciation"
              className="absolute -right-6 -bottom-6 h-auto w-[45%] rounded-xl object-contain sm:-right-10 sm:-bottom-10 sm:w-[500px] sm:rounded-2xl md:-right-[40%] lg:-right-[20%]"
            />
          </WobbleCard>
        </div>
      </div>
    </section>
  );
}
