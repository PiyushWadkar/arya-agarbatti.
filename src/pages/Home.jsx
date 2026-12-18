import Page from '../components/Page.jsx';import Hero from '../sections/Hero.jsx';import {Marquee,BrandIntro,Collection,Featured,Experience,AboutPreview,Why,ContactPreview} from '../sections/Sections.jsx';
export default function Home({ready}){return <Page title="Home"><Hero ready={ready}/><Marquee/><BrandIntro/><Collection/><Featured/><Experience/><AboutPreview/><Why/><ContactPreview/></Page>;}
