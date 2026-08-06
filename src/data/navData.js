import cvFile from '../assets/pdf/Amjad_CV.pdf'

export const navData = {
  links: [
    { key: 'projects', href: '#projects' },
    { key: 'about', href: '#about' },
    { key: 'services', href: '#services' },
    { key: 'recognition', href: '#recognition' },
    { key: 'contact', href: '#contact' },
  ],
  cvLink: {
    href: cvFile,
    download: true,
  },
}
