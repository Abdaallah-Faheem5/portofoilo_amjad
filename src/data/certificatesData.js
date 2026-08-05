import degree from '../assets/img/certificates/degree.png'
import autodesk from '../assets/img/certificates/autodesk.png'
import lumion from '../assets/img/certificates/lumion.png'
import pmp from '../assets/img/certificates/pmp.png'
import pmi from '../assets/img/certificates/pmi.png'
import sce from '../assets/img/certificates/sce.png'

const certificatesData = [
  {
    id: 'architectural-engineering',
    title: 'B.Sc. in Architectural Engineering',
    issuer: 'Yarmouk University',
    date: 'February 2021',
    credentialId: '34687',
    description: 'A five-year architectural education grounded in design inquiry, technical resolution, and the cultural life of place.',
    image: degree,
    verifyLink: 'https://www.yu.edu.jo/',
  },
  {
    id: 'autodesk-visualization',
    title: '3ds Max with V-Ray',
    issuer: 'Autodesk Authorized Training Center',
    date: 'October 2020',
    credentialId: 'ATC / 2020',
    description: 'Advanced training in spatial modelling, material systems, lighting, and photoreal architectural visualization.',
    image: autodesk,
    verifyLink: 'https://www.autodesk.com/training',
  },
  {
    id: 'lumion-visualization',
    title: 'Lumion Architectural Visualization',
    issuer: 'Design Zone Center',
    date: 'October 2019',
    credentialId: '20190615003',
    description: 'Focused study in real-time visualization, atmosphere, landscape, and cinematic communication for architecture.',
    image: lumion,
    verifyLink: 'https://lumion.com/',
  },
  {
    id: 'pmp-preparation',
    title: 'Project Management Professional Preparation',
    issuer: 'Engineering Tracks',
    date: 'February 2025',
    credentialId: '2367A-4C3FB',
    description: 'Thirty-five contact hours in project leadership, delivery frameworks, risk, scope, and stakeholder alignment.',
    image: pmp,
    verifyLink: 'https://engineering-tracks.com/',
  },
  {
    id: 'pmi-pmocp',
    title: 'PMI® Project Management Office Certified Professional',
    issuer: 'Engineering Tracks',
    date: 'April 2025',
    credentialId: '2367A-6177D',
    description: 'Professional development in PMO strategy, governance, performance measurement, and organizational value.',
    image: pmi,
    verifyLink: 'https://engineering-tracks.com/',
  },
  {
    id: 'saudi-council-engineers',
    title: 'Professional Accreditation — Engineer',
    issuer: 'Saudi Council of Engineers',
    date: 'September 2023',
    credentialId: '967504',
    description: 'Professional accreditation in architectural engineering, recognizing qualification and practice standards.',
    image: sce,
    verifyLink: 'https://www.saudieng.sa/',
  },
]

export default certificatesData
