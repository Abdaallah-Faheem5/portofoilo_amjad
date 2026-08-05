import courtyardHouse from '../assets/img/projects/courtyard-house.png'
import theFold from '../assets/img/projects/the-fold.png'
import stoneAndLight from '../assets/img/projects/stone-and-light.png'
import waleedHome01 from '../assets/img/projects/qusay/waleed-home-01.jpg'
import waleedHome02 from '../assets/img/projects/qusay/waleed-home-02.jpg'
import waleedHome03 from '../assets/img/projects/qusay/waleed-home-03.jpg'
import waleedHome04 from '../assets/img/projects/qusay/waleed-home-04.jpg'
import waleedHome05 from '../assets/img/projects/qusay/waleed-home-05.jpg'
import waleedHome06 from '../assets/img/projects/qusay/waleed-home-06.jpg'
import waleedHome07 from '../assets/img/projects/qusay/waleed-home-07.jpg'
import waleedHome08 from '../assets/img/projects/qusay/waleed-home-08.jpg'
import waleedHome09 from '../assets/img/projects/qusay/waleed-home-09.jpg'

const projectData = [
  {
    id: 1,
    slug: 'waleed-home',
    title: 'Waleed Home',
    category: 'Residential Interior',
    location: 'Saudi Arabia',
    year: '2023',
    area: 'Private Residence',
    shortDescription: 'A warm contemporary home shaped by rich timber, natural stone, and carefully layered light.',
    fullDescription: [
      'Waleed Home brings the living, dining, and kitchen spaces together within a calm contemporary interior. Dark timber joinery anchors the open plan, while pale marble surfaces and soft textiles keep the shared spaces bright and welcoming.',
      'A consistent material palette continues through the private rooms, dressing area, and bathroom. Integrated storage, concealed lighting, and precise ceiling details give every space a tailored character while maintaining a unified atmosphere throughout the home.',
    ],
    heroImage: waleedHome01,
    gallery: [
      waleedHome01,
      waleedHome02,
      waleedHome03,
      waleedHome04,
      waleedHome05,
      waleedHome06,
      waleedHome07,
      waleedHome08,
      waleedHome09,
    ],
    services: ['Interior Design', 'Space Planning', '3D Visualization'],
    client: 'Private Client',
    status: 'Completed',
  },
  {
    id: 2,
    slug: 'the-fold',
    title: 'The Fold',
    category: 'Cultural',
    location: 'Aqaba, Jordan',
    year: '2025',
    area: '3,850 m²',
    shortDescription: 'A coastal cultural pavilion where folded concrete frames sea, shade, and gathering.',
    fullDescription: [
      'The Fold is conceived as one continuous civic roof: a shaded public landscape that turns toward the Red Sea. Its geometry creates a family of spaces ranging from an open forum to intimate galleries and protected terraces.',
      'Rather than compete with the horizon, the building edits it. Board-formed concrete and local stone carry the color of the coast, while water and shadow cool the public route through the building.',
    ],
    heroImage: theFold,
    gallery: [theFold, courtyardHouse, stoneAndLight],
    services: ['Architecture', 'Cultural Planning', 'Public Realm'],
    client: 'Aqaba Cultural Foundation',
    status: 'Completed',
  },
  {
    id: 3,
    slug: 'stone-and-light',
    title: 'Stone & Light',
    category: 'Hospitality',
    location: 'Wadi Musa, Jordan',
    year: '2025',
    area: '2,100 m²',
    shortDescription: 'An intimate desert retreat carved between rose stone, shadow, and filtered daylight.',
    fullDescription: [
      'Stone & Light is a small retreat embedded within the natural geology of Wadi Musa. Guest rooms occupy a series of quiet chambers linked by narrow passages where controlled openings reveal the changing desert sky.',
      'New interventions remain deliberately quiet beside the ancient stone. Lime plaster, dark bronze, and woven textiles provide a tactile counterpoint to the rock, creating an atmosphere of permanence without imitation.',
    ],
    heroImage: stoneAndLight,
    gallery: [stoneAndLight, theFold, courtyardHouse],
    services: ['Architecture', 'Hospitality Interiors', 'Art Direction'],
    client: 'Wadi Hospitality Group',
    status: 'In Development',
  },
]

export default projectData
