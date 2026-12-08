// Lightweight project list — only heroImages loaded here.
// Used by Projects page and Home "Selected Works" section.
// Full gallery images stay in data.ts (loaded only when a project detail page opens).

// Desktop hero images
import maisonElanCard from "../assets/projects/MaisonElan.png";
import houSansargHero from "/assets/projects/Sansarg1.png";
const resVilla58Hero = "/assets/Villa58Heroimage.png";
import resVilla201dHero from "../assets/projects/res-villa-201d-hd3.webp";
import resKangsCard from "../assets/projects/TheKangsJI.png";
import resVilla361Hero from "../assets/projects/villa361PDHero20.webp";
import resSupreetHero from "../assets/Col.SupreetResidence.png";
import schOakwoodHero from "../assets/projects/OAKWODDSCHOOL1.webp";
import panchkulaHero from "../assets/PanchkulaHousing.webp";
import hou3PMDCHero from "../assets/projects/3PMDCPanchkula.webp";
import houUnwalledHero from "../assets/projects/Unwalledimageproject.webp";
import comDevraArchHero from "../assets/projects/DevraArchitects.png";
import comFortofinoHero from "../assets/projects/com-fortofino-1.avif";
const comTallTreeManaliHero = "/assets/projects/TheManaliTreeHeroimg.png";
const comTallTreeManaliCard = "/assets/projects/TallTreeManaliProjImg.png";
import comParkQueenHero from "../assets/TheParkQueen.png";
const comYorkBuildersHero = "/assets/projects/YORKBUILDERSHomeimg.png";
const fhGillsHero = "/assets/GillFarmhouseNeww.png";
const fhGillsMobileHero = "/assets/GillFarmhouseMobilerisHero.png";
import hosCgHero from "../assets/projects/hos-cg-1.avif";
import hplHero from "../assets/projects/HPL.webp";
import res121122Hero from "../assets/projects/121&122Hero.png";
const res121122Card = "/assets/Villa121&122Proj.png";
import resMidhasHero from "../assets/TheMidhaJIIHeriImage.png";
// Minz hero image (file ka asli naam apostrophe ke saath)
import resMinzsHero from "../assets/TheMinz'sHeroImage.png";
import resVilla303Hero from "../assets/projects/Villa303HeroSlider.webp";
import resSaurabhGuptaHero from "../assets/projects/SaurabhGuptaResidentialHero.png";
import fhNagraHero from "../assets/projects/fh-nagra-1.avif";
import schJpHero from "../assets/JPInternationalSchoolHero.png";

// Mobile hero images (public/assets/projects/)
const P = "/assets/projects/";
const maisonElanHeroMobile = P + "MaisonElanMobileImageeee.png";
const resVilla361HeroMobile = P + "resVilla361HeroMobile.png";
const resSupreetHeroMobile = P + "ColSupreetJiMobilerisponsiveimg.png";
const schOakwoodHeroMobile = P + "TheOakwoodSchoolMobilerisponsiveimg.png";
const hou3PMDCHeroMobile = P + "3PMDCPanchkulaMobileImg.png";
const houUnwalledHeroMobile = P + "Unwalledimagemobileview.webp";
const comDevraArchHeroMobile = P + "DevraArchitectsMobileRisImg.png";
const comFortofinoHeroMobile = P + "FortoFinoMobilerisponsiveimg.png";
const res121122HeroMobile = P + "121%26122Moilerisponsive.png";
const resMinzsHeroMobile = P + "TheMinzSMobilerisponsiveimage.png";
const resVilla303HeroMobile = P + "Villa303Risponsiveimg.webp";
const houSansargHeroMobile = P + "SansargMobileviewimg.png";
const resSaurabhGuptaHeroMobile = P + "SaurabhGuptaResidentialHeroMobile.png";
const comParkQueenHeroMobile = P + "TheParkQueenMobileRisponsiveImage.png";
const schJpHeroMobile = P + "J PInternationalMobilerisponsiveImage.png";

export interface ProjectCard {
  id: string;
  title: string;
  category: string;
  location: string;
  year: string;
  heroImage: string;
  mobileHeroImage?: string;
  cardImage?: string;
  cardMirror?: boolean;
  cardAspectRatio?: string;
  cardPosition?: string;
  cardFit?: "cover" | "contain";
  cardBg?: string;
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
    cardImage: res121122Card,
    cardAspectRatio: "4 / 3",
    cardPosition: "center center",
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
    heroImage: maisonElanCard,
    cardImage: maisonElanCard,
    mobileHeroImage: maisonElanHeroMobile,
    heroShowFull: true,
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
    heroImage: resKangsCard,
    cardImage: resKangsCard,
    cardMirror: true,
  },
  {
    id: "col-supreet",
    title: "Col. Supreet Residence",
    category: "Residential",
    location: "Mohali, Punjab",
    year: "2023",
    heroImage: resSupreetHero,
    mobileHeroImage: resSupreetHeroMobile,
    heroShowFull: true,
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
    cardPosition: "center center",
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
    cardMirror: true,
  },
  {
    id: "the-park-queen",
    title: "The Park Queen",
    category: "Commercial",
    location: "Rohtak",
    year: "2023",
    heroImage: comParkQueenHero,
    mobileHeroImage: comParkQueenHeroMobile,
    cardPosition: "center center",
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
    mobileHeroImage: schJpHeroMobile,
  },
];