import PageTransition from '../components/ui/PageTransition';
import Seo from '../components/ui/Seo';
import Hero from '../components/home/Hero';
import SkillsMarquee from '../components/home/SkillsMarquee';
import Manifesto from '../components/home/Manifesto';
import FeaturedWork from '../components/home/FeaturedWork';
import Services from '../components/home/Services';

export default function Home() {
  return (
    <PageTransition>
      <Seo />
      <Hero />
      <SkillsMarquee />
      <Manifesto />
      <FeaturedWork />
      <Services />
    </PageTransition>
  );
}
