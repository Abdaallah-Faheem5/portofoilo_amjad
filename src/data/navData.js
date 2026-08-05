import cvFile from '../assets/pdf/Amjad_CV.pdf'
import { profileData } from './profileData'

export const navData = {
  brand: {
    name: profileData.name,
  },
  links: [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Services', href: '#services' },
    { label: 'Recognition', href: '#recognition' },
    { label: 'Contact', href: '#contact' },
  ],
  cvLink: {
    label: 'Download CV',
    href: cvFile,
    download: true,
  },
}
