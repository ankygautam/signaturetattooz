import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { submitPublicInquiry } from "@/firebase/submissions";
import { fadeUp, revealCard, stagger, viewport } from "@/lib/motion";

const schoolLeadImage =
  "https://images.unsplash.com/photo-1542727365-19732a80dcfd?auto=format&fit=crop&w=1400&q=80";

const studentShots = [
  {
    title: "Apprentice Practice",
    image:
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Studio Observation",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Creative Discipline",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
];

const courses = [
  {
    title: "Foundation Course",
    duration: "1 Month",
    level: "Beginner",
    summary: "Hygiene, stencil prep, machine basics, line work, and practice skin drills.",
  },
  {
    title: "Complete Artist Program",
    duration: "3 Months",
    level: "All Levels",
    summary: "Full studio track covering shading, realism, live skin guidance, and client workflow.",
  },
  {
    title: "Realism & Upskilling",
    duration: "30 Days",
    level: "Intermediate",
    summary: "Focused mentorship on portrait realism, smooth gradients, and needle control.",
  },
];

const modules = [
  {
    title: "Shading Control",
    description: "Depth, tone building, hand speed, and clean transitions.",
  },
  {
    title: "Portrait Realism",
    description: "Facial structure, value mapping, and long-term clarity on skin.",
  },
  {
    title: "Line & Needle Discipline",
    description: "Consistent line weight, skin stretch, and hand angle.",
  },
  {
    title: "Stencil Placement",
    description: "Body flow, symmetry, and readable composition.",
  },
  {
    title: "Machine Knowledge",
    description: "Setup, voltage feel, cartridges, and troubleshooting.",
  },
  {
    title: "Professional Practice",
    description: "Hygiene, safe workflow, and client handling.",
  },
];

const learningJourneyStages = [
  {
    stage: "Stage 01",
    heading: "Stencil Prep & Placement",
    image:
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=1200&q=80",
    text: "Design sizing, symmetry, and clean application following body flow.",
  },
  {
    stage: "Stage 02",
    heading: "Practice Skin Drills",
    image:
      "https://images.unsplash.com/photo-1542727365-19732a80dcfd?auto=format&fit=crop&w=1400&q=80",
    text: "Line control, shading consistency, and hand stability before live work.",
  },
  {
    stage: "Stage 03",
    heading: "Live Tattoo Execution",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80",
    text: "Guided real-skin sessions under studio hygiene and safety standards.",
  },
] as const;

const faqs = [
  {
    q: "Is equipment provided during training?",
    a: "Yes. Practice skins, inks, and basic studio setup are provided for in-studio sessions.",
  },
  {
    q: "Do I need drawing experience?",
    a: "Helpful, not required. Complete beginners start from fundamentals in the Foundation or 3-Month track.",
  },
  {
    q: "Do I get a certificate?",
    a: "Yes, after completing the practical assessment and hygiene checklist.",
  },
  {
    q: "Are installment / batch options flexible?",
    a: "Yes. Reach out on WhatsApp or the enquiry form for upcoming batch dates and fee plans.",
  },
];

export function TattooSchool() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    experienceLevel: "",
    learningGoal: "",
    message: "",
    website: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const selectCourse = (courseTitle: string) => {
    setForm((current) => ({ ...current, learningGoal: courseTitle }));
    document.getElementById("school-enquiry")?.scrollIntoView({ behavior: "smooth" });
  };

  const whatsappText = encodeURIComponent(
    `Hi Signature Tattooz, I want details about Tattoo School${
      form.learningGoal ? ` (${form.learningGoal})` : ""
    }${form.experienceLevel ? ` — Level: ${form.experienceLevel}` : ""}.`,
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setSuccess(null);
    setError(null);

    try {
      await submitPublicInquiry({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        placement: "Tattoo School",
        tattooIdea: form.learningGoal.trim(),
        budget: form.experienceLevel.trim(),
        message: form.message.trim(),
        website: form.website.trim(),
      });

      setSuccess("Enquiry sent. We'll reach out shortly.");
      setForm({
        name: "",
        email: "",
        phone: "",
        experienceLevel: "",
        learningGoal: "",
        message: "",
        website: "",
      });
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "Could not send enquiry. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="tattoo-school" className="section-surface surface-sand relative py-20 sm:py-24">
      <div className="section-shell space-y-14 sm:space-y-16">
        {/* Hero */}
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="space-y-6">
            <SectionHeader
              eyebrow="Tattoo School"
              title="Hands-On Studio Training."
              description="Learn hygiene, machine control, stencil placement, and real-skin tattooing inside a working studio."
              headingTag="h1"
            />

            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                onClick={() =>
                  document.getElementById("school-enquiry")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Book Free Orientation
              </Button>
              <a
                href={`https://wa.me/919878228917?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="theme-light-ink inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-3 text-sm font-medium transition hover:bg-black/5"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={fadeUp(0.08)}
              className="noise-mask relative overflow-hidden border border-white/10 sm:col-span-2"
            >
              <img
                src={schoolLeadImage}
                alt="Tattoo machine and studio practice"
                className="h-[18rem] w-full object-cover sm:h-[24rem]"
              />
              <div className="theme-image-overlay absolute inset-0" />
            </motion.div>

            {studentShots.map((student, index) => (
              <motion.div
                key={student.title}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                variants={fadeUp(0.12 + index * 0.04)}
                className="noise-mask relative overflow-hidden border border-white/10"
              >
                <img
                  src={student.image}
                  alt={student.title}
                  className="h-[13rem] w-full object-cover sm:h-[16rem]"
                />
                <div className="theme-image-overlay-soft absolute inset-0" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-display text-2xl uppercase leading-none text-bone">
                    {student.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Course Tracks */}
        <div className="space-y-6">
          <SectionHeader eyebrow="Courses" title="Pick Your Track" />

          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid gap-5 md:grid-cols-3"
          >
            {courses.map((course) => (
              <motion.article
                key={course.title}
                variants={revealCard}
                className="theme-paper-panel flex flex-col justify-between rounded-[2rem] border p-6"
              >
                <div className="space-y-3">
                  <div className="theme-light-ink flex flex-wrap gap-2 text-[0.68rem] uppercase tracking-[0.18em]">
                    <span className="rounded-full border border-black/20 bg-black/[0.04] px-3 py-1 font-medium">
                      {course.duration}
                    </span>
                    <span className="theme-light-muted rounded-full border border-black/15 px-3 py-1 font-medium">
                      {course.level}
                    </span>
                  </div>
                  <h3 className="theme-light-ink font-display text-3xl uppercase leading-none">
                    {course.title}
                  </h3>
                  <p className="theme-light-muted text-sm leading-6">{course.summary}</p>
                </div>

                <Button
                  className="mt-6 w-full"
                  onClick={() => selectCourse(course.title)}
                >
                  Enquire
                </Button>
              </motion.article>
            ))}
          </motion.div>
        </div>

        {/* Learning Journey */}
        <div className="space-y-8">
          <SectionHeader
            eyebrow="Learning journey"
            title="From Stencil to Skin"
            align="center"
          />

          <motion.div
            variants={stagger(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid gap-5 sm:gap-6 xl:grid-cols-3"
          >
            {learningJourneyStages.map((stage) => (
              <motion.article
                key={stage.heading}
                variants={revealCard}
                className="theme-paper-panel group overflow-hidden rounded-[2rem] border transition duration-300 hover:-translate-y-1"
              >
                <div className="relative h-[16rem] overflow-hidden sm:h-[20rem]">
                  <img
                    src={stage.image}
                    alt={stage.heading}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="theme-image-overlay-soft absolute inset-0" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-[0.62rem] uppercase tracking-[0.22em] text-white/90 backdrop-blur-sm">
                    {stage.stage}
                  </span>
                </div>

                <div className="space-y-2 p-5 sm:p-6">
                  <h3 className="theme-light-ink font-display text-[2rem] uppercase leading-[0.95]">
                    {stage.heading}
                  </h3>
                  <p className="theme-light-muted text-sm leading-6">{stage.text}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>

        {/* Modules */}
        <div className="space-y-6">
          <SectionHeader eyebrow="Curriculum" title="What You Learn" />

          <motion.div
            variants={stagger(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {modules.map((module) => (
              <motion.article key={module.title} variants={revealCard} className="panel p-5">
                <h4 className="theme-light-ink font-display text-2xl uppercase leading-none sm:text-3xl">
                  {module.title}
                </h4>
                <p className="theme-light-muted mt-2 text-sm leading-6">{module.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>

        {/* Quick FAQ */}
        <div className="space-y-6">
          <SectionHeader eyebrow="FAQ" title="Quick Answers" />
          <div className="grid gap-4 md:grid-cols-2">
            {faqs.map((item) => (
              <div key={item.q} className="theme-paper-panel rounded-[1.5rem] border p-5">
                <h4 className="theme-light-ink font-medium">{item.q}</h4>
                <p className="theme-light-muted mt-2 text-sm leading-6">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Enquiry */}
        <div id="school-enquiry" className="space-y-8">
          <SectionHeader
            eyebrow="Enquiry"
            title="Ask About Batches & Fees"
            align="center"
          />

          <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={fadeUp(0.06)}
              className="theme-paper-panel flex flex-col justify-between gap-6 rounded-[2rem] border p-6 sm:p-8"
            >
              <div className="space-y-4">
                <p className="eyebrow">Direct contact</p>
                <h3 className="theme-light-ink font-display text-4xl uppercase leading-[0.92]">
                  Book a Studio Visit.
                </h3>
              </div>

              <div className="grid gap-3">
                {[
                  {
                    icon: Phone,
                    label: "Call",
                    value: "+91 98782 28917",
                    href: "tel:+919878228917",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "signaturetattooz@gmail.com",
                    href: "mailto:signaturetattooz@gmail.com",
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="panel flex items-start gap-4 p-4 transition hover:-translate-y-0.5"
                  >
                    <item.icon className="mt-1 h-5 w-5 text-accentMuted" />
                    <div>
                      <p className="meta-label">{item.label}</p>
                      <p className="theme-light-link mt-1 text-sm">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.form
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={fadeUp(0.1)}
              className="panel grid gap-4 rounded-[2rem] p-5 md:grid-cols-2 sm:p-8"
              onSubmit={(event) => void handleSubmit(event)}
            >
              <input
                className="input-shell"
                placeholder="Full Name"
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                required
              />
              <input
                className="input-shell"
                placeholder="Email Address"
                type="email"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                required
              />
              <input
                className="input-shell"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                required
              />
              <select
                className="input-shell"
                value={form.experienceLevel}
                onChange={(event) =>
                  setForm((current) => ({ ...current, experienceLevel: event.target.value }))
                }
                required
              >
                <option value="">Current Level</option>
                <option value="Complete Beginner">Complete Beginner</option>
                <option value="Can Sketch / Draw">Can Sketch / Draw</option>
                <option value="Already Tattooing">Already Tattooing</option>
                <option value="Looking for Upskilling">Looking for Upskilling</option>
              </select>
              <input
                className="input-shell md:col-span-2"
                placeholder="Course or Learning Goal"
                value={form.learningGoal}
                onChange={(event) =>
                  setForm((current) => ({ ...current, learningGoal: event.target.value }))
                }
                required
              />
              <textarea
                className="input-shell min-h-[8rem] md:col-span-2"
                placeholder="Questions or preferred batch timing (optional)"
                value={form.message}
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
              />
              <input
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                placeholder="Website"
                value={form.website}
                onChange={(event) => setForm((current) => ({ ...current, website: event.target.value }))}
              />
              {error ? (
                <div className="theme-light-ink md:col-span-2 rounded-[1.25rem] border border-accent/40 bg-accent/10 px-4 py-3 text-sm">
                  {error}
                </div>
              ) : null}
              {success ? (
                <div className="theme-light-ink md:col-span-2 rounded-[1.25rem] border border-accentMuted/30 bg-accentMuted/10 px-4 py-3 text-sm">
                  {success}
                </div>
              ) : null}
              <div className="flex flex-wrap gap-3 md:col-span-2">
                <Button type="submit" size="lg" className="w-full min-w-[12rem] sm:w-auto" disabled={submitting}>
                  {submitting ? "Sending..." : "Send Enquiry"}
                </Button>
                <a
                  href={`https://wa.me/919878228917?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="theme-light-ink inline-flex w-full items-center justify-center gap-2 rounded-full border border-black/15 px-6 py-3 text-sm font-medium transition hover:bg-black/5 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
