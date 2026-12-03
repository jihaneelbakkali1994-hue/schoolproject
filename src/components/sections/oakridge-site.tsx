"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import Image from "next/image";
import {
  ArrowRight,
  AlertTriangle,
  BookOpen,
  BookOpenCheck,
  CalendarDays,
  Camera,
  Check,
  ClipboardList,
  Clock3,
  CreditCard,
  CircleX,
  Dumbbell,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartHandshake,
  Image as ImageIcon,
  Laptop,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Palette,
  PartyPopper,
  Pencil,
  Phone,
  Quote,
  Sparkles,
  Star,
  School,
  UsersRound,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { HeroSection } from "@/components/sections/hero-section";
import {
  updateSchoolDemo,
  useSchoolDemo,
  type SchoolAnnouncement,
  type SchoolDemoData,
} from "@/lib/school-demo-store";

type View = "public" | "parents" | "staff";
type ParentTab = "announcements" | "absences" | "payments" | "gallery" | "messages";
type StaffTab =
  | "overview"
  | "absences"
  | "announcements"
  | "enrollment"
  | "finances"
  | "events"
  | "gallery"
  | "messages";

const programs: { icon: LucideIcon; title: string; description: string; ages: string; image: string }[] = [
  { icon: BookOpenCheck, title: "Early Years", description: "Jouer, explorer, grandir", ages: "3–5 ans", image: "/images/early-years.jpg" },
  { icon: Pencil, title: "Primaire", description: "Des bases solides", ages: "CP – CM2", image: "/images/classroom.jpg" },
  { icon: FlaskConical, title: "Collège", description: "Découvrir. Créer. Diriger.", ages: "6e – 3e", image: "/images/school-life.jpg" },
  { icon: Laptop, title: "Lycée", description: "Préparer l’avenir mondial", ages: "2nde – Bac", image: "/images/campus.jpg" },
  { icon: Globe, title: "Pathway International", description: "Des opportunités mondiales", ages: "Cambridge", image: "/images/school-hero.jpg" },
];
const tuition = 3000;
const transportFee = 600;
const teachers = [
  "M. Karim (Maths)",
  "Mme Houda (Français)",
  "M. Reda (Sciences)",
  "Mme Salma (Anglais)",
];
const staffTabs: { id: StaffTab; label: string; icon: LucideIcon; directorOnly?: boolean }[] = [
  { id: "overview", label: "Aperçu", icon: BookOpen },
  { id: "absences", label: "Absences", icon: CalendarDays },
  { id: "announcements", label: "Annonces", icon: Megaphone },
  { id: "enrollment", label: "Inscriptions et places", icon: ClipboardList, directorOnly: true },
  { id: "finances", label: "Finances", icon: WalletCards, directorOnly: true },
  { id: "events", label: "Parascolaire et fêtes", icon: PartyPopper },
  { id: "gallery", label: "Album photos", icon: ImageIcon },
  { id: "messages", label: "Messages", icon: MessageCircle },
];

function getView() {
  const hash = window.location.hash.slice(1);
  return hash === "parents" || hash === "staff" ? hash : "public";
}

function subscribeToView(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function useCurrentView() {
  return useSyncExternalStore(subscribeToView, getView, (): View => "public");
}

function dateKey() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function money(amount: number) {
  return `${new Intl.NumberFormat("fr-FR").format(amount)} DH`;
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-[#f3d6b3] bg-[#fffdf9] shadow-[0_10px_30px_#43212812] ${className}`}>
      {children}
    </div>
  );
}

function Button({
  children,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" }) {
  return (
    <button
      {...props}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-bold transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fb885a] disabled:cursor-not-allowed disabled:opacity-50 ${
        variant === "primary"
          ? "bg-[#fb885a] text-white shadow-[0_6px_18px_#fb885a44] hover:bg-[#e9784e]"
          : "border-2 border-[#913b3c] bg-transparent text-[#432128] hover:bg-[#fce0bc]"
      }`}
    >
      {children}
    </button>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`min-h-11 w-full rounded-xl border border-[#e8c9a8] bg-[#fffdf9] px-3.5 py-2.5 text-sm text-[#432128] placeholder:text-[#927777] focus-visible:outline-2 focus-visible:outline-[#fb885a] ${props.className ?? ""}`}
    />
  );
}

function SchoolHeader({ view }: { view: View }) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#432128] px-5 py-2 text-xs font-semibold text-[#fce0bc] sm:px-[5vw]">
        <span className="inline-flex items-center gap-2"><GraduationCap aria-hidden="true" size={16} className="text-[#fb885a]" /> Admissions 2027–28 ouvertes</span>
        <nav aria-label="Espaces" className="flex flex-wrap gap-x-4 gap-y-1">
          <a className={view === "public" ? "text-[#fb885a]" : "hover:text-[#fb885a]"} href="#public">Site public</a>
          <a className={view === "parents" ? "text-[#fb885a]" : "hover:text-[#fb885a]"} href="#parents">Portail Parents</a>
          <a className={view === "staff" ? "text-[#fb885a]" : "hover:text-[#fb885a]"} href="#staff">Espace Staff</a>
        </nav>
      </div>
      {view === "public" && (
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[#f3d6b3] bg-[#fff8ee]/95 px-5 py-3 text-[#432128] shadow-sm backdrop-blur-xl sm:px-[5vw]">
          <a href="#public" className="flex items-center gap-2 text-xl font-extrabold text-[#432128]">
            <Image src="/images/oakridge-mark.png" alt="" aria-hidden="true" width={34} height={42} className="size-10 object-contain" />
            <span>Oakridge<small className="block text-[9px] font-semibold tracking-[.18em]">INTERNATIONAL SCHOOL</small></span>
          </a>
          <nav aria-label="Navigation principale" className="hidden items-center gap-5 text-sm font-semibold lg:flex">
            <a href="#public" className="hover:text-[#fb885a]">Accueil</a>
            <a href="#programmes" className="hover:text-[#fb885a]">Programmes</a>
            <a href="#admissions" className="hover:text-[#fb885a]">Admissions</a>
            <a href="#vie" className="hover:text-[#fb885a]">Vie à Oakridge</a>
            <a href="#contact" className="hover:text-[#fb885a]">Contact</a>
          </nav>
          <a href="#admissions" className="rounded-md bg-[#fb885a] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#e9784e]">
            Inscrire mon enfant
          </a>
        </header>
      )}
    </>
  );
}

function Gallery({ data }: { data: SchoolDemoData }) {
  const iconForPhoto = (title: string) => {
    if (/sport|fitness/i.test(title)) return Dumbbell;
    if (/art|créativ/i.test(title)) return Palette;
    if (/club|activit/i.test(title)) return FlaskConical;
    return School;
  };

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {[
        { src: "/images/school-life.jpg", title: "Grandir en plein air", alt: "Des enfants jouent ensemble dans un espace vert" },
        { src: "/images/early-years.jpg", title: "Curiosité au quotidien", alt: "Une jeune élève découvre une activité créative" },
        { src: "/images/classroom.jpg", title: "Apprendre ensemble", alt: "Des élèves participent à un cours" },
        { src: "/images/campus.jpg", title: "Notre campus", alt: "Le bâtiment principal et ses espaces verts" },
      ].map((photo) => (
        <figure key={photo.src} className="group relative h-44 overflow-hidden rounded-xl bg-slate-200 sm:h-52">
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition duration-500 group-hover:scale-105" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#432128]/90 to-transparent px-4 pb-4 pt-10 font-bold text-white">{photo.title}</figcaption>
        </figure>
      ))}
      {data.photos.map((photo) => (
        <figure
          key={photo.id}
          className="relative flex h-44 items-end overflow-hidden rounded-xl bg-gradient-to-br from-[#fce0bc] via-[#fbb18a] to-[#913b3c] transition-transform hover:-translate-y-1 sm:h-52"
          style={photo.image ? { backgroundImage: `url("${photo.image}")`, backgroundPosition: "center", backgroundSize: "cover" } : undefined}
        >
          <figcaption className="w-full bg-gradient-to-t from-[#432128dd] to-transparent px-3 pb-3 pt-8 font-bold text-white">
            {(() => {
              const PhotoIcon = photo.image ? Camera : iconForPhoto(photo.title);
              return <PhotoIcon aria-hidden="true" className="mr-1 inline-block" size={17} />;
            })()}
            {photo.title}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function PublicHome({ data, notify }: { data: SchoolDemoData; notify: (message: string) => void }) {
  function submitLead(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    if (!name || !phone) {
      notify("Indiquez votre nom et votre téléphone.");
      return;
    }
    updateSchoolDemo((current) => ({
      ...current,
      leads: [...current.leads, {
        id: Date.now(),
        name,
        phone,
        email: String(form.get("email") ?? ""),
        classIndex: Number(form.get("classIndex") ?? 0),
      }],
    }));
    event.currentTarget.reset();
    notify("Merci ! L’administration vous recontactera.");
  }

  const publicNews = data.announcements.filter((item) => item.audience === "public");

  return (
    <>
      <HeroSection />
      <div className="overflow-hidden bg-[#432128] py-3 font-semibold text-[#fce0bc]">
        <div className="animate-[oakridge-marquee_40s_linear_infinite] whitespace-nowrap">
          {[...publicNews, ...data.events.map((event) => ({ title: event.title }))].map((item, index) => (
            <span key={`${item.title}-${index}`} className="mx-6 inline-flex items-center gap-2"><Star aria-hidden="true" size={14} />{item.title}</span>
          ))}
          <span className="mx-6 inline-flex items-center gap-2"><Sparkles aria-hidden="true" size={14} />Apprendre · Grandir · Appartenir</span>
        </div>
      </div>

      <section id="programmes" className="scroll-mt-24 bg-[#fffdf9] px-5 py-20 sm:px-[5vw]">
        <div className="mx-auto max-w-[1440px]">
          <p className="mb-2 text-xs font-extrabold tracking-[.2em] text-[#913b3c]">UN PARCOURS POUR CHAQUE ÂGE</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-3xl font-bold text-[#432128] sm:text-4xl">Des programmes pour s&apos;épanouir</h2>
            <a href="#admissions" className="inline-flex items-center gap-2 font-bold text-[#913b3c] hover:text-[#fb885a]">Tous les programmes <ArrowRight aria-hidden="true" size={17} /></a>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {programs.map(({ icon: ProgramIcon, title, description, ages, image }) => (
            <Card key={title} className="group overflow-hidden rounded-xl border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-40 overflow-hidden bg-slate-100">
                <Image src={image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-lg bg-[#fff8ee] text-[#913b3c] shadow"><ProgramIcon aria-hidden="true" size={22} strokeWidth={1.8} /></span>
              </div>
              <div className="relative flex min-h-36 flex-col p-4">
                <h3 className="font-serif text-lg font-bold text-[#432128]">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{description}</p>
                <small className="mt-auto pt-4 text-xs font-bold text-[#913b3c]">{ages}</small>
                <span className="absolute bottom-3 right-3 grid size-8 place-items-center rounded-full bg-[#fb885a] text-white transition group-hover:translate-x-1"><ArrowRight aria-hidden="true" size={16} /></span>
              </div>
            </Card>
          ))}
          </div>
        </div>
      </section>

      <section id="vie" className="grid gap-10 bg-[#fce0bc] px-5 py-20 sm:px-[8vw] lg:grid-cols-2 lg:items-center">
        <div className="relative min-h-[300px] overflow-hidden rounded-2xl shadow-lg sm:min-h-[420px]">
          <Image src="/images/campus.jpg" alt="Bâtiment principal de l’école entouré d’espaces verts" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          <div className="absolute bottom-5 left-5 rounded-lg bg-[#fff8ee] px-5 py-4 shadow-lg">
            <strong className="block font-serif text-2xl text-[#432128]">Un campus vivant</strong>
            <span className="mt-1 block text-sm text-[#7a5a5c]">Des lieux pour apprendre et s’épanouir</span>
          </div>
        </div>
        <div>
          <p className="text-xs font-extrabold tracking-[.2em] text-[#913b3c]">PLUS QU’UNE ÉCOLE</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#432128] sm:text-4xl">Là où l’apprentissage rejoint la vie</h2>
          <p className="mt-4 max-w-xl leading-7 text-slate-600">
            Chez Oakridge, l’éducation va au-delà de la classe : nous formons des esprits curieux, des cœurs bienveillants et des élèves confiants, prêts à agir positivement sur le monde.
          </p>
          <ul className="mt-7 grid gap-4 font-semibold text-[#432128]">
            <li className="flex items-center gap-3"><School aria-hidden="true" className="text-[#913b3c]" size={20} /> Infrastructures de classe mondiale</li>
            <li className="flex items-center gap-3"><Dumbbell aria-hidden="true" className="text-[#913b3c]" size={20} /> Sport et activités extrascolaires</li>
            <li className="flex items-center gap-3"><Palette aria-hidden="true" className="text-[#913b3c]" size={20} /> Arts, musique et culture</li>
            <li className="flex items-center gap-3"><Lightbulb aria-hidden="true" className="text-[#913b3c]" size={20} /> Espaces d’apprentissage innovants</li>
            <li className="flex items-center gap-3"><HeartHandshake aria-hidden="true" className="text-[#913b3c]" size={20} /> Valeurs et bien-être</li>
          </ul>
          <a href="#admissions" className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#913b3c] px-5 py-3 font-bold text-white transition hover:bg-[#432128]">Découvrir l’école <ArrowRight aria-hidden="true" size={17} /></a>
        </div>
      </section>

      <section className="mx-5 my-10 grid grid-cols-2 gap-5 rounded-2xl bg-[#432128] px-6 py-9 text-center text-[#fce0bc] sm:mx-[5vw] sm:grid-cols-4 sm:px-10">
        {[["1 200+", "Élèves épanouis"], ["120+", "Enseignants experts"], ["25+", "Sports et activités"], ["15", "Années d’excellence"]].map(([value, label]) => (
          <div key={label}><strong className="block font-serif text-3xl font-extrabold text-[#fb885a] sm:text-4xl">{value}</strong><span className="text-sm text-[#fce0bc]">{label}</span></div>
        ))}
      </section>

      <section className="bg-[#fff8ee] px-5 py-16 sm:px-[5vw]">
        <p className="text-xs font-extrabold tracking-[.2em] text-[#913b3c]">AU CŒUR DE NOTRE COMMUNAUTÉ</p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-[#432128]">Actualités de l’école</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {publicNews.length ? publicNews.map((item) => (
            <Card key={item.id} className="p-5">
              <h3 className="flex items-center gap-2 font-bold"><Megaphone aria-hidden="true" className="text-[#913b3c]" size={17} />{item.title}</h3>
              <p className="mt-2 text-sm text-[#7a5a5c]">{item.content}</p>
              <small className="mt-4 block text-xs text-[#7a5a5c]">{item.date}</small>
            </Card>
          )) : <p>Aucune actualité pour le moment.</p>}
        </div>
      </section>

      <section id="admissions" className="scroll-mt-24 bg-[#432128] px-5 py-16 text-[#fce0bc] sm:px-[8vw]">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-2 lg:items-center">
        <div className="relative min-h-[300px] overflow-hidden rounded-xl sm:min-h-[440px]">
          <Image src="/images/school-life.jpg" alt="Des élèves profitent ensemble des activités de plein air" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#432128]/75 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-xs font-extrabold tracking-[.2em] text-[#fbb18a]">INSCRIPTIONS OUVERTES 2027–28</p>
            <h2 className="mt-3 max-w-lg font-serif text-3xl font-bold sm:text-4xl">Offrez à votre enfant un avenir brillant</h2>
            <p className="mt-3 max-w-lg leading-7 text-white/85">Venez découvrir un environnement où chaque enfant peut révéler ses talents.</p>
          </div>
        </div>
        <form onSubmit={submitLead} className="grid gap-3 rounded-xl bg-[#fffdf9] p-5 text-[#432128] shadow-xl sm:p-7">
          <label className="text-sm font-semibold" htmlFor="lead-name">Nom du parent</label>
          <Field id="lead-name" name="name" autoComplete="name" required placeholder="Votre nom" />
          <label className="text-sm font-semibold" htmlFor="lead-phone">Téléphone</label>
          <Field id="lead-phone" name="phone" type="tel" autoComplete="tel" required placeholder="+212 ..." />
          <label className="text-sm font-semibold" htmlFor="lead-email">Email</label>
          <Field id="lead-email" name="email" type="email" autoComplete="email" placeholder="vous@exemple.com" />
          <label className="text-sm font-semibold" htmlFor="lead-class">Classe souhaitée</label>
          <select id="lead-class" name="classIndex" className="min-h-11 rounded-xl border border-[#e8c9a8] bg-white px-3 text-sm">
            {programs.map((program, index) => <option key={program.title} value={index}>{program.title}</option>)}
          </select>
          <button type="submit" className="mt-2 inline-flex min-h-11 items-center justify-center rounded-md bg-[#fb885a] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#e9784e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#913b3c]">
            Me faire rappeler →
          </button>
          <p className="text-xs text-[#7a5a5c]">Maquette de démonstration : les demandes restent dans ce navigateur.</p>
        </form>
        </div>
      </section>

      <section id="galerie" className="scroll-mt-24 bg-[#fffdf9] px-5 py-16 sm:px-[5vw]">
        <p className="text-xs font-extrabold tracking-[.2em] text-[#913b3c]">APPRENDRE · GRANDIR · APPARTENIR</p>
        <h2 className="mt-2 font-serif text-3xl font-bold text-[#432128]">La vie à Oakridge</h2>
        <p className="mt-2 text-[#7a5a5c]">Des espaces pour apprendre, créer et s’épanouir.</p>
        <div className="mt-6"><Gallery data={data} /></div>
      </section>

      <section className="bg-[#fce0bc] px-5 py-16 sm:px-[5vw]">
        <div className="mx-auto max-w-3xl text-center">
          <Quote aria-hidden="true" className="mx-auto text-[#913b3c]" size={34} />
          <p className="mt-4 font-serif text-2xl font-semibold leading-relaxed text-[#432128] sm:text-3xl">
            « Oakridge a aidé notre enfant à prendre confiance en lui et à s’épanouir, à l’école comme en dehors. »
          </p>
          <p className="mt-5 text-sm font-bold text-slate-600">Une famille Oakridge · Rabat</p>
        </div>
      </section>

      <aside className="mx-5 my-8 rounded-xl border border-[#fb885a]/50 bg-[#fff8ee] px-5 py-4 text-center text-sm font-semibold text-[#432128] sm:mx-[5vw]">
        PUB · Librairie Al Ilm — 15 % sur les fournitures scolaires pour les familles Oakridge
      </aside>
      <footer id="contact" className="grid gap-8 bg-[#25100f] px-5 py-10 text-sm text-[#fce0bc] sm:grid-cols-3 sm:px-[5vw]">
        <div className="font-serif text-2xl font-extrabold text-[#fff8ee]">Oakridge<small className="block font-sans text-[9px] tracking-[.18em] text-[#fce0bc]/70">INTERNATIONAL SCHOOL</small></div>
        <nav className="grid content-start gap-2">
          <a href="#programmes" className="hover:text-[#fb885a]">Programmes</a>
          <a href="#admissions" className="hover:text-[#fb885a]">Admissions</a>
          <a href="#parents" className="hover:text-[#fb885a]">Portail Parents · démo</a>
          <a href="#staff" className="hover:text-[#fb885a]">Espace Staff · démo</a>
        </nav>
        <address className="grid gap-2 not-italic leading-7">
          <span className="flex items-center gap-2"><MapPin aria-hidden="true" size={16} />123 Learning Lane, Rabat</span>
          <a className="flex items-center gap-2 hover:text-[#fb885a]" href="tel:+212500000000"><Phone aria-hidden="true" size={16} />+212 5 00 00 00 00</a>
          <a className="flex items-center gap-2 hover:text-[#fb885a]" href="mailto:admissions@oakridge.edu"><Mail aria-hidden="true" size={16} />admissions@oakridge.edu</a>
          <span className="flex items-center gap-2"><Clock3 aria-hidden="true" size={16} />Lun–Sam, 8h–16h</span>
        </address>
      </footer>
    </>
  );
}

function DemoNotice() {
  return (
    <div role="note" className="mb-6 rounded-xl border border-amber-400 bg-amber-50 p-4 text-sm text-amber-950">
      <strong>Prototype de démonstration — accès non sécurisé.</strong> Les données sont enregistrées uniquement dans ce navigateur. N’utilisez pas de vrais renseignements d’élèves ni pour gérer de vrais paiements.
    </div>
  );
}

function ParentPortal({ data, notify }: { data: SchoolDemoData; notify: (message: string) => void }) {
  const [studentId, setStudentId] = useState<number | null>(null);
  const [tab, setTab] = useState<ParentTab>("announcements");
  const [message, setMessage] = useState("");
  const student = data.students.find((item) => item.id === studentId);
  const parentTabs: { id: ParentTab; label: string; icon: LucideIcon }[] = [
      { id: "announcements", label: "Annonces", icon: Megaphone },
      { id: "absences", label: "Absences", icon: CalendarDays },
      { id: "payments", label: "Paiements", icon: CreditCard },
      { id: "gallery", label: "Album", icon: ImageIcon },
      { id: "messages", label: "Administration", icon: MessageCircle },
  ];

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!student || !message.trim()) return;
    const key = `parent-${student.id}`;
    updateSchoolDemo((current) => ({
      ...current,
      messages: {
        ...current.messages,
        [key]: [...(current.messages[key] ?? []), { id: Date.now(), author: `Parent de ${student.name}`, message: message.trim() }],
      },
    }));
    setMessage("");
    notify("Message ajouté à la conversation de démonstration.");
  }

  return (
    <main className="mx-auto min-h-[75vh] max-w-5xl px-5 py-8 sm:px-8">
      <DemoNotice />
      {!student ? (
        <Card className="mx-auto max-w-md p-7 text-center">
          <h1 className="font-serif text-3xl font-bold">Portail Parents</h1>
          <p className="mt-2 text-sm text-[#7a5a5c]">Connexion de démonstration — aucun mot de passe n’est vérifié.</p>
          <label htmlFor="demo-student" className="mt-6 block text-left text-sm font-semibold">Choisir un profil fictif</label>
          <select id="demo-student" className="mt-2 min-h-11 w-full rounded-xl border border-[#e8c9a8] bg-white px-3" defaultValue="" onChange={(event) => setStudentId(Number(event.target.value) || null)}>
            <option value="">Choisir un élève</option>
            {data.students.map((item) => <option key={item.id} value={item.id}>Parent de {item.name}</option>)}
          </select>
        </Card>
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div><h1 className="flex items-center gap-2 font-serif text-3xl font-bold">Bonjour <Sparkles aria-hidden="true" className="text-[#fb885a]" size={24} /></h1><p className="mt-1 text-[#7a5a5c]">Parent de <strong>{student.name}</strong> · {student.className}</p></div>
            <Button variant="outline" onClick={() => setStudentId(null)}>Déconnexion</Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {parentTabs.map((item) => {
              const TabIcon = item.icon;
              return <Button key={item.id} variant={tab === item.id ? "primary" : "outline"} onClick={() => setTab(item.id)}><TabIcon aria-hidden="true" className="mr-2" size={17} />{item.label}</Button>;
            })}
          </div>
          <div className="mt-6 space-y-3">
            {tab === "announcements" && (
              <>
                {data.teacherAbsences.filter((item) => item.date >= dateKey()).map((item) => <Card key={`${item.name}-${item.date}`} className="flex items-start gap-3 p-4"><AlertTriangle aria-hidden="true" className="mt-0.5 shrink-0 text-[#913b3c]" size={18} /><span>Absence prévue de {item.name} — {item.date} {item.reason}</span></Card>)}
                {data.announcements.filter((item) => item.audience === "parents").map((item) => <AnnouncementCard key={item.id} item={item} />)}
                {data.events.map((item) => <Card key={item.id} className="flex items-center gap-3 p-4"><PartyPopper aria-hidden="true" className="text-[#913b3c]" size={18} /><span><strong>{item.title}</strong> — {item.date}</span></Card>)}
              </>
            )}
            {tab === "absences" && (
              data.absences.filter((item) => item.studentId === student.id).length
                ? data.absences.filter((item) => item.studentId === student.id).map((item) => <Card key={item.date} className="flex items-center gap-3 p-4"><CalendarDays aria-hidden="true" className="text-[#913b3c]" size={18} />Absence enregistrée le {item.date}</Card>)
                : <Card className="flex items-center gap-3 p-4"><Check aria-hidden="true" className="text-emerald-700" size={18} />Aucune absence enregistrée</Card>
            )}
            {tab === "payments" && (
              <>
                <PaymentRow label="Scolarité" amount={tuition} paid={student.tuitionPaid} />
                {student.bus && <PaymentRow label="Transport" amount={transportFee} paid={student.transportPaid} />}
                <p className="text-xs text-amber-900">Statuts fictifs à des fins de démonstration uniquement. Aucun paiement ne peut être effectué ici.</p>
              </>
            )}
            {tab === "gallery" && <Gallery data={data} />}
            {tab === "messages" && (
              <Card className="p-4">
                <MessageList messages={data.messages[`parent-${student.id}`] ?? []} />
                <form onSubmit={sendMessage} className="mt-3 flex gap-2">
                  <Field aria-label="Votre message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Votre message…" />
                  <Button type="submit">Envoyer</Button>
                </form>
              </Card>
            )}
          </div>
        </>
      )}
    </main>
  );
}

function AnnouncementCard({ item }: { item: SchoolAnnouncement }) {
  return <Card className="p-4"><strong>{item.title}</strong><p className="mt-1 text-sm text-[#7a5a5c]">{item.content}</p><small className="mt-2 block text-xs text-[#7a5a5c]">{item.author} · {item.date}</small></Card>;
}

function PaymentRow({ label, amount, paid }: { label: string; amount: number; paid: boolean }) {
  return <Card className="flex flex-wrap items-center justify-between gap-3 p-4"><strong>{label} · {money(amount)}</strong><span className={`rounded-full px-3 py-1 text-xs font-bold ${paid ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"}`}>{paid ? "Payé · démo" : "Impayé · démo"}</span></Card>;
}

function MessageList({ messages }: { messages: { id: number; author: string; message: string }[] }) {
  return (
    <div className="flex h-64 flex-col gap-2 overflow-auto rounded-xl bg-[#fff8ee] p-3">
      {messages.map((item) => <div key={item.id} className="max-w-[85%] self-start rounded-xl border border-[#f3d6b3] bg-white p-3"><strong className="block text-xs">{item.author}</strong><span className="text-sm">{item.message}</span></div>)}
      {!messages.length && <p className="text-sm text-[#7a5a5c]">Aucun message pour le moment.</p>}
    </div>
  );
}

function StaffDashboard({ data, notify }: { data: SchoolDemoData; notify: (message: string) => void }) {
  const [role, setRole] = useState<"director" | "teacher">("director");
  const [tab, setTab] = useState<StaffTab>("overview");
  const [message, setMessage] = useState("");
  const [thread, setThread] = useState("staff");
  const today = dateKey();
  const presentToday = data.absences.filter((item) => item.date === today);
  const unpaid = data.students.filter((item) => !item.tuitionPaid || (item.bus && !item.transportPaid));
  const availableSeats = data.classes.reduce((sum, item) => sum + item.capacity - item.enrolled, 0);
  const occupancy = Math.round(data.classes.reduce((sum, item) => sum + item.enrolled, 0) / data.classes.reduce((sum, item) => sum + item.capacity, 0) * 100);
  const expenses = data.expenses.reduce((sum, item) => sum + item.amount, 0);
  const expected = data.students.reduce((sum, item) => sum + tuition + (item.bus ? transportFee : 0), 0);
  const collected = data.students.reduce((sum, item) => sum + (item.tuitionPaid ? tuition : 0) + (item.bus && item.transportPaid ? transportFee : 0), 0);
  const tabs = staffTabs.filter((item) => role === "director" || !item.directorOnly);

  function setAttendance(studentId: number) {
    updateSchoolDemo((current) => {
      const exists = current.absences.some((item) => item.studentId === studentId && item.date === today);
      return {
        ...current,
        absences: exists
          ? current.absences.filter((item) => item.studentId !== studentId || item.date !== today)
          : [...current.absences, { studentId, date: today }],
      };
    });
  }

  function addAnnouncement(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") ?? "").trim();
    if (!title) return;
    const audience = role === "teacher" ? "staff" : String(form.get("audience") ?? "parents") as SchoolAnnouncement["audience"];
    updateSchoolDemo((current) => ({
      ...current,
      announcements: [{ id: Date.now(), audience, title, content: String(form.get("content") ?? "").trim(), author: role === "director" ? "Direction" : "Professeur", date: today }, ...current.announcements],
    }));
    event.currentTarget.reset();
    notify("Annonce publiée dans la maquette.");
  }

  function enrollStudent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const classIndex = Number(form.get("classIndex") ?? 0);
    const usesBus = form.get("bus") === "on";
    if (!name) return;
    let error = "";
    updateSchoolDemo((current) => {
      const target = current.classes[classIndex];
      if (!target || target.enrolled >= target.capacity) {
        error = "Cette classe est complète.";
        return current;
      }
      if (usesBus && current.bus.enrolled >= current.bus.capacity) {
        error = "Le transport scolaire est complet.";
        return current;
      }
      const next = structuredClone(current);
      next.classes[classIndex].enrolled += 1;
      if (usesBus) next.bus.enrolled += 1;
      next.students.push({ id: Date.now(), name, className: target.name, bus: usesBus, tuitionPaid: false, transportPaid: false });
      return next;
    });
    if (error) {
      notify(error);
      return;
    }
    event.currentTarget.reset();
    notify("Inscription ajoutée à la maquette.");
  }

  function convertLead(leadId: number) {
    updateSchoolDemo((current) => {
      const lead = current.leads.find((item) => item.id === leadId);
      if (!lead) return current;
      const next = structuredClone(current);
      const target = next.classes[lead.classIndex];
      if (!target || target.enrolled >= target.capacity) return current;
      target.enrolled += 1;
      next.students.push({ id: Date.now(), name: lead.name, className: target.name, bus: false, tuitionPaid: false, transportPaid: false });
      next.leads = next.leads.filter((item) => item.id !== leadId);
      return next;
    });
    notify("Prospect converti dans la maquette.");
  }

  function togglePayment(studentId: number, field: "tuitionPaid" | "transportPaid") {
    updateSchoolDemo((current) => ({
      ...current,
      students: current.students.map((item) => item.id === studentId ? { ...item, [field]: !item[field] } : item),
    }));
  }

  function addTeacherAbsence(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    updateSchoolDemo((current) => ({
      ...current,
      teacherAbsences: [...current.teacherAbsences, { name: String(form.get("teacher")), date: String(form.get("date")), reason: String(form.get("reason") ?? "") }],
    }));
    event.currentTarget.reset();
    notify("Absence annoncée dans la maquette.");
  }

  function addExpense(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const amount = Number(form.get("amount"));
    const label = String(form.get("label") ?? "").trim();
    if (!label || amount <= 0) return;
    updateSchoolDemo((current) => ({ ...current, expenses: [...current.expenses, { id: Date.now(), label, amount }] }));
    event.currentTarget.reset();
    notify("Charge ajoutée à la maquette.");
  }

  function addEvent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") ?? "").trim();
    if (!title) return;
    updateSchoolDemo((current) => ({ ...current, events: [...current.events, { id: Date.now(), title, date: String(form.get("date")), kind: String(form.get("kind")) }] }));
    event.currentTarget.reset();
    notify("Événement ajouté à la maquette.");
  }

  async function addPhotos(event: FormEvent<HTMLInputElement>) {
    const files = Array.from(event.currentTarget.files ?? []);
    try {
      const images = await Promise.all(files.filter((file) => file.type.startsWith("image/")).map(async (file) => ({
        id: Date.now() + Math.random(),
        title: file.name.replace(/\.[^.]+$/, ""),
        image: await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Format d’image non pris en charge."));
          reader.onerror = () => reject(reader.error ?? new Error("Lecture de l’image impossible."));
          reader.readAsDataURL(file);
        }),
      })));
      if (images.length) {
        updateSchoolDemo((current) => ({ ...current, photos: [...images, ...current.photos] }));
        notify("Photos ajoutées à l’album local.");
      }
    } catch (error) {
      console.error("Impossible d’ajouter les photos à l’album de démonstration.", error);
      notify("Impossible de lire une ou plusieurs images.");
    }
    event.currentTarget.value = "";
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) return;
    updateSchoolDemo((current) => ({
      ...current,
      messages: {
        ...current.messages,
        [thread]: [...(current.messages[thread] ?? []), { id: Date.now(), author: role === "director" ? "Direction" : "Professeur", message: message.trim() }],
      },
    }));
    setMessage("");
  }

  function progress(label: string, enrolled: number, capacity: number) {
    const percentage = Math.round(enrolled / capacity * 100);
    return (
      <div key={label} className="my-4">
        <div className="flex justify-between gap-4 text-sm"><strong>{label}</strong><span>{enrolled}/{capacity} · reste {capacity - enrolled} · {percentage}%</span></div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#f3d6b3]"><div className="h-full rounded-full bg-gradient-to-r from-[#fbb18a] to-[#fb885a]" style={{ width: `${percentage}%` }} /></div>
      </div>
    );
  }

  return (
    <main className="min-h-[80vh] md:grid md:grid-cols-[230px_minmax(0,1fr)]">
      <aside className="bg-[#432128] p-4 text-[#fce0bc] md:min-h-full">
        <DemoNotice />
        <label htmlFor="demo-role" className="sr-only">Profil de démonstration</label>
        <p className="mb-2 flex items-center gap-2 text-sm font-bold"><UsersRound aria-hidden="true" size={17} />Profils de démonstration</p>
        <select id="demo-role" value={role} onChange={(event) => { setRole(event.target.value as "director" | "teacher"); setTab("overview"); }} className="mb-3 min-h-11 w-full rounded-xl border border-white/30 bg-[#5b353a] px-3 text-sm text-white">
          <option value="director">Profil démo · Direction</option>
          <option value="teacher">Profil démo · Professeur</option>
        </select>
        <nav aria-label="Navigation du tableau de bord" className="flex gap-1 overflow-x-auto md:flex-col">
          {tabs.map((item) => {
            const TabIcon = item.icon;
            return <button key={item.id} type="button" onClick={() => setTab(item.id)} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition hover:bg-white/10 ${tab === item.id ? "bg-[#913b3c] text-white" : ""}`}><TabIcon aria-hidden="true" size={17} />{item.label}</button>;
          })}
        </nav>
      </aside>

      <section className="min-w-0 px-5 py-7 sm:px-8">
        {tab === "overview" && (
          <>
            <h1 className="font-serif text-3xl font-bold">Aperçu</h1>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <Metric label="Places libres" value={availableSeats} />
              <Metric label="Remplissage" value={`${occupancy}%`} />
              <Metric label="Absents aujourd’hui" value={presentToday.length} />
              {role === "director" && <Metric label="Impayés · démo" value={unpaid.length} />}
            </div>
            {role === "director" && <Card className="mt-5 p-5">{data.classes.map((item) => progress(item.name, item.enrolled, item.capacity))}{progress("Transport", data.bus.enrolled, data.bus.capacity)}</Card>}
          </>
        )}

        {tab === "absences" && (
          <>
            <h1 className="font-serif text-3xl font-bold">Absences élèves · aujourd’hui</h1>
            <Card className="mt-5 overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm"><thead><tr className="border-b border-[#f3d6b3]"><th className="p-3">Élève</th><th className="p-3">Classe</th><th className="p-3">Statut</th><th className="p-3">Action</th></tr></thead><tbody>{data.students.map((student) => {
              const absent = data.absences.some((item) => item.studentId === student.id && item.date === today);
              return <tr key={student.id} className="border-b border-[#f3d6b3] last:border-0"><td className="p-3">{student.name}</td><td className="p-3">{student.className}</td><td className="p-3"><StatusBadge negative={absent}>{absent ? "Absent" : "Présent"}</StatusBadge></td><td className="p-3"><Button variant="outline" onClick={() => setAttendance(student.id)}>{absent ? "Marquer présent" : "Marquer absent"}</Button></td></tr>;
            })}</tbody></table></Card>
            {role === "director" && <><h2 className="mt-8 font-serif text-2xl font-bold">Absences professeurs</h2><Card className="mt-4 p-5"><form onSubmit={addTeacherAbsence} className="grid gap-3 sm:grid-cols-2"><select name="teacher" className="min-h-11 rounded-xl border border-[#e8c9a8] bg-white px-3">{teachers.map((teacher) => <option key={teacher}>{teacher}</option>)}</select><Field name="date" type="date" defaultValue={today} required /><Field name="reason" placeholder="Motif (facultatif)" /><div className="sm:col-span-2"><Button type="submit">Annoncer aux parents</Button></div></form>{data.teacherAbsences.map((item, index) => <p key={`${item.name}-${item.date}-${index}`} className="mt-3 text-sm">• {item.name} — {item.date} {item.reason}</p>)}</Card></>}
          </>
        )}

        {tab === "announcements" && (
          <>
            <h1 className="font-serif text-3xl font-bold">Annonces</h1>
            <Card className="mt-5 p-5">
              <form onSubmit={addAnnouncement} className="grid gap-3">
                {role === "director" && <select name="audience" className="min-h-11 rounded-xl border border-[#e8c9a8] bg-white px-3"><option value="parents">Parents</option><option value="staff">Staff</option><option value="public">Site public</option></select>}
                <Field name="title" placeholder="Titre" required />
                <textarea name="content" rows={3} placeholder="Message…" className="rounded-xl border border-[#e8c9a8] bg-white p-3" />
                <div><Button type="submit">Publier</Button></div>
              </form>
            </Card>
            <div className="mt-4 space-y-3">{data.announcements.filter((item) => role === "director" || item.audience === "staff").map((item) => <Card key={item.id} className="p-4"><StatusBadge>{item.audience}</StatusBadge><strong className="ml-2">{item.title}</strong><p className="mt-2 text-sm">{item.content}</p><small className="text-xs text-[#7a5a5c]">{item.author} · {item.date}</small>{role === "director" && <button className="ml-3 text-sm font-bold text-[#913b3c] underline" onClick={() => updateSchoolDemo((current) => ({ ...current, announcements: current.announcements.filter((announcement) => announcement.id !== item.id) }))}>Supprimer</button>}</Card>)}</div>
          </>
        )}

        {tab === "enrollment" && role === "director" && (
          <>
            <h1 className="font-serif text-3xl font-bold">Inscriptions et capacités</h1>
            <Card className="mt-5 p-5"><h2 className="font-serif text-xl font-bold">Places en classe</h2>{data.classes.map((item) => progress(item.name, item.enrolled, item.capacity))}<h2 className="mt-6 font-serif text-xl font-bold">Transport scolaire</h2>{progress("Bus", data.bus.enrolled, data.bus.capacity)}</Card>
            <Card className="mt-4 p-5"><h2 className="font-serif text-xl font-bold">Nouvelle inscription · démo</h2><form onSubmit={enrollStudent} className="mt-3 grid gap-3 sm:grid-cols-2"><Field name="name" placeholder="Nom de l’élève fictif" required /><select name="classIndex" className="min-h-11 rounded-xl border border-[#e8c9a8] bg-white px-3">{data.classes.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}</select><label className="flex items-center gap-2 text-sm"><input name="bus" type="checkbox" className="size-4 accent-[#fb885a]" />Transport scolaire</label><div><Button type="submit">Inscrire</Button></div></form></Card>
            <Card className="mt-4 p-5"><h2 className="font-serif text-xl font-bold">Prospects du site · démo</h2>{data.leads.length ? data.leads.map((lead) => <div key={lead.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f3d6b3] py-3 text-sm last:border-0"><span>{lead.name} · {lead.phone} · {data.classes[lead.classIndex]?.name}</span><Button onClick={() => convertLead(lead.id)}>Inscrire</Button></div>) : <p className="mt-2 text-sm text-[#7a5a5c]">Aucun prospect pour le moment.</p>}</Card>
          </>
        )}

        {tab === "finances" && role === "director" && (
          <>
            <h1 className="font-serif text-3xl font-bold">Finances · maquette</h1>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"><Metric label="Attendu · démo" value={money(expected)} /><Metric label="Encaissé · démo" value={money(collected)} /><Metric label="Charges · démo" value={money(expenses)} /><Metric label="Solde · démo" value={money(collected - expenses)} /></div>
            <Card className="mt-5 p-5"><h2 className="font-serif text-xl font-bold">Déclarer une charge fictive</h2><form onSubmit={addExpense} className="mt-3 grid gap-3 sm:grid-cols-[1fr_180px_auto]"><Field name="label" placeholder="Libellé" required /><Field name="amount" type="number" min="1" placeholder="Montant (DH)" required /><Button type="submit">Ajouter</Button></form><ul className="mt-4 space-y-2">{data.expenses.map((item) => <li key={item.id} className="text-sm">• {item.label} — {money(item.amount)}</li>)}</ul></Card>
            <h2 className="mt-7 font-serif text-xl font-bold">Statuts fictifs des paiements</h2>
            <Card className="mt-3 overflow-x-auto"><table className="w-full min-w-[560px] text-left text-sm"><thead><tr className="border-b border-[#f3d6b3]"><th className="p-3">Élève</th><th className="p-3">Scolarité</th><th className="p-3">Transport</th></tr></thead><tbody>{data.students.map((student) => <tr key={student.id} className="border-b border-[#f3d6b3] last:border-0"><td className="p-3">{student.name}</td><td className="p-3"><button onClick={() => togglePayment(student.id, "tuitionPaid")}><StatusBadge negative={!student.tuitionPaid}>{student.tuitionPaid ? "Payé · démo" : "Impayé · démo"}</StatusBadge></button></td><td className="p-3">{student.bus ? <button onClick={() => togglePayment(student.id, "transportPaid")}><StatusBadge negative={!student.transportPaid}>{student.transportPaid ? "Payé · démo" : "Impayé · démo"}</StatusBadge></button> : "—"}</td></tr>)}</tbody></table></Card>
          </>
        )}

        {tab === "events" && (
          <>
            <h1 className="font-serif text-3xl font-bold">Parascolaire et fêtes</h1>
            {role === "director" && <Card className="mt-5 p-5"><form onSubmit={addEvent} className="grid gap-3 sm:grid-cols-3"><Field name="title" placeholder="Titre" required /><Field name="date" type="date" required /><select name="kind" className="min-h-11 rounded-xl border border-[#e8c9a8] bg-white px-3"><option>Parascolaire</option><option>Fête</option></select><div className="sm:col-span-3"><Button type="submit">Ajouter</Button></div></form></Card>}
            <div className="mt-4 space-y-3">{data.events.map((item) => <Card key={item.id} className="p-4"><StatusBadge>{item.kind}</StatusBadge><strong className="ml-2">{item.title}</strong><span className="ml-3 text-sm">{item.date}</span></Card>)}</div>
          </>
        )}

        {tab === "gallery" && (
          <>
            <h1 className="font-serif text-3xl font-bold">Album photos</h1>
            {role === "director" && <label className="mt-5 inline-flex cursor-pointer rounded-full bg-[#fb885a] px-5 py-3 text-sm font-bold text-white hover:bg-[#e9784e]">＋ Ajouter des photos<input type="file" accept="image/*" multiple hidden onChange={(event) => { void addPhotos(event); }} /></label>}
            <div className="mt-5"><Gallery data={data} /></div>
          </>
        )}

        {tab === "messages" && (
          <>
            <h1 className="font-serif text-3xl font-bold">Messages · maquette</h1>
            <div className="mt-4 flex flex-wrap gap-2"><Button variant={thread === "staff" ? "primary" : "outline"} onClick={() => setThread("staff")}>👥 Équipe</Button>{role === "director" && data.students.map((student) => <Button key={student.id} variant={thread === `parent-${student.id}` ? "primary" : "outline"} onClick={() => setThread(`parent-${student.id}`)}>👪 {student.name}</Button>)}</div>
            <Card className="mt-4 p-4"><MessageList messages={data.messages[thread] ?? []} /><form onSubmit={sendMessage} className="mt-3 flex gap-2"><Field aria-label="Votre message" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Votre message…" /><Button type="submit">Envoyer</Button></form></Card>
          </>
        )}
      </section>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: React.ReactNode }) {
  return <Card className="p-5"><span className="text-sm text-[#7a5a5c]">{label}</span><strong className="mt-2 block font-serif text-3xl font-extrabold text-[#913b3c]">{value}</strong></Card>;
}

function StatusBadge({ children, negative = false }: { children: React.ReactNode; negative?: boolean }) {
  const StatusIcon = negative ? CircleX : Check;
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${negative ? "bg-[#913b3c]/10 text-[#913b3c]" : "bg-[#fce0bc] text-[#432128]"}`}><StatusIcon aria-hidden="true" size={14} />{children}</span>;
}

export function OakridgeSite() {
  const data = useSchoolDemo();
  const view = useCurrentView();
  const [toast, setToast] = useState("");

  function notify(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  return (
    <div className="min-h-screen bg-[#fff8ee] text-[#432128]">
      <SchoolHeader view={view} />
      {view === "public" && <PublicHome data={data} notify={notify} />}
      {view === "parents" && <ParentPortal data={data} notify={notify} />}
      {view === "staff" && <StaffDashboard data={data} notify={notify} />}
      {toast && <div role="status" className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#432128] px-5 py-3 text-sm font-semibold text-[#fce0bc] shadow-lg">{toast}</div>}
    </div>
  );
}
