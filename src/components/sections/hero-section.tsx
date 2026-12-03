import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, UsersRound } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#fff8ee] text-[#432128]">
      <div className="mx-auto grid min-h-[620px] max-w-[1440px] items-center gap-10 px-5 py-12 sm:px-10 lg:grid-cols-[0.88fr_1.12fr] lg:px-16 lg:py-16">
        <div className="relative z-10 py-4">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#fce0bc] px-4 py-2 text-xs font-extrabold uppercase tracking-[.18em] text-[#913b3c]">
            <BookOpen aria-hidden="true" size={15} />
            Grandir avec confiance
          </p>
          <h1 className="mt-6 max-w-xl font-serif text-5xl font-extrabold leading-[1.04] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            Le début d&apos;un avenir <span className="text-[#fb885a]">extraordinaire.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            Un enseignement exigeant et bienveillant, où chaque élève trouve sa voie, développe ses talents et apprend à croire en son potentiel.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#admissions"
              className="inline-flex items-center gap-2 rounded-md bg-[#fb885a] px-6 py-3.5 font-bold text-white shadow-[0_6px_18px_#fb885a44] transition hover:-translate-y-0.5 hover:bg-[#e9784e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#913b3c]"
            >
              Découvrir l&apos;école <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link
              href="#programmes"
              className="inline-flex items-center rounded-md border border-[#913b3c]/35 bg-[#fffdf9] px-6 py-3.5 font-bold text-[#432128] transition hover:bg-[#fce0bc] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fb885a]"
            >
              Nos programmes
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-slate-700">
            <span className="inline-flex items-center gap-2"><UsersRound aria-hidden="true" className="text-[#913b3c]" size={19} />Accompagnement attentif</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck aria-hidden="true" className="text-[#913b3c]" size={19} />Un campus sûr et accueillant</span>
          </div>
        </div>
        <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-[#fce0bc] shadow-[0_24px_70px_rgba(67,33,40,.18)] sm:min-h-[440px] lg:min-h-[500px]">
          <Image
            src="/images/school-life.jpg"
            alt="Des enfants jouent ensemble en plein air dans le parc de l’école"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#432128]/45 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white sm:bottom-7 sm:left-7 sm:right-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-white/80">Oakridge International School</p>
              <p className="mt-1 font-serif text-2xl font-bold sm:text-3xl">Apprendre ensemble.</p>
            </div>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#fb885a] text-white"><ArrowRight aria-hidden="true" size={21} /></span>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute -left-24 top-12 -z-0 size-72 rounded-full bg-[#fbb18a]/30 blur-3xl" />
    </section>
  );
}
