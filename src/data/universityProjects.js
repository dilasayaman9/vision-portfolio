import analysisImage from '../assets/images/projects/university/advanced-analysis.webp';
import autoramaImage from '../assets/images/projects/university/autorama.webp';
import dessaImage from '../assets/images/projects/university/dessa.webp';
import futureValueImage from '../assets/images/projects/university/future-value.webp';
import magazineCover from '../assets/images/projects/university/in-season-cover.png';
import magazineMockup from '../assets/images/projects/university/in-season-cover-mockup.webp';
import magazineSpreadOne from '../assets/images/projects/university/in-season-spread-1.jpg';
import magazineSpreadTwo from '../assets/images/projects/university/in-season-spread-2.jpg';
import magazineSpreadThree from '../assets/images/projects/university/in-season-spread-3.jpg';
import menuArtwork from '../assets/images/projects/university/istanbul-cafe-menu.png';
import menuMockup from '../assets/images/projects/university/istanbul-cafe-menu-mockup.webp';
import jewelryImage from '../assets/images/projects/university/jewelry.webp';
import lakeOuachitaImage from '../assets/images/projects/university/lake-ouachita.webp';
import schoolsImage from '../assets/images/projects/university/schools.webp';
import swanHouseImage from '../assets/images/projects/university/the-swan-house.png';
import unitConverterImage from '../assets/images/projects/university/unit-converter.webp';
import { arkBalloonSat } from './arkBalloonSat.js';
import { projects } from './siteData.js';

const courseworkSite = 'https://dyaman99.github.io/it-indigo/dy-portfolio';
const courseworkBlog = 'https://itindigody.wordpress.com';

function preview(image, width, height, imageAlt) {
  return { image, imageSize: [width, height], imageAlt };
}

function artwork(image, width, height, imageAlt, imageCaption) {
  return { ...preview(image, width, height, imageAlt), imageCaption, fullImageLabel: `Open full-size image of ${imageCaption}` };
}

const lakeOuachita = {
  slug: 'lake-ouachita-state-park',
  title: 'Lake Ouachita State Park',
  context: 'University Project',
  cardContext: 'Solo Website',
  role: 'Designer and Developer',
  tools: 'HTML, CSS, JavaScript, Open-Meteo',
  ...preview(lakeOuachitaImage, 1120, 960, 'Lake Ouachita State Park homepage with an aerial view of the lake'),
  description: 'I designed and built a responsive visitor site with my own photography, trip-planning information, and a weather chart.',
  links: [{ label: 'Visit the website', href: 'https://dyaman99.github.io/it-indigo/state-parks/index.html' }],
  sections: [{
    title: 'Designing for park visitors',
    paragraphs: [
      'I organized the site around the decisions visitors make before a trip, from choosing an activity to checking the weather. My photography helps visitors get a feel for the park while they explore the site.',
      'I built responsive pages for the park overview, activities, and trip planning, and used the Open-Meteo API to display weather data in a chart.',
    ],
    figures: [artwork(lakeOuachitaImage, 1120, 960, 'Lake Ouachita homepage showing the park and visitor navigation', 'the Lake Ouachita homepage')],
  }],
};

const dessaLiving = {
  slug: 'dessa-living',
  title: 'Dessa Living',
  context: 'University Project',
  cardContext: 'Mobile Web Development',
  role: 'Designer and Developer',
  tools: 'Figma, HTML, CSS, JavaScript',
  ...preview(dessaImage, 1116, 1000, 'Dessa Living storefront with a furnished living room and spring sale'),
  description: 'I took a furniture storefront prototype from Figma to a responsive front end with category navigation, featured products, and seasonal promotions.',
  links: [
    { label: 'Visit the prototype', href: 'https://dyaman99.github.io/mobile-web-2025/final-project/index.html' },
    { label: 'View Figma designs', href: 'https://www.figma.com/design/PNOL46afzkjU9LElH5VAVF/Dessa-Website-final-design?node-id=0-1' },
  ],
  sections: [{
    title: 'From Figma to the front end',
    paragraphs: [
      'I planned the storefront in Figma, then adapted the navigation, product sections, and promotional layouts for phones and wider screens. I put seasonal offers on the homepage and made it easy to browse by furniture category.',
    ],
    figures: [artwork(dessaImage, 1116, 1000, 'Dessa Living homepage with its spring promotion and shopping navigation', 'the Dessa Living storefront')],
  }],
};

const istanbulCafe = {
  slug: 'istanbul-cafe-menu',
  title: 'Istanbul Cafe Menu',
  context: 'Graphic & Visual Design',
  cardContext: 'Adobe InDesign',
  role: 'Graphic Designer',
  tools: 'Adobe InDesign',
  ...preview(menuMockup, 1448, 1086, 'Burgundy and gold Istanbul Cafe menu on a wooden tabletop'),
  description: 'A two-column menu for a Turkish café, with a burgundy and gold palette and repeating geometric borders.',
  sections: [{
    title: 'Menu layout',
    paragraphs: ['I grouped each dish with its description and aligned the prices so readers can scan the menu. Repeating the gold corner motifs creates a symmetrical frame around the two columns.'],
    figures: [artwork(menuArtwork, 1243, 2048, 'Full Istanbul Cafe menu with Turkish dishes, prices, and gold geometric borders', 'the original menu')],
  }],
};

const swanHouse = {
  slug: 'the-swan-house',
  title: 'The Swan House Logo',
  context: 'Graphic & Visual Design',
  cardContext: 'Adobe Illustrator',
  role: 'Graphic Designer',
  tools: 'Adobe Illustrator',
  ...preview(swanHouseImage, 2048, 1582, 'Three Swan House logo variations in color, black and white, and white on blue'),
  containImage: true,
  description: 'A swan and arch logo for a home décor company, with three variations for use on different backgrounds.',
  sections: [{
    title: 'Logo variations',
    paragraphs: ['I used the curve of the swan and the shape of an arch to make the mark recognizable in full color, in black and white, and reversed against a dark background.'],
    figures: [artwork(swanHouseImage, 2048, 1582, 'Color, monochrome, and reversed Swan House artwork', 'the Swan House logo sheet')],
  }],
};

const inSeasonCover = {
  slug: 'in-season-cover',
  title: 'In Season Magazine Cover',
  context: 'Graphic & Visual Design',
  cardContext: 'Adobe InDesign',
  role: 'Editorial Designer',
  tools: 'Adobe InDesign',
  ...preview(magazineMockup, 1448, 1086, 'In Season fall fashion magazine resting on a light stone surface'),
  description: 'An October fashion cover with layered type, a rust-colored feature headline, and an asymmetrical composition.',
  sections: [{
    title: 'Cover composition',
    paragraphs: ['I layered the umbrella over the masthead and used the rust-colored headline to draw attention to the fall fashion feature. Smaller cover lines frame the portrait and balance the layout.'],
    figures: [artwork(magazineCover, 1582, 2048, 'Original In Season October 2026 cover with an umbrella portrait and The Fall Refresh headline', 'the original magazine cover')],
  }],
};

const inSeasonSpreads = {
  slug: 'in-season-spreads',
  title: 'In Season Magazine Spreads',
  context: 'Graphic & Visual Design',
  cardContext: 'Adobe InDesign',
  role: 'Editorial Designer',
  tools: 'Adobe InDesign',
  ...preview(magazineSpreadOne, 2048, 1325, 'In Season opening spread with a fall fashion photograph and the Fashion Trends 2026 article'),
  containImage: true,
  description: 'Three editorial spreads about fall fashion trends, wardrobe essentials, and layering.',
  sections: [{
    title: 'Editorial layouts',
    paragraphs: [
      'I used columns to organize the articles, large images to lead readers into each spread, and recurring type and colors to connect the layouts.',
      'Article and photography credits appear in the spreads.',
    ],
    figures: [
      artwork(magazineSpreadOne, 2048, 1325, 'A full-page fashion photograph beside the Fashion Trends 2026 article', 'Fashion Trends 2026'),
      artwork(magazineSpreadTwo, 2048, 1325, 'Six street-style photos with text about fall wardrobe essentials', '10 Essential Pieces Your Fall Closet Needs'),
      artwork(magazineSpreadThree, 2048, 1325, 'Fall color and layering articles alongside outfit photographs', 'Fall Color Palette and The Art of Layering'),
    ],
  }],
};

export const universityCaseStudies = [lakeOuachita, dessaLiving, istanbulCafe, swanHouse, inSeasonCover, inSeasonSpreads];

const buffaloRiver = projects.find(({ slug }) => slug === 'buffalo-river-getaway');

export const universityGroups = [
  {
    id: 'web',
    title: 'Web Design & Development',
    items: [
      lakeOuachita,
      { ...buffaloRiver, cardContext: 'Team Website' },
      dessaLiving,
      { ...arkBalloonSat, cardContext: 'Capstone Project' },
      {
        title: 'Unit Converter',
        cardContext: 'JavaScript & AJAX',
        ...preview(unitConverterImage, 749, 487, 'Unit Converter interface with metric and imperial unit choices'),
        containImage: true,
        description: 'A browser tool that takes a length, requests a conversion with AJAX, and displays the result on the page.',
        links: [{ label: 'Try the converter', href: 'https://dyaman99.github.io/it-indigo/unit-conversion/index.html' }],
      },
      {
        title: 'Future Value Calculator',
        cardContext: 'JavaScript Forms',
        ...preview(futureValueImage, 759, 496, 'Future Value Calculator interface with amount, rate, and years fields'),
        containImage: true,
        description: 'A JavaScript exercise that takes an initial amount, interest rate, and time period to estimate future value.',
        links: [{ label: 'Try the calculator', href: 'https://dyaman99.github.io/web-client-apps/ex13-2/future_value/index.html' }],
      },
    ],
  },
  {
    id: 'visual',
    title: 'Graphic & Visual Design',
    items: [istanbulCafe, swanHouse, inSeasonCover, inSeasonSpreads],
  },
  {
    id: 'data',
    title: 'Data & Spreadsheets',
    note: 'These are school projects using imaginary data. Google Sheets may require sign-in.',
    items: [
      {
        title: 'Schools',
        ...preview(schoolsImage, 952, 669, 'Elementary school enrollment projections and a grouped column chart'),
        containImage: true,
        description: 'I organized elementary school enrollment records and charted projections so the figures could be compared across schools.',
        links: [
          { label: 'Open in Google Sheets', href: 'https://docs.google.com/spreadsheets/d/1tn2VvEJgrCanCfAD5i3hCApArdVEhrPGR3z4qbJl7_Q/edit' },
          { label: 'View screenshot', href: schoolsImage },
        ],
      },
      {
        title: 'Jewelry',
        ...preview(jewelryImage, 1565, 928, 'Jewelry inventory with stock summaries and color-coded reordering indicators'),
        containImage: true,
        description: 'I built an inventory spreadsheet with stock summaries and color-coded indicators for items that needed reordering.',
        links: [
          { label: 'Open in Google Sheets', href: 'https://docs.google.com/spreadsheets/d/1cVehdifdAl04Pj1bSCamG1E8m9zWMQjQZvPBn7LxqK8/edit' },
          { label: 'View screenshot', href: jewelryImage },
        ],
      },
      {
        title: 'Advanced Analysis',
        ...preview(analysisImage, 1123, 920, 'Sample sales by category alongside rankings and a pie chart'),
        containImage: true,
        description: 'I ranked categories in a sample sales dataset and charted how much each category contributed to total sales.',
        links: [
          { label: 'Open in Google Sheets', href: 'https://docs.google.com/spreadsheets/d/1ic_mRUr7KDCsKoKAfykbc3_CsxtUZzz93TJSyoBl4ZE/edit' },
          { label: 'View screenshot', href: analysisImage },
        ],
      },
      {
        title: 'South University Autorama Safety Products',
        ...preview(autoramaImage, 1211, 845, 'Safety product inventory and a chart showing each product’s share of retail value'),
        containImage: true,
        description: 'I organized an inventory of safety products and charted each product’s share of the total retail value.',
        links: [
          { label: 'Open in Google Sheets', href: 'https://docs.google.com/spreadsheets/d/1Ai24OMSi3CpiLz5ixhmldWpUtdcim73BKLZhEIytATY/edit' },
          { label: 'View screenshot', href: autoramaImage },
        ],
      },
    ],
  },
  {
    id: 'writing',
    title: 'Writing & Communication',
    items: [
      {
        title: 'Progressive Enhancement',
        cardContext: 'IT Indigo Blog',
        description: 'I explain how semantic HTML, CSS, and JavaScript work in layers for readers who are new to web development.',
        links: [
          { label: 'Read the post', href: `${courseworkBlog}/2026/03/02/progressive-enhancement/` },
          { label: 'Read the PDF', href: `${courseworkSite}/writing-1/progressive-enhancement.pdf` },
        ],
      },
      {
        title: 'Image Optimization',
        cardContext: 'IT Indigo Blog',
        description: 'I describe how image sizes and formats affect page performance and how Lighthouse helps identify opportunities to improve it.',
        links: [
          { label: 'Read the post', href: `${courseworkBlog}/2026/02/12/image-optimization/` },
          { label: 'Read the PDF', href: `${courseworkSite}/writing-2/image-optimization.pdf` },
        ],
      },
      {
        title: 'Buffalo River Individual Reflection',
        cardContext: 'Teamwork Reflection',
        description: 'I reflect on my contributions to the Buffalo River Getaway team and what I learned about collaborating on a website.',
        links: [{ label: 'Read the reflection PDF', href: `${courseworkSite}/soft-skills-1/Buffalo-River-Individual-Reflection.pdf` }],
      },
      {
        title: 'Peer Feedback and Project Reflection',
        cardContext: 'Project Reflection',
        description: 'I explain how I evaluated classmates’ suggestions and used their feedback to improve the Lake Ouachita site.',
        links: [
          { label: 'Read the post', href: `${courseworkBlog}/2026/03/19/peer-feedback-and-project-reflection/` },
          { label: 'Read the PDF', href: `${courseworkSite}/soft-skills-2/peer-feedback-and-project-reflection.pdf` },
        ],
      },
    ],
  },
];
