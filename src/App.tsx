import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import { COURSES, Course } from './data/courses';
import { CourseModal } from './components/CourseModal';
import { sendContactMessage, SUPPORT_EMAIL } from './services/emailService';

const HERO_IMAGE = '/src/assets/images/skillbridge_hero_workspace_1797350584288.jpg';
const ABOUT_IMAGE = '/src/assets/images/skillbridge_collaborative_learning_1797350585342.jpg';

const RESOURCES = [
  {
    index: '01',
    title: 'Study Guides',
    description: 'Structured summaries that organize core definitions and syntax.',
  },
  {
    index: '02',
    title: 'Practice Projects',
    description: 'Small real-world exercises designed to reinforce every module.',
  },
  {
    index: '03',
    title: 'Visual Explanations',
    description: 'Step-by-step code walkthroughs showing how concepts fit together.',
  },
  {
    index: '04',
    title: 'Coding Drills',
    description: 'Focused problem-solving prompts to build fluency and confidence.',
  },
  {
    index: '05',
    title: 'Career Readiness',
    description: 'Practical portfolio habits to prepare for technical interviews.',
  },
];

const PILLARS = [
  {
    index: '01',
    title: 'Beginner-friendly structure',
    description: 'Start from clear fundamentals and progress step by step without jargon.',
  },
  {
    index: '02',
    title: 'Practice-led lessons',
    description: 'Every lesson pairs a concise explanation with runnable code and an exercise.',
  },
  {
    index: '03',
    title: 'Learn at your own pace',
    description: 'Pick a track, receive your direct course link by email, and return anytime.',
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [levelFilter, setLevelFilter] = useState<'All' | 'Beginner' | 'Intermediate'>('All');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [modalMode, setModalMode] = useState<'register' | 'lessons'>('register');

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [aboutImgFailed, setAboutImgFailed] = useState(false);

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSending, setContactSending] = useState(false);
  const [contactStatus, setContactStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    const requestedCourse = new URLSearchParams(window.location.search).get('course');
    if (requestedCourse) {
      const normalized = requestedCourse.trim().toLowerCase();
      const matched = COURSES.find(
        (c) =>
          c.title.toLowerCase() === normalized ||
          c.id.toLowerCase() === normalized
      );
      if (matched) {
        setActiveCourse(matched);
        setModalMode('lessons');
      }
    }
  }, []);

  const filteredCourses = useMemo(() => {
    if (levelFilter === 'All') return COURSES;
    return COURSES.filter((course) => course.level === levelFilter);
  }, [levelFilter]);

  function openCourseModal(course: Course, mode: 'register' | 'lessons' = 'register') {
    setActiveCourse(course);
    setModalMode(mode);
  }

  async function handleContactSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setContactSending(true);
    setContactStatus(null);

    try {
      await sendContactMessage({
        name: contactName,
        email: contactEmail,
        subject: contactSubject,
        message: contactMessage,
      });
      setContactStatus({
        type: 'success',
        text: 'Thanks! Your message has been sent. Please check your inbox or Spam folder for replies.',
      });
      setContactName('');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
    } catch (err) {
      const text =
        err instanceof Error && err.message
          ? err.message
          : 'Message could not be sent. Please try again.';
      setContactStatus({ type: 'error', text });
    } finally {
      setContactSending(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          <a
            href="#top"
            className="text-xl font-extrabold tracking-tight text-slate-950 whitespace-nowrap shrink-0"
          >
            SkillBridge
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
          >
            <a
              href="#about"
              className="transition-colors hover:text-slate-950 whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#courses"
              className="transition-colors hover:text-slate-950 whitespace-nowrap shrink-0"
            >
              Courses
            </a>
            <a
              href="#resources"
              className="transition-colors hover:text-slate-950 whitespace-nowrap shrink-0"
            >
              Resources
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-slate-950 whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#courses"
              className="hidden rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 md:inline-flex whitespace-nowrap shrink-0"
            >
              Explore Courses
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>
                About
              </a>
              <a href="#courses" onClick={() => setMobileMenuOpen(false)}>
                Courses
              </a>
              <a href="#resources" onClick={() => setMobileMenuOpen(false)}>
                Resources
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        <section className="border-b border-slate-100 bg-slate-50/60 py-16 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-stretch gap-12 px-6 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold text-indigo-700">
                Practical technology tracks
              </p>
              <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-950 text-balance sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
                Learn practical skills and build with confidence.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                SkillBridge gives students structured, beginner-friendly paths across web
                development, Python, Java, AI, data science, and cloud computing—with course
                links sent straight to your inbox.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#courses"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 whitespace-nowrap shrink-0"
                >
                  Browse Courses
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  How it works
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-slate-200 pt-6">
                <div>
                  <p className="font-display text-2xl font-bold tabular-nums text-slate-950">6</p>
                  <p className="mt-0.5 text-xs text-slate-600">Core skill tracks</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold tabular-nums text-slate-950">30</p>
                  <p className="mt-0.5 text-xs text-slate-600">Guided lessons</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold tabular-nums text-slate-950">
                    100%
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600">Self-paced access</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Student studying code on a clean desk next to a bright window"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-72 w-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="flex h-72 w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-indigo-50 p-8 text-center lg:h-full">
                    <p className="font-display text-lg font-bold text-slate-900">
                      Structured learning workspace
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Guided lessons, runnable code snippets, and practical exercises.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-20">
          <div className="mx-auto grid max-w-6xl items-stretch gap-12 px-6 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                {!aboutImgFailed ? (
                  <img
                    src={ABOUT_IMAGE}
                    alt="Students collaborating on laptops in a bright modern learning studio"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImgFailed(true)}
                    className="h-64 w-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="flex h-64 w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center lg:h-full">
                    <p className="font-display text-lg font-bold text-slate-900">
                      Built for focused learners
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-7">
              <p className="text-sm font-semibold text-indigo-700">About SkillBridge</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl">
                A direct bridge between curiosity and real capability.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                SkillBridge is designed to help students move from wondering where to start to
                writing real code and building small projects. Every track pairs clear prose
                with readable examples and an immediate practice exercise.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Choose a course, enter the learner email address where the access link should
                arrive, and open the interactive lesson path whenever you are ready.
              </p>

              <div className="mt-8 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
                <div className="text-sm font-medium text-slate-800">
                  Learn at your own pace
                </div>
                <div className="text-sm font-medium text-slate-800">
                  Build practical mini projects
                </div>
                <div className="text-sm font-medium text-slate-800">
                  Explore six technology paths
                </div>
                <div className="text-sm font-medium text-slate-800">
                  Direct email link delivery
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="courses" className="border-y border-slate-200/80 bg-slate-50/70 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-sm font-semibold text-indigo-700">Explore & Learn</p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl">
                  Find a skill track that moves you forward.
                </h2>
                <p className="mt-3 text-base text-slate-600">
                  Register with any recipient email to receive the course contents and access link
                  directly in your inbox.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter courses by level"
                className="inline-flex w-fit items-center gap-1 rounded-xl border border-slate-200 bg-white p-1"
              >
                {(['All', 'Beginner', 'Intermediate'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={levelFilter === tab}
                    onClick={() => setLevelFilter(tab)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      levelFilter === tab
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {tab === 'All' ? 'All Tracks' : tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course, idx) => (
                <article
                  key={course.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-indigo-300"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                      <span className="font-mono tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>
                        {course.duration} · {course.level} · {course.lessonCount} lessons
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-950">
                      {course.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {course.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => openCourseModal(course, 'register')}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 whitespace-nowrap shrink-0"
                    >
                      Email Course Link
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="resources" className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-indigo-700">Learning Resources</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl">
                Consistent tools for steady progress.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {RESOURCES.map((resource) => (
                <div
                  key={resource.index}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <p className="font-mono text-xs font-medium tabular-nums text-indigo-700">
                    {resource.index}
                  </p>
                  <h3 className="mt-3 text-base font-bold text-slate-950">{resource.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {resource.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 grid gap-6 border-t border-slate-200 pt-14 md:grid-cols-3">
              {PILLARS.map((pillar) => (
                <div key={pillar.index}>
                  <p className="font-mono text-xs font-medium tabular-nums text-slate-500">
                    {pillar.index}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-slate-950">{pillar.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-slate-200/80 bg-slate-50/70 py-20">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-indigo-700">Get in Touch</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 text-balance sm:text-4xl">
                Have a question about a course?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Share feedback, suggest a new topic, or ask a question using the form. Inquiries
                submitted here go directly to the SkillBridge team.
              </p>

              <div className="mt-6 flex items-center gap-2.5 text-sm font-medium text-slate-800">
                <Mail className="h-4 w-4 text-indigo-600" />
                <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-indigo-700">
                  {SUPPORT_EMAIL}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Your email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@gmail.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    placeholder="What is your message about?"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Ask a question or share feedback..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={contactSending}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  {contactSending ? 'Sending...' : 'Send Message'}
                  {!contactSending && <ArrowRight className="h-4 w-4" />}
                </button>

                {contactStatus && (
                  <div
                    role={contactStatus.type === 'error' ? 'alert' : 'status'}
                    className={`flex items-start gap-2 rounded-xl border p-3.5 text-sm ${
                      contactStatus.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-red-200 bg-red-50 text-red-900'
                    }`}
                  >
                    {contactStatus.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                    )}
                    <span>{contactStatus.text}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 text-sm text-slate-600 sm:flex-row sm:items-center">
          <div>
            <span className="font-display font-bold text-slate-950">SkillBridge</span>
            <span className="mx-2 text-slate-300">·</span>
            <span>Learn Skills. Build Your Future.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-slate-950">
              About
            </a>
            <a href="#courses" className="hover:text-slate-950">
              Courses
            </a>
            <a href="#resources" className="hover:text-slate-950">
              Resources
            </a>
            <a href="#contact" className="hover:text-slate-950">
              Contact
            </a>
          </div>
        </div>
      </footer>

      <CourseModal
        course={activeCourse}
        initialMode={modalMode}
        onClose={() => setActiveCourse(null)}
      />
    </div>
  );
}
