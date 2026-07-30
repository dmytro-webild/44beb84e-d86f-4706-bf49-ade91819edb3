import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import FeaturesAttributeCards from '@/components/sections/features/FeaturesAttributeCards';
import { BedDouble, Waves, Wifi, Car, Star } from "lucide-react";

export default function ProductsPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="large"
        background="aurora"
        cardStyle="gradient-mesh"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleCentered
            navItems={[
              { name: "Home", href: "/" },
              { name: "Products", href: "/products" },
              { name: "About", href: "/#about" },
              { name: "Contact", href: "/#contact" }
            ]}
            brandName="Villa Juric"
          />
        </div>

        <div id="products" data-section="products">
          <FeaturesAttributeCards
            tag="Naši apartmani"
            title="Naša ponuda smještaja"
            description="Istražite naše prostrane i udobne apartmane idealne za vaš odmor."
            items={[
              { title: "Apartman 1", tags: "4 osobe, pogled more", badge: "Dostupno", details: [{ icon: BedDouble, label: "Kreveti", value: 2 }, { icon: Waves, label: "Pogled", value: "More" }], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1778414609045-ece64xm9.avif?_wi=1" },
              { title: "Apartman 2", tags: "2 osobe, terasa", badge: "Dostupno", details: [{ icon: BedDouble, label: "Kreveti", value: 1 }, { icon: Star, label: "Kategorija", value: "4*" }], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1785427446727-hkczx8of.avif" },
              { title: "Apartman 3", tags: "3 osobe, balkon", badge: "Zauzeto", details: [{ icon: Wifi, label: "Wi-Fi", value: "Brzi" }, { icon: Car, label: "Parking", value: "Da" }], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1785427504311-zyaxrjuq.avif" },
              { title: "Apartman 4", tags: "2 osobe, mirno", badge: "Dostupno", details: [{ icon: Waves, label: "Pogled", value: "Vrt" }, { icon: Wifi, label: "Wi-Fi", value: "Da" }], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1785427560333-r34oolx1.avif" },
              { title: "Apartman 5", tags: "4 osobe, komfor", badge: "Dostupno", details: [{ icon: BedDouble, label: "Kreveti", value: 2 }, { icon: Car, label: "Parking", value: "Da" }], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1778503172169-9vs3k1kb.jpg" },
              { title: "Apartman 6", tags: "5 osoba, prostrano", badge: "Dostupno", details: [{ icon: BedDouble, label: "Kreveti", value: 3 }, { icon: Waves, label: "Pogled", value: "More" }], imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1778414609045-ece64xm9.avif?_wi=2" }
            ]}
            textAnimation="fade-blur"
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBaseCard
            brandName="Villa Juric"
            columns={[
              { title: "Navigacija", items: [{ label: "Home", href: "/" }, { label: "Products", href: "/products" }] },
              { title: "Kontakt", items: [{ label: "0913021997", href: "tel:0913021997" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}