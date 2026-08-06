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
    heroImage: waleedHome01,
    gallery: [waleedHome01, waleedHome02, waleedHome03, waleedHome04, waleedHome05, waleedHome06, waleedHome07, waleedHome08, waleedHome09],
  },
  { id: 2, slug: 'the-fold', heroImage: theFold, gallery: [theFold, courtyardHouse, stoneAndLight] },
  { id: 3, slug: 'stone-and-light', heroImage: stoneAndLight, gallery: [stoneAndLight, theFold, courtyardHouse] },
]

export default projectData
