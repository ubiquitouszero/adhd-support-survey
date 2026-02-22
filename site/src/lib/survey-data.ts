// ============================================================
// ADHD Community Survey — Data Definitions
// ============================================================

export interface SurveyOption {
  value: string;
  label: string;
}

export interface SurveyQuestion {
  id: string;
  section: number;
  text: string;
  type: 'single' | 'multi' | 'multi-limit' | 'text';
  maxSelections?: number;
  options?: SurveyOption[];
  required: boolean;
  placeholder?: string;
}

export interface SurveySection {
  number: number;
  title: string;
  description?: string;
}

// ============================================================
// Sections
// ============================================================

export const SECTIONS: SurveySection[] = [
  { number: 1, title: 'About You' },
  { number: 2, title: 'Your Experience' },
  { number: 3, title: "What You've Tried" },
  { number: 4, title: 'What Would Actually Help' },
  { number: 5, title: 'The Research Question' },
];

// ============================================================
// Questions
// ============================================================

export const QUESTIONS: SurveyQuestion[] = [
  // --- Section 1: About You ---
  {
    id: 'has_adhd',
    section: 1,
    text: 'Do you have ADHD?',
    type: 'single',
    required: true,
    options: [
      { value: 'diagnosed', label: 'Yes, formally diagnosed' },
      { value: 'self_identified', label: 'Yes, self-identified but not formally diagnosed' },
      { value: 'close_to_someone', label: "No, but I'm close to someone with ADHD (partner, child, friend)" },
      { value: 'exploring', label: 'Not sure / exploring' },
    ],
  },
  {
    id: 'diagnosis_timing',
    section: 1,
    text: 'If diagnosed, when?',
    type: 'single',
    required: false,
    options: [
      { value: 'childhood', label: 'Childhood (before 18)' },
      { value: 'early_adult', label: 'Early adulthood (18-30)' },
      { value: 'later_life', label: 'Later in life (30+)' },
      { value: 'not_diagnosed', label: 'Not diagnosed' },
      { value: 'prefer_not', label: 'Prefer not to say' },
    ],
  },
  {
    id: 'medicated',
    section: 1,
    text: 'Are you currently medicated for ADHD?',
    type: 'single',
    required: false,
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'no', label: 'No' },
      { value: 'previously', label: 'Previously, but stopped' },
      { value: 'prefer_not', label: 'Prefer not to say' },
    ],
  },
  {
    id: 'gender',
    section: 1,
    text: 'Gender',
    type: 'single',
    required: false,
    options: [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' },
      { value: 'nonbinary', label: 'Non-binary / other' },
      { value: 'prefer_not', label: 'Prefer not to say' },
    ],
  },
  {
    id: 'age_range',
    section: 1,
    text: 'Age range',
    type: 'single',
    required: false,
    options: [
      { value: '18-25', label: '18-25' },
      { value: '26-35', label: '26-35' },
      { value: '36-45', label: '36-45' },
      { value: '46-55', label: '46-55' },
      { value: '56+', label: '56+' },
    ],
  },

  // --- Section 2: Your Experience ---
  {
    id: 'hardest_parts',
    section: 2,
    text: "What's the hardest part of having ADHD right now? (select up to 3)",
    type: 'multi-limit',
    maxSelections: 3,
    required: true,
    options: [
      { value: 'starting', label: 'Starting tasks I know I need to do' },
      { value: 'finishing', label: "Finishing tasks I've already started" },
      { value: 'deadlines', label: 'Managing deadlines' },
      { value: 'relationships', label: 'Relationship friction from missed commitments' },
      { value: 'switching', label: 'Switching between tasks without losing track' },
      { value: 'overwhelmed', label: 'Feeling overwhelmed by too many things at once' },
      { value: 'energy', label: 'Energy crashes after forcing myself to focus' },
      { value: 'shame', label: "Shame or guilt about things I haven't done" },
    ],
  },
  {
    id: 'make_easier',
    section: 2,
    text: 'In your own words: what would you most want to make easier in your life right now?',
    type: 'text',
    required: false,
    placeholder: 'No wrong answers here...',
  },

  // --- Section 3: What You've Tried ---
  {
    id: 'tools_tried',
    section: 3,
    text: 'Have you used any ADHD-specific apps or tools? (select all that apply)',
    type: 'multi',
    required: false,
    options: [
      { value: 'task_managers', label: 'Todoist / Notion / task managers' },
      { value: 'pomodoro', label: 'Pomodoro timers' },
      { value: 'body_doubling', label: 'Body doubling apps or sessions' },
      { value: 'coaching', label: 'ADHD coaching (human)' },
      { value: 'ai_chatbots', label: 'AI chatbots (ChatGPT, etc.)' },
      { value: 'med_management', label: 'Medication management apps' },
      { value: 'none', label: 'None' },
    ],
  },
  {
    id: 'tools_stopped_why',
    section: 3,
    text: "If you've tried tools and stopped using them, why? (select all that apply)",
    type: 'multi',
    required: false,
    options: [
      { value: 'another_thing', label: 'They felt like another thing to manage' },
      { value: 'plan_better', label: 'They assumed I could just "plan better"' },
      { value: 'notification_noise', label: 'Notifications became noise I ignored' },
      { value: 'didnt_understand', label: "They didn't understand how my brain actually works" },
      { value: 'felt_worse', label: 'They made me feel worse about not using them' },
      { value: 'novelty_wore_off', label: 'They worked for a while but the novelty wore off' },
      { value: 'still_using', label: "I never stopped -- still using something" },
    ],
  },

  // --- Section 4: What Would Actually Help ---
  {
    id: 'most_useful',
    section: 4,
    text: 'Which of these would be most useful to you? (select up to 3)',
    type: 'multi-limit',
    maxSelections: 3,
    required: true,
    options: [
      { value: 'start_stuck', label: 'Something that helps me start a task when I\'m stuck' },
      { value: 'break_down', label: 'Something that breaks a big task into a concrete first step' },
      { value: 'track_finish', label: 'A way to track what I actually finish (for myself, not for others)' },
      { value: 'protect_focus', label: "Help protecting focus when I'm in the zone" },
      { value: 'park_thoughts', label: "A place to park distracting thoughts so I don't chase them" },
      { value: 'family_support', label: 'Support for my partner/family to understand my ADHD' },
      { value: 'pattern_data', label: 'Data about my own patterns (when I avoid, what I avoid)' },
    ],
  },
  {
    id: 'interaction_pref',
    section: 4,
    text: 'How would you want to interact with a tool like this?',
    type: 'multi',
    required: false,
    options: [
      { value: 'phone_app', label: 'App on my phone' },
      { value: 'browser_ext', label: 'Browser extension' },
      { value: 'sms', label: 'Text/SMS' },
      { value: 'ai_chat', label: 'AI chatbot conversation' },
      { value: 'daily_email', label: 'Daily email' },
      { value: 'on_demand', label: "I'd only use it when I'm stuck, not on a schedule" },
    ],
  },
  {
    id: 'notification_pref',
    section: 4,
    text: 'How do you feel about notifications from ADHD tools?',
    type: 'single',
    required: true,
    options: [
      { value: 'helpful', label: "Helpful -- I need the nudge" },
      { value: 'depends', label: 'Depends on timing and frequency' },
      { value: 'annoying', label: 'Usually annoying -- I ignore them' },
      { value: 'harmful', label: 'Actively harmful -- they become another source of guilt' },
      { value: 'control', label: "I'd want to control exactly when and how" },
    ],
  },
  {
    id: 'research_comfort',
    section: 4,
    text: 'Would you be comfortable with a tool tracking your task completion patterns (anonymized) to contribute to ADHD research?',
    type: 'single',
    required: true,
    options: [
      { value: 'yes', label: "Yes, that's a meaningful use of my data" },
      { value: 'maybe', label: "Maybe, depends on who's doing the research and how it's used" },
      { value: 'no', label: "No, I don't want my behavior tracked" },
      { value: 'need_info', label: "I'd need more information" },
    ],
  },

  // --- Section 5: The Research Question ---
  {
    id: 'designed_by_adhd',
    section: 5,
    text: "Do you feel like most ADHD advice or tools were designed by people who don't have ADHD?",
    type: 'single',
    required: false,
    options: [
      { value: 'yes_shows', label: 'Yes, and it shows' },
      { value: 'sometimes', label: 'Sometimes' },
      { value: 'found_good', label: "No, I've found good ones" },
      { value: 'dont_think', label: "I don't think about it" },
    ],
  },
  {
    id: 'study_participation',
    section: 5,
    text: 'Would you participate in a longer-term study (6-12 months) using an ADHD tool if the data contributed to published research?',
    type: 'single',
    required: false,
    options: [
      { value: 'yes', label: 'Yes' },
      { value: 'maybe', label: 'Maybe -- depends on time commitment and privacy' },
      { value: 'no', label: 'No' },
      { value: 'co_design', label: "I'd want to be involved in designing the study, not just participating" },
    ],
  },
  {
    id: 'anything_else',
    section: 5,
    text: 'Anything else you want to say?',
    type: 'text',
    required: false,
    placeholder: "Whatever's on your mind...",
  },
];

// ============================================================
// Helpers
// ============================================================

export function getQuestionsForSection(sectionNumber: number): SurveyQuestion[] {
  return QUESTIONS.filter(q => q.section === sectionNumber);
}

export function getRequiredQuestionIds(): string[] {
  return QUESTIONS.filter(q => q.required).map(q => q.id);
}
