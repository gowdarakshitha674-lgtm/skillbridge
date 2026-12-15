import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  X,
} from 'lucide-react';
import { Course } from '../data/courses';
import { sendCourseAccessEmail } from '../services/emailService';

interface CourseModalProps {
  course: Course | null;
  initialMode: 'register' | 'lessons';
  onClose: () => void;
}

export function CourseModal({ course, initialMode, onClose }: CourseModalProps) {
  const [mode, setMode] = useState<'register' | 'lessons'>(initialMode);
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailMessage, setEmailMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [sentRecipient, setSentRecipient] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setErrorMessage(null);
    setSentRecipient(null);
    if (course) {
      setEmailSubject(`SkillBridge Course Access: ${course.title}`);
      setEmailMessage(
        `Hi! Here is your access link to open ${course.title}.`
      );
    }
  }, [course, initialMode]);

  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [course, onClose]);

  if (!course) return null;

  async function handleRegistrationSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!course) return;

    setSubmitting(true);
    setErrorMessage(null);
    setSentRecipient(null);

    try {
      const result = await sendCourseAccessEmail({
        name: studentName,
        email: studentEmail,
        subject: emailSubject,
        message: emailMessage,
        course,
      });
      setSentRecipient(result.recipientEmail);
      setStudentName('');
      setStudentEmail('');
    } catch (err) {
      const message =
        err instanceof Error && err.message
          ? err.message
          : 'Could not send course access email. Please verify the address and try again.';
      setErrorMessage(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          <X className="h-4 w-4" />
        </button>

        {mode === 'register' ? (
          <div>
            <p className="text-xs font-semibold tracking-wide text-indigo-700">
              Course Registration
            </p>
            <h3
              id="course-modal-title"
              className="mt-1 pr-10 text-2xl font-bold tracking-tight text-slate-900"
            >
              Register for {course.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Fill in your name, recipient email, subject, and message below to send the{' '}
              {course.title} access link.
            </p>

            <form onSubmit={handleRegistrationSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Name
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter full name"
                    autoComplete="name"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="student-email"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Recipient email address
                  </label>
                  <input
                    id="student-email"
                    type="email"
                    required
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    placeholder="learner@gmail.com"
                    autoComplete="email"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email-subject"
                  className="block text-sm font-medium text-slate-800"
                >
                  Subject
                </label>
                <input
                  id="email-subject"
                  type="text"
                  required
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  placeholder="Email subject"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="email-message"
                  className="block text-sm font-medium text-slate-800"
                >
                  Message
                </label>
                <textarea
                  id="email-message"
                  rows={3}
                  required
                  value={emailMessage}
                  onChange={(e) => setEmailMessage(e.target.value)}
                  placeholder="Write a message to include in the email..."
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-indigo-600 focus:outline-none"
                />
              </div>

              <p className="text-xs text-slate-500">
                Note: The delivered email may appear in the recipient&apos;s Spam or Junk folder.
              </p>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  {submitting ? 'Sending access email...' : 'Send course access link'}
                  {!submitting && <ArrowRight className="h-4 w-4" />}
                </button>
              </div>
            </form>

            {sentRecipient && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      Email sent to {sentRecipient}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-800">
                      It may appear in the Spam or Junk folder. Please ask the recipient to check
                      Spam if they do not see it in their main inbox.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                <div>
                  <p className="font-semibold">Email delivery failed</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-red-800">{errorMessage}</p>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div>
            <p className="text-xs font-semibold tracking-wide text-indigo-700">
              Your Learning Space
            </p>
            <h3
              id="course-modal-title"
              className="mt-1 pr-10 text-2xl font-bold tracking-tight text-slate-900"
            >
              {course.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Follow the {course.lessonCount} lessons in sequence and complete each short exercise.
            </p>

            <div className="mt-6 space-y-4">
              {course.lessons.map((lesson) => (
                <article
                  key={lesson.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <h4 className="text-base font-semibold text-slate-900">{lesson.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {lesson.explanation}
                  </p>
                  <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-3.5 font-mono text-xs leading-relaxed text-slate-100">
                    <code>{lesson.code}</code>
                  </pre>
                  <p className="mt-3 rounded-lg border border-indigo-100 bg-indigo-50/70 px-3 py-2 text-xs font-medium text-indigo-950">
                    Try it: {lesson.exercise}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Back to courses
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
