import About from "@/components/About";
import Amenities from "@/components/Amenities";
import Booking from "@/components/Booking";
import Explore from "@/components/Explore";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Highlights from "@/components/Highlights";
import Location from "@/components/Location";
import Navbar from "@/components/Navbar";
import Pool from "@/components/Pool";
import Rooms from "@/components/Rooms";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Amenities />
        <Pool />
        <Rooms />
        <Gallery />
        <Explore />
        <Location />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
