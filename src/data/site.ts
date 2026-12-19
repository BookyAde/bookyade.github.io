export const site = {
  name: 'Alabi Winner Ojichukwu',
  brand: 'BOOKYADE',
  title: 'Software Engineer & Technology Solutions Developer',
  headline: 'Engineering technology. Solving problems. Creating value.',
  intro:
    'I build software products, engineer business systems and develop data-driven solutions that help organisations solve complex problems.',
  url: 'https://bookyade.github.io',
  email: 'alabiwinner9@gmail.com',
  github: 'https://github.com/bookyade',
  // TODO before deployment: owner to verify this LinkedIn address is current.
  linkedin: 'https://linkedin.com/in/bookyade',
  description:
    'Alabi Winner Ojichukwu (BOOKYADE) is a software engineer and technology solutions developer building software products, business systems and data-driven solutions.',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/services/', label: 'Services' },
  { href: '/research/', label: 'Research' },
  { href: '/writing/', label: 'Writing' },
  { href: '/contact/', label: 'Contact' },
];

export function mailto(subject: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
