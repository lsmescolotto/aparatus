import Image from "next/image";

import BarbershopItem from "@/components/barbershop-item";
import BookingItem from "@/components/booking-item";
import Footer from "@/components/footer";
import Header from "@/components/header";
import QuickSearch from "@/components/quick-search";
import {
  PageContainer,
  SectionContainer,
  SectionScroller,
  SectionTitle,
} from "@/components/ui/app";
import {getBarbershops, getPopularBarbershops} from "@/data/barbershops";
import banner from "@/public/banner.png";

export default async function Home() {
  const barbershops = await getBarbershops();
  const popularBarbershops = await getPopularBarbershops();

  console.log(barbershops);

  return (
    <div>
      <Header />
      <PageContainer>
        <QuickSearch />
        <Image
          src={banner}
          alt="banner"
          sizes="100vw"
          className="h-auto w-full rounded-lg"
        />

        <SectionContainer>
          <SectionTitle>Agendamentos</SectionTitle>
          <BookingItem />
        </SectionContainer>
        <SectionContainer>
          <SectionTitle>Barbearias</SectionTitle>
          <SectionScroller>
            {barbershops?.map((b) => (
              <BarbershopItem key={b.id} barbershop={b} />
            ))}
          </SectionScroller>
        </SectionContainer>
        <SectionContainer>
          <SectionTitle>Populares</SectionTitle>
          <SectionScroller>
            {popularBarbershops?.map((b) => (
              <BarbershopItem key={b.id} barbershop={b} />
            ))}
          </SectionScroller>
        </SectionContainer>
      </PageContainer>
      <Footer />
    </div>
  );
}
