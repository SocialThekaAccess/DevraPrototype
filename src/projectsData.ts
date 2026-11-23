// Lightweight project list — only heroImages loaded here.
// Used by Projects page and Home "Selected Works" section.
// Full gallery images stay in data.ts (loaded only when a project detail page opens).

// Desktop hero images (src/assets se bundle hoti hain)
import maisonElanHero from "../assets/projects/MaisonElanSliderimage.webp";
import houSansargHero from "/assets/projects/Sansarg1.png";
// Villa 58 card: landscape image (public/assets se) — purani Villa58heroimg.webp portrait thi, isliye cut / blue patti aa rahi thi
const resVilla58Hero = "/assets/Villa58Heroimage.png";
import resVilla201dHero from "../assets/projects/res-villa-201d-hd3.webp";
import resKangsHero from "../assets/projects/TheKangs2.webp";
import resVilla361Hero from "../assets/projects/villa361PDHero20.webp";
import resSupreetHero from "../assets/projects/Lt.ColSupreetSinghHome.webp";
import schOakwoodHero from "../assets/projects/OAKWODDSCHOOL1.webp";
import panchkulaHero from "../assets/PanchkulaHousing.webp";
import hou3PMDCHero from "../assets/projects/3PMDCPanchkula.webp";
import houUnwalledHero from "../assets/projects/Unwalledimageproject.webp";
import comDevraArchHero from "../assets/projects/DevraArchitects.png";
import comFortofinoHero from "../assets/projects/com-fortofino-1.avif";
const comTallTreeManaliHero = "/assets/projects/TheManaliTreeHeroimg.png";
const comTallTreeManaliCard = "/assets/projects/TallTreeManaliProjImg.png";
const comParkQueenHero = "/assets/TheQueenPrkHome.png";
const comYorkBuildersHero = "/assets/projects/YORKBUILDERSHomeimg.png";
const comYorkBuildersMobileHero = "/assets/YORKBUILDERSMobilerisHero.png";
// Gill's Farmhouse: nayi image (data.ts wali same file) -> detail page aur Projects card dono pe same
const fhGillsHero = "/assets/GillFarmhouseNeww.png";
const fhGillsMobileHero = "/assets/GillFarmhouseMobilerisHero.png";
import hosCgHero from "../assets/projects/hos-cg-1.avif";
import hplHero from "../assets/projects/HPL.webp";
import res121122Hero from "../assets/projects/121&122Hero.png";
// 121 & 122 ka Projects page card image (public/assets/Villa121&122Proj.png)
const res121122Card = "/assets/Villa121&122Proj.png";
import resMidhasHero from "../assets/projects/THEMidhasHero.webp";
const resMinzsHero = "/assets/TheMinzHousehero.png";
import resVilla303Hero from "../assets/projects/Villa303HeroSlider.webp";
import resSaurabhGuptaHero from "../assets/projects/SaurabhGuptaResidentialHero.png";
import fhNagraHero from "../assets/projects/fh-nagra-1.avif";
import schJpHero from "../assets/projects/sch-jp-3.avif";

// Mobile hero images: public/assets/projects/ se seedhe URL (build crash nahi hota,
// space ya & wale naam bhi chalte hain). Files public/assets/projects/ mein honi chahiye.
const P = "/assets/projects/";
const maisonElanHeroMobile = P + "MaisonElanMobileImage.png";
const resVilla361HeroMobile = P + "resVilla361HeroMobile.png";
const resSupreetHeroMobile = P + "ColSupreetJiMobilerisponsiveimg.png";
const schOakwoodHeroMobile = P + "TheOakwoodSchoolMobilerisponsiveimg.png";
const hou3PMDCHeroMobile = P + "3PMDCPanchkulaMobileImg.png";
const houUnwalledHeroMobile = P + "Unwalledimagemobileview.webp";
const comDevraArchHeroMobile = P + "DevraArchitectsMobileRisImg.png";
const comFortofinoHeroMobile = P + "FortoFinoMobilerisponsiveimg.png";
const res121122HeroMobile = P + "121%26122Moilerisponsive.png";
const resMinzsHeroMobile = P + "TheMinzsMobileris.png";
const resVilla303HeroMobile = P + "Villa303Risponsiveimg.webp";
const houSansargHeroMobile = P + "SansargMobileviewimg.png";
const resSaurabhGuptaHeroMobile = P + "SaurabhGuptaResidentialHeroMobile.png";

export interface ProjectCard {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  heroImage: string;
  mobileHeroImage?: string;
  cardImage?: string; // Projects page card pe alag image (hero ki jagah), optional
  cardMirror?: boolean; // true = card pe poori image, bachi jagah usi image ki mirror copy se bhari (crop/patti nahi)
  cardAspectRatio?: string;
  cardPosition?: string;
  cardFit?: "cover" | "contain"; // "contain" = poori image dikhe, crop nahi (card pe)
  cardBg?: string; // "contain" ke bars ka background color
  // Detail page ka desktop hero poori screen bhare, building poori dikhe (beech mein asli image,
  // dono side mirror copy). Card pe iska koi asar nahi hota.
  heroShowFull?: boolean;
}

export const PROJECT_CARDS: ProjectCard[] = [
  {
    id: "villa-361",
    title: "Villa 361",
    category: "Residential",
    location: "New Chandigarh",
    year: "2024",
    heroImage: resVilla361Hero,
    mobileHeroImage: resVilla361HeroMobile,
  },
  {
    id: "121-122",
    title: "121 & 122",
    category: "Residential",
    location: "PH-1 OMAXE, New Chandigarh",
    year: "2024",
    heroImage: res121122Hero,
    mobileHeroImage: res121122HeroMobile,
    // FIX: card pe 4:3 padded image -> card ki height baaki cards (Villa 361, UNWALLED) jaisi,
    // aur ghar poora dikhega (koi corner / top / bottom cut nahi).
    cardImage: res121122Card,
    cardAspectRatio: "4 / 3",
    cardPosition: "center center",
    // Detail page ka desktop hero poori screen bhare aur ghar poora dikhe (beech mein asli image, dono side mirror copy)
    heroShowFull: true,
  },
  {
    id: "unwalled-housing",
    title: "UNWALLED",
    category: "Residential",
    location: "New Chandigarh",
    year: "2026",
    heroImage: houUnwalledHero,
    mobileHeroImage: houUnwalledHeroMobile,
  },
  {
    id: "villa-303",
    title: "Villa 303",
    category: "Residential",
    location: "PH-1 Cassia, New Chandigarh",
    year: "2023",
    heroImage: resVilla303Hero,
    mobileHeroImage: resVilla303HeroMobile,
  },
  {
    id: "3p-mdc-panchkula",
    title: "3P MDC Panchkula",
    category: "Residential",
    location: "3P MDC Panchkula",
    year: "2026",
    heroImage: hou3PMDCHero,
    mobileHeroImage: hou3PMDCHeroMobile,
    // FIX: card pe portrait wali image (poori width dikhti hai) -> koi side se cut nahi, koi khaali jagah nahi
    cardImage: hou3PMDCHeroMobile,
    cardPosition: "center center",
  },
  {
    id: "panchkula-housing",
    title: "Panchkula Housing",
    category: "Housing",
    location: "Panchkula",
    year: "2021",
    heroImage: panchkulaHero,
  },
  {
    id: "maison-elan",
    title: "Maison Élan",
    category: "Residential",
    location: "Omaxe, New Chandigarh",
    year: "2025",
    heroImage: maisonElanHero,
    mobileHeroImage: maisonElanHeroMobile,
  },
  {
    id: "sansarg",
    title: "Sansarg",
    category: "Housing",
    location: "Patiala, Punjab",
    year: "2022",
    heroImage: houSansargHero,
    mobileHeroImage: houSansargHeroMobile,
  },
  {
    id: "villa-58",
    title: "Villa 58",
    category: "Residential",
    location: "Sector 58, Mohali",
    year: "2023",
    heroImage: resVilla58Hero,
    cardPosition: "center center",
  },
  {
    id: "villa-201d",
    title: "Villa 201D",
    category: "Residential",
    location: "Chandigarh",
    year: "2022",
    heroImage: resVilla201dHero,
  },
  {
    id: "the-kangs",
    title: "The Kangs",
    category: "Residential",
    location: "DLF, New Chandigarh",
    year: "2025",
    heroImage: resKangsHero,
  },
  {
    id: "col-supreet",
    title: "Col. Supreet Residence",
    category: "Residential",
    location: "Mohali, Punjab",
    year: "2023",
    heroImage: resSupreetHero,
    mobileHeroImage: resSupreetHeroMobile,
  },
  {
    id: "the-midhas",
    title: "The Midha's",
    category: "Residential",
    location: "PH-3 Cassia, New Chandigarh",
    year: "2025",
    heroImage: resMidhasHero,
  },
  {
    id: "the-minzs",
    title: "The Minz's",
    category: "Residential",
    location: "PH-3 Cassia, New Chandigarh",
    year: "2024",
    heroImage: resMinzsHero,
    mobileHeroImage: resMinzsHeroMobile,
    // FIX: TheMinzgrid.png + contain + sky-blue bg hata diya (upar/neeche blur wahi se aa raha tha).
    // Ab card pe seedha hero image cover mein dikhegi.
    cardPosition: "center center",
    // Detail page ka desktop hero poori screen bhare aur ghar poora dikhe
    // (beech mein asli image, dono side mirror copy) -> upar/neeche se cut nahi hoga
    heroShowFull: true,
  },
  {
    id: "saurabh-gupta-residential",
    title: "Saurabh Gupta Residential",
    category: "Residential",
    location: "Rohtak",
    year: "2025",
    heroImage: resSaurabhGuptaHero,
    mobileHeroImage: resSaurabhGuptaHeroMobile,
  },
  {
    id: "oakwood-school",
    title: "MS Public School",
    category: "Schools",
    location: "UP",
    year: "2020",
    heroImage: schOakwoodHero,
    mobileHeroImage: schOakwoodHeroMobile,
  },
  {
    id: "devra-architects",
    title: "Devra Architects",
    category: "Commercial",
    location: "PH-1 Cassia, New Chandigarh",
    year: "2025",
    heroImage: comDevraArchHero,
    mobileHeroImage: comDevraArchHeroMobile,
  },
  {
    id: "fortofino",
    title: "FortoFino",
    category: "Commercial",
    location: "Srinagar",
    year: "2024",
    heroImage: comFortofinoHero,
    mobileHeroImage: comFortofinoHeroMobile,
  },
  {
    id: "tall-tree-manali",
    title: "Tall Tree Manali",
    category: "Commercial",
    location: "Manali",
    year: "2025",
    heroImage: comTallTreeManaliHero,
    cardImage: comTallTreeManaliCard,
    // FIX: poori image dikhegi, koi side se cut nahi; bachi jagah mirror se bhar jayegi
    cardMirror: true,
  },
  {
    id: "the-park-queen",
    title: "The Park Queen",
    category: "Commercial",
    location: "Rohtak",
    year: "2023",
    heroImage: comParkQueenHero,
    // FIX: card pe ab cover (kaali patti nahi). 16:9 image 4:3 card mein cover hone par
    // building poori dikhti hai, sirf side ke palm trees thode kat'te hain.
    cardPosition: "center center",
    // Detail page ka hero poori screen bhare aur building poori dikhe (scroll nahi)
    heroShowFull: true,
  },
  {
    id: "york-builders",
    title: "YORK BUILDERS",
    category: "Commercial",
    location: "Rohtak",
    year: "2024",
    heroImage: comYorkBuildersHero,
  },
  {
    id: "gills-farmhouse",
    title: "Gill's Farmhouse",
    category: "Farm Houses",
    location: "Baddi Road",
    year: "2020",
    heroImage: fhGillsHero,
    mobileHeroImage: fhGillsMobileHero,
  },
  {
    id: "castle-grey",
    title: "Castle Grey",
    category: "Commercial",
    location: "Rohtak, Haryana",
    year: "2019",
    heroImage: hosCgHero,
  },
  {
    id: "hlp-project",
    title: "HLP Project",
    category: "Commercial",
    location: "Punjab",
    year: "2024",
    heroImage: hplHero,
  },
  {
    id: "nagra-farmhouse",
    title: "Nagra Farmhouse",
    category: "Farm Houses",
    location: "Punjab",
    year: "2023",
    heroImage: fhNagraHero,
  },
  {
    id: "jp-international",
    title: "J P International",
    category: "Schools",
    location: "Punjab",
    year: "2023",
    heroImage: schJpHero,
  },
];