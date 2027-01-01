import { siteConfig } from '../config/siteConfig';

export const terminalCommands = {
  help: () => ({ content: 'Available commands: projects, skills, journey, story, studio, socials, theme, clear' }),
  projects: () => ({
    content: '[PROJECT WORKBENCH] Live showcase features 7 published projects including AttendWise v3.0.0 (Flutter Android APK), ReelCount (Kotlin), Scientific Calculator (Flutter), and 4 regional client websites. Visit /projects to explore.'
  }),
  skills: () => ({
    content: '[LANGUAGES] Dart, Kotlin, JavaScript, Python, C, HTML/CSS\n[ECOSYSTEM] Flutter, Android SDK, React, Next.js, Firebase, Supabase, Git, Docker, Vercel.'
  }),
  journey: () => ({
    content: '[JOURNEY CMS] Live achievement timeline supporting Competitions, Awards, College activities, Certifications, Project launches & Technical milestones. Visit /journey or manage entries at /admin.'
  }),
  story: () => ({
    content: '[BACKGROUND] Disciplined problem-solving background transitioned into B.Tech CSE @ Netaji Subhas University, Jamshedpur — developing mobile apps, creative technology, and practical software solutions.'
  }),
  studio: () => ({
    content: '[CURIOUS MINDS STUDIO] Independent creative-tech brand for offline-first Android apps and fast, responsive web products.'
  }),
  agency: () => ({
    content: '[CURIOUS MINDS STUDIO] Independent creative-tech brand for offline-first Android apps and fast, responsive web products.'
  }),
  socials: () => ({
    content: 'GitHub: ' + siteConfig.github.replace('https://', '') + ' | LinkedIn: suklal-gorai | Email: ' + siteConfig.email
  })
};

export const terminalQuickChips = ['help', 'projects', 'skills', 'journey', 'story', 'studio', 'socials', 'theme', 'clear'];
