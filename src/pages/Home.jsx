import Hero from '../components/hero/Hero';
import DripDivider from '../components/sections/DripDivider';
import ChapterOne from '../components/chapters/ChapterOne';
import ChapterTwo from '../components/chapters/ChapterTwo';
import ChapterThree from '../components/chapters/ChapterThree';
import ChapterFour from '../components/chapters/ChapterFour';
import BestSellers from '../components/sections/BestSellers';
import Categories from '../components/sections/Categories';
import Fresh from '../components/sections/Fresh';
import Gallery from '../components/sections/Gallery';
import Testimonials from '../components/sections/Testimonials';
import Celebrate from '../components/sections/Celebrate';

export default function Home() {
  return (
    <>
      <Hero />
      <DripDivider fill="#7B3F00" />
      <ChapterOne />
      <ChapterTwo />
      <ChapterThree />
      <DripDivider fill="#D2691E" />
      <ChapterFour />
      <BestSellers />
      <Categories />
      <Fresh />
      <Gallery />
      <Testimonials />
      <Celebrate />
    </>
  );
}
