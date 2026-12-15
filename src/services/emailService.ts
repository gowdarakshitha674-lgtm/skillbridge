import emailjs from '@emailjs/browser';
import { Course } from '../data/courses';

const EMAILJS_PUBLIC_KEY = 'wR1zgsYZCXQc3lpbZ';
const EMAILJS_SERVICE_ID = 'service_uy9ga15';
const EMAILJS_TEMPLATE_ID = 'template_yxtduuu';
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/moewwpqn';
const FALLBACK_PUBLIC_SITE_URL = 'https://playful-liger-674481.netlify.app/';
export const SUPPORT_EMAIL = 'gowdarakshitha674@gmail.com';

export interface CourseAccessPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  course: Course;
}

export interface CourseAccessResult {
  courseLink: string;
  recipientEmail: string;
}

export function getSafePublicCourseUrl(courseTitle: string): string {
  let baseOrigin = FALLBACK_PUBLIC_SITE_URL;

  if (typeof window !== 'undefined' && window.location.protocol.startsWith('http')) {
    const { protocol, host } = window.location;
    if (!host.startsWith('ais-dev-') && !host.startsWith('ais-pre-')) {
      baseOrigin = `${protocol}//${host}`;
    }
  }

  const url = new URL('/', baseOrigin);
  url.searchParams.set('course', courseTitle);
  return url.toString();
}

export async function sendCourseAccessEmail({
  name,
  email,
  subject,
  message,
  course,
}: CourseAccessPayload): Promise<CourseAccessResult> {
  const recipientEmail = email.trim();
  const studentName = name.trim();
  const cleanSubject = subject.trim();
  const cleanMessage = message.trim();
  const courseLink = getSafePublicCourseUrl(course.title);

  // Send only the user's message and the course link (never dump lesson contents into the email).
  await emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    {
      to_email: recipientEmail,
      email: recipientEmail,
      user_email: recipientEmail,
      recipient: recipientEmail,
      to_name: studentName,
      from_name: studentName,
      from_email: recipientEmail,
      name: studentName,
      subject: cleanSubject,
      message: cleanMessage,
      custom_message: cleanMessage,
      reply_to: SUPPORT_EMAIL,
      course_name: course.title,
      course_link: courseLink,
      course_content: '',
    },
    { publicKey: EMAILJS_PUBLIC_KEY }
  );

  return {
    courseLink,
    recipientEmail,
  };
}

export interface ContactMessagePayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function sendContactMessage(payload: ContactMessagePayload): Promise<void> {
  const formData = new FormData();
  formData.append('name', payload.name.trim());
  formData.append('email', payload.email.trim());
  formData.append('subject', payload.subject.trim());
  formData.append('message', payload.message.trim());

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error('Message could not be sent. Please try again.');
  }
}
