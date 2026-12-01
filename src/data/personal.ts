import type { SocialLink } from '@/types';

export const personalInfo = {
  name: 'Sebastian Misiewicz',
  title: 'Software Developer',
  bio: [
    "I've been building software for over sixteen years, most of it mobile: native apps for iOS, macOS and Android, and React Native apps that share one codebase without giving up platform-specific features.",
    "Today I'm a Staff Engineer at ProphetX, working on a React Native trading app built on live market data, where prices move by the second and the interface has to keep up. Before that I spent five years at SecureCo architecting native VPN clients in Swift and Java, bridging them to a C++ networking stack and automating their build pipelines. Earlier work includes live group video apps and React web portals.",
    'AI is now part of how I build every day. I use AI coding agents to explore unfamiliar codebases, prototype ideas, write tests and review my own changes, which means features that used to take weeks ship in days. The speed only counts because of the experience behind it: I set the architecture, decide what gets built, and review every line before it ships. The result is the output of a larger team with the judgment of a senior engineer.',
    'I care about code that is still easy to change a year later, and about apps that feel fast in the hand.',
  ],
  highlightedTerms: ['iOS', 'macOS', 'Android', 'React Native', 'AI'],
} as const;

export const socialLinks: SocialLink[] = [
  {
    label: 'GitHub',
    url: 'https://github.com/smisiewicz',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/sebastian-misiewicz-8b545b24/',
    icon: 'linkedin',
  },
];

export const resumePath = '/assets/sebastian-misiewicz-resume.pdf';
