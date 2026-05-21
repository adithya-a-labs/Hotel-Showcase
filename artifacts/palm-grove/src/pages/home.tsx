import { Layout } from "@/components/layout";
import { Hero, TrustBar, About } from "@/components/sections/HomeSections1";
import { Experiences, Gallery, Rooms } from "@/components/sections/HomeSections2";
import { Explore, Host, Testimonials, FinalCTA } from "@/components/sections/HomeSections3";

export default function HomePage() {
  return (
    <Layout>
      <Hero />
      <TrustBar />
      <About />
      <Experiences />
      <Gallery />
      <Rooms />
      <Explore />
      <Host />
      <Testimonials />
      <FinalCTA />
    </Layout>
  );
}
