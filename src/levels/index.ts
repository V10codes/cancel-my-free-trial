import type { LevelDefinition } from '../types/level';
import { Level01HiddenButton } from './Level01HiddenButton';
import { Level02PasswordRules } from './Level02PasswordRules';
import { Level03Confirmshame } from './Level03Confirmshame';
import { Level04DoubleNegative } from './Level04DoubleNegative';
import { Level05ExitSurvey } from './Level05ExitSurvey';
import { Level06PricingTable } from './Level06PricingTable';
import { Level07DiscountSpiral } from './Level07DiscountSpiral';
import { Level08FakeProgress } from './Level08FakeProgress';
import { Level09ParodyCaptcha } from './Level09ParodyCaptcha';
import { Level10PhoneIVR } from './Level10PhoneIVR';
import { Level11TermsOfService } from './Level11TermsOfService';
import { Level12RunawayButton } from './Level12RunawayButton';
import { Level13GuiltTrip } from './Level13GuiltTrip';
import { Level14Paperwork } from './Level14Paperwork';
import { Level15KevinBot } from './Level15KevinBot';
import { Level16RetentionChad } from './Level16RetentionChad';

export const LEVELS: LevelDefinition[] = [
  {
    id: 'hidden-button',
    number: 1,
    title: "Where's the Button?",
    darkPattern: 'Hidden Cancel Link',
    subtitle: 'Find the actual cancellation link somewhere on your account page.',
    component: Level01HiddenButton,
  },
  {
    id: 'password-rules',
    number: 2,
    title: "Verify It's You",
    darkPattern: 'Re-Auth Friction',
    subtitle: 'Satisfy our completely normal, freshly invented password rules.',
    component: Level02PasswordRules,
  },
  {
    id: 'confirmshame',
    number: 3,
    title: 'Are You Sure?',
    darkPattern: 'Confirmshaming',
    subtitle: 'Resist the giant glossy green buttons and click the sad grey links.',
    component: Level03Confirmshame,
  },
  {
    id: 'double-negative',
    number: 4,
    title: 'The Checkbox',
    darkPattern: 'Trick Questions',
    subtitle: 'Parse the corporate double-negatives to actually opt out.',
    component: Level04DoubleNegative,
  },
  {
    id: 'exit-survey',
    number: 5,
    title: 'Exit Survey',
    darkPattern: 'Forced Feedback',
    subtitle: 'Tell us why you are leaving — and outsmart our Helpful Auto-Correct™.',
    component: Level05ExitSurvey,
  },
  {
    id: 'pricing-table',
    number: 6,
    title: 'Pick Your Plan',
    darkPattern: 'Misleading Pricing Table',
    subtitle: 'Watch out for the "Free Plan" fine print and find the real $0 cancel option.',
    component: Level06PricingTable,
  },
  {
    id: 'discount-spiral',
    number: 7,
    title: 'Discount Spiral',
    darkPattern: 'Escalating Retention Offers',
    subtitle: 'Decline every increasingly desperate discount — even free money.',
    component: Level07DiscountSpiral,
  },
  {
    id: 'fake-progress',
    number: 8,
    title: 'Processing…',
    darkPattern: 'Hostile Loading Bar',
    subtitle: 'Let the bar reach 100%. Whatever you do, do NOT move your mouse or touch anything.',
    component: Level08FakeProgress,
  },
  {
    id: 'parody-captcha',
    number: 9,
    title: "Prove You're Human",
    darkPattern: 'Parody CAPTCHA',
    subtitle: 'Read the prompt very carefully before selecting any squares.',
    component: Level09ParodyCaptcha,
  },
  {
    id: 'phone-ivr',
    number: 10,
    title: 'Please Hold',
    darkPattern: 'Call-to-Cancel IVR',
    subtitle: 'Navigate the phone tree while elevator hold music speeds up your clock!',
    component: Level10PhoneIVR,
  },
  {
    id: 'terms-of-service',
    number: 11,
    title: 'Terms Update',
    darkPattern: 'Forced Reading ToS',
    subtitle: 'Scroll to the bottom at a legally approved speed without triggering the speed trap.',
    component: Level11TermsOfService,
  },
  {
    id: 'runaway-button',
    number: 12,
    title: 'The Runaway Button',
    darkPattern: 'Evasive UI',
    subtitle: 'Tire out the fleeing Cancel button while dodging the chasing Stay button.',
    component: Level12RunawayButton,
  },
  {
    id: 'guilt-trip',
    number: 13,
    title: 'Guilt Trip',
    darkPattern: 'Emotional Manipulation',
    subtitle: 'Harden your heart against Maxy the Stream Blob.',
    component: Level13GuiltTrip,
  },
  {
    id: 'paperwork',
    number: 14,
    title: 'Paperwork',
    darkPattern: 'Bureaucratic Obstruction',
    subtitle: 'Fill out Form 1099-CANCEL with fax number, ALL CAPS, slider, and Classical Latin.',
    component: Level14Paperwork,
  },
  {
    id: 'kevin-bot',
    number: 15,
    title: 'Kevin (Junior Retention)',
    darkPattern: 'Useless Chatbot',
    subtitle: 'Get past Kevin by demanding escalation to a real manager.',
    component: Level15KevinBot,
  },
  {
    id: 'retention-chad',
    number: 16,
    title: 'BOSS: Retention Chad',
    darkPattern: 'Final Retention Boss',
    subtitle: 'Drain Chad’s Resolve HP to 0 by making firm, unstoppable cancellation arguments!',
    isBoss: true,
    component: Level16RetentionChad,
  },
];
