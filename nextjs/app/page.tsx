import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Manifesto from '@/components/sections/Manifesto';
import Selection from '@/components/sections/Selection';
import Strands from '@/components/sections/Strands';
import Premiere from '@/components/sections/Premiere';
import Jury from '@/components/sections/Jury';
import Submit from '@/components/sections/Submit';
import Venues from '@/components/sections/Venues';
import Faq from '@/components/sections/Faq';
import Passes from '@/components/sections/Passes';
import Contact from '@/components/sections/Contact';
import SiteFooter from '@/components/sections/SiteFooter';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Manifesto />
        <Selection />
        <Strands />
        <Premiere />
        <Jury />
        <Submit />
        <Venues />
        <Faq />
        <Passes />
        <Contact />
      </main>
      <SiteFooter />
      <Motion />
    </>
  );
}
