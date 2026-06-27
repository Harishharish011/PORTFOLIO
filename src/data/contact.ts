export type ContactMethod = {
  id: string;
  label: string;
  value: string;
  href?: string;
};

export const contactMethods: ContactMethod[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'yourname@example.com',
    href: 'mailto:yourname@example.com',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/yourname',
    href: 'https://github.com/yourname',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/yourname',
    href: 'https://linkedin.com/in/yourname',
  },
  {
    id: 'location',
    label: 'Location',
    value: 'Remote • Worldwide',
  },
  {
    id: 'resume',
    label: 'Resume',
    value: 'Available upon request',
  },
];
