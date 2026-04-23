import emailjs from '@emailjs/browser';
import {
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  EMAILJS_WELCOME_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
  INACTIVITY_DAYS,
  MIN_DAYS_BETWEEN_REMINDERS,
} from '../emailjs.config';

const LAST_ACTIVE_KEY   = 'realestate_last_active';
const LAST_NOTIFIED_KEY = 'realestate_last_notified';

const QUOTES = [
  { text: "The more that you read, the more things you will know.", author: "Dr. Seuss" },
  { text: "An investment in knowledge pays the best interest.", author: "Benjamin Franklin" },
  { text: "Knowledge is power. Unused knowledge is just potential.", author: "Unknown" },
  { text: "Laziness may appear attractive, but work gives satisfaction.", author: "Anne Frank" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "A year from now you'll wish you had started today.", author: "Karen Lamb" },
  { text: "Knowledge without action is just entertainment.", author: "Tony Robbins" },
  { text: "The man who does not read has no advantage over the man who cannot read.", author: "Mark Twain" },
  { text: "Opportunities don't happen. You create them.", author: "Chris Grosser" },
  { text: "Real estate cannot be lost or stolen, nor can it be carried away.", author: "Franklin D. Roosevelt" },
  { text: "Don't wait to buy real estate. Buy real estate and wait.", author: "Will Rogers" },
];

const randomQuote = () => QUOTES[Math.floor(Math.random() * QUOTES.length)];

const isConfigured = () =>
  EMAILJS_SERVICE_ID  !== 'YOUR_SERVICE_ID' &&
  EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
  EMAILJS_PUBLIC_KEY  !== 'YOUR_PUBLIC_KEY';

const isWelcomeConfigured = () =>
  isConfigured() && EMAILJS_WELCOME_TEMPLATE_ID !== 'YOUR_WELCOME_TEMPLATE_ID';

const daysSince = (timestamp) =>
  (Date.now() - parseInt(timestamp || '0')) / 86_400_000;

export function recordActivity() {
  localStorage.setItem(LAST_ACTIVE_KEY, Date.now().toString());
}

export async function checkInactivityAndNotify(userEmail, userName) {
  const lastActive   = localStorage.getItem(LAST_ACTIVE_KEY);
  const lastNotified = localStorage.getItem(LAST_NOTIFIED_KEY);

  // Always update the activity timestamp on app open
  recordActivity();

  if (!userEmail || !isConfigured() || !lastActive) return { sent: false };

  const inactiveDays     = daysSince(lastActive);
  const daysSinceReminder = daysSince(lastNotified || '0');

  if (
    inactiveDays   >= INACTIVITY_DAYS &&
    daysSinceReminder >= MIN_DAYS_BETWEEN_REMINDERS
  ) {
    const sent = await sendReminderEmail(userEmail, userName, Math.floor(inactiveDays));
    if (sent) {
      localStorage.setItem(LAST_NOTIFIED_KEY, Date.now().toString());
    }
    return { sent, days: Math.floor(inactiveDays) };
  }

  return { sent: false };
}

export async function sendWelcomeEmail(email, name, stateName) {
  if (!email || !isWelcomeConfigured()) return;
  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_WELCOME_TEMPLATE_ID,
      {
        to_email:   email,
        to_name:    name,
        state_name: stateName,
        app_url:    window.location.origin,
      },
      EMAILJS_PUBLIC_KEY
    );
  } catch (err) {
    console.error('[EmailJS] Welcome email failed:', err);
  }
}

async function sendReminderEmail(email, name, daysAway) {
  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      (() => {
        const q = randomQuote();
        return {
          to_email:     email,
          to_name:      name,
          days_away:    daysAway,
          app_url:      window.location.origin,
          quote_text:   q.text,
          quote_author: q.author,
        };
      })(),
      EMAILJS_PUBLIC_KEY
    );
    return true;
  } catch (err) {
    console.error('[EmailJS] Failed to send reminder:', err);
    return false;
  }
}
