// Sections planned for later stages. They show what each section will do.
// None of them reads or writes data yet: each needs new database tables,
// which are only added after the Owner approves (see docs/admin-dashboard).
import { h, fill, badge } from './ui.js';

const PLANNED = {
  safety: {
    title: 'Chat safety',
    intro: 'Reports that students make in the Friends and chat feature, in one inbox.',
    items: ['Open reports: message, reason, who reported it', 'Dismiss a report, or mute a student for 7 days', 'Block list and word filter (bad words, phone numbers, outside links)', 'Every action written to the activity log'],
    stage: 'Stage H — needs new database functions',
  },
  reports: {
    title: 'Reports',
    intro: 'What students use and where they struggle.',
    items: ['Hardest chapters by average test score', 'Where students stop: opened → started → finished → took a test', 'Downloads and views per subject and chapter', 'Sign-ups per day'],
    stage: 'Stage H — detailed stats',
  },
  announce: {
    title: 'Announcements',
    intro: 'Banners and notifications for students.',
    items: ['Write a message and choose who sees it (all, Free, Premium)', 'Schedule it for a date and time', 'See what was sent and when'],
    stage: 'Later stage — needs an announcements table',
  },
  payments: {
    title: 'Payments',
    intro: 'Premium plans and payment records. Switched OFF until Premium launches.',
    items: ['Premium plans and prices', 'Razorpay (website) and Google Play Billing (Android)', 'Who is Premium and until when', 'Refund notes'],
    stage: 'Stage G — payments are off',
    off: true,
  },
  settings: {
    title: 'Settings',
    intro: 'Site-wide switches for the student website and app.',
    items: ['Maintenance mode ("back soon" page)', 'New sign-ups on or off', 'Friends & chat on or off', 'PDF downloads on or off', 'App version shown to students'],
    stage: 'Later stage — needs a settings table',
  },
};

export function plannedPage(root, id) {
  const p = PLANNED[id];
  fill(root,
    h('div', { class: 'page-head' }, h('div', {}, h('h1', { text: p.title }), h('p', { class: 'muted', text: p.intro }))),
    h('div', { class: `card planned${p.off ? ' off' : ''}` },
      h('div', { class: 'row' }, badge(p.off ? 'Off' : 'Coming soon', p.off ? 'red' : 'gold'), h('span', { class: 'muted small', text: p.stage })),
      h('h2', { text: 'What this section will do' }),
      h('ul', { class: 'ticks' }, p.items.map(t => h('li', { text: t }))),
      h('p', { class: 'muted small', text: 'Nothing here is connected yet. It will be switched on after the database step is approved.' })));
}
