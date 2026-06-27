export type NavKey = 'home' | 'about' | 'skills' | 'projects' | 'contact';

export type NavLinkDef = {
  key: NavKey;
  label: string;
  href: string; // anchor link
};

export const navLinks: NavLinkDef[] = [
  { key: 'home', label: 'Home', href: '#home' },
  { key: 'about', label: 'About', href: '#about' },
  { key: 'skills', label: 'Skills', href: '#skills' },
  { key: 'projects', label: 'Projects', href: '#projects' },
  { key: 'contact', label: 'Contact', href: '#contact' },
];
