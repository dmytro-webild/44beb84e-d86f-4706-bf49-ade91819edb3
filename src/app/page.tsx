"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Home, Phone, Mail } from "lucide-react";

export default function LandingPage() {
  const toggleLanguage = () => {
    const currentLang = document.documentElement.lang;
    const newLang = currentLang === "en" ? "hr" : "en";
    document.documentElement.lang = newLang;
    alert("Language switched to " + newLang.toUpperCase() + ".");
  };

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
              { name: "Home", id: "hero" },
              { name: "About", id: "about" },
              { name: "Features", id: "features" },
              { name: "Contact", id: "contact" },
              { name: "EN/HR", id: "#" }
            ]}
            brandName="Villa Juric"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroLogoBillboard
            background={{ variant: "plain" }}
            logoText="Villa Juric Crikvenica"
            description="Vaša oaza mira s pogledom na more. Uživajte u udobnosti naših apartmana uz ljubaznu obiteljsku atmosferu. "
            buttons={[{ text: "Rezervirajte smještaj", href: "#contact" }]}
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1778414609045-ece64xm9.avif"
            mediaAnimation="slide-up"
          />
        </div>

        <div id="about" data-section="about">
          <TestimonialAboutCard
            tag="Naša priča"
            title="Dobrodošli u Villa Juric"
            description="Smještena u mirnom dijelu Crikvenice, Villa Juric nudi savršen spoj privatnosti i gostoljubivosti. Naš cilj je pružiti vam nezaboravan odmor uz personalizirani pristup."
            subdescription="S velikih balkona pruža se predivan pogled na more, a naši apartmani su dizajnirani da se osjećate kao kod kuće."
            icon={Home}
            imageSrc="https://storage.googleapis.com/webild/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1785427423780-arogryko.avif"
            mediaAnimation="blur-reveal"
            useInvertedBackground={true}
          />
        </div>

        <div id="features" data-section="features">
          <FeatureCardThree
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="three-columns-all-equal-width"
            useInvertedBackground={false}
            features={[
              { title: "Pogled na more", description: "Veliki balkoni s očaravajućim pogledom na Kvarner.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1778414609045-ece64xm9.avif" },
              { title: "Gostoljubivi domaćini", description: "Tu smo za vas u svakom trenutku tijekom vašeg boravka.", imageSrc: "https://storage.googleapis.com/webild/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1785427446727-hkczx8of.avif" },
              { title: "Urednost i komfor", description: "Dobro opremljeni apartmani za bezbrižan odmor.", imageSrc: "https://storage.googleapis.com/webild/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1785427504311-zyaxrjuq.avif" },
              { title: "Besplatan Wi-Fi", description: "Brzi internet dostupan u cijelom objektu.", imageSrc: "https://storage.googleapis.com/webild/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1785427560333-r34oolx1.avif" },
              { title: "Privatni parking", description: "Osiguran parking prostor za sve naše goste.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1778503172169-9vs3k1kb.jpg" }
            ]}
            title="Što nudimo?"
            description="Naši apartmani su opremljeni za vaš potpuni komfor."
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialCardTen
            textboxLayout="default"
            useInvertedBackground={true}
            testimonials={[
              { id: "1", title: '"Mega Aussicht
Es ist genau wie auf den Bildern. Mega Aussicht! Fernglas ist Pflicht (Delfine beobachten). Von Strand nach oben laufen ist etwas anstrengend aber es lohnt sich. Wir kommen wieder"
Nevjerojatan pogled! Točno je kao na slikama. Nevjerojatan pogled! Dalekozor je obavezan (za promatranje dupina). Šetnja od plaže prema gore je malo naporna, ali vrijedi. Vratit ćemo se!', quote: "Odličan pogled i ljubazni domaćini!", name: "Alexander Reinke, Lage Germany", role: "Gost", imageSrc: "https://storage.googleapis.com/webild/users/user_3D8m7fbPJLZ4gl0tzPm4TbM9ONO/uploaded-1785436175082-6kx2ovi2.avif" },
              { id: "2", title: "Uredno i čisto", quote: "Apartman je bio besprijekorno čist.", name: "Marko", role: "Gost", imageSrc: "http://img.b2bpic.net/free-photo/man-with-headphones-relaxing-outdoors_23-2148739306.jpg" },
              { id: "3", title: "Mirna lokacija", quote: "Savršeno za odmor od gradske vreve.", name: "Ivana", role: "Gost", imageSrc: "http://img.b2bpic.net/free-photo/cheerful-woman-straw-hat-having-fun-stretches-hands-camera_273443-595.jpg" },
              { id: "4", title: "Preporuka", quote: "Vratit ćemo se sigurno!", name: "Petar", role: "Gost", imageSrc: "http://img.b2bpic.net/travel-concept-close-up-portrait-young-beautiful-attractive-girl-wtih-trendy-hat-smiling-white-b_1258-110449.jpg" },
              { id: "5", title: "Odlično iskustvo", quote: "Sve pohvale za gostoprimstvo.", name: "Sara", role: "Gost", imageSrc: "http://img.b2bpic.net/restful-carefree-teenage-boy-with-trendy-mustache-beard-lies-green-lawn-near-his-skateboard_273609-8761.jpg" }
            ]}
            title="Što kažu naši gosti"
            description="Iskustva gostiju koji su boravili kod nas."
          />
        </div>

        <div id="faq" data-section="faq">
          <FaqDouble
            textboxLayout="default"
            useInvertedBackground={false}
            faqs={[
              { id: "1", title: "Gdje se nalazi Villa Juric?", content: "Nalazimo se u mirnijem dijelu Crikvenice.  Adresa: Ul. Drage Gervaisa 13" },
              { id: "2", title: "Je li klima uključena?", content: "Klima se uključuje u cijenu." },
              { id: "3", title: "Koliko je daleko plaža?", content: "Ugodna šetnja nizbrdo do mora traje oko 5-10  minuta." },
              { id: "4", title: "Primaju li se kućni ljubimci?", content: "Molimo kontaktirajte nas unaprijed ako želite dovest ljubimca" },
              { id: "5", title: "Kako rezervirati smještaj?", content: "Rezervaciju možete izvršiti putem stranice traum-ferienwohnungen.de." }
            ]}
            title="Česta pitanja"
            description="Sve što vas zanima o boravku kod nas."
            faqsAnimation="slide-up"
          />
        </div>

        <div id="socialProof" data-section="socialProof">
          <SocialProofOne
            textboxLayout="default"
            useInvertedBackground={true}
            names={["Crikvenica", "Kvarner", "Jadran", "Villa Juric", "Hrvatska", "Turizam", "Odmor"]}
            title="Naši partneri i lokacije"
            description="Ponosni smo na našu ponudu."
            showCard={true}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactCTA
            useInvertedBackground={false}
            background={{ variant: "plain" }}
            tag="Kontaktirajte nas"
            title="Rezervirajte svoj termin"
            description="Kontaktirajte nas izravno za najbolje cijene i dostupnost vašeg termina:traum-ferienwohnungen.de | crikvenicaapartment@gmail.com"
            buttons={[{ text: "Pošaljite upit", href: "mailto:crikvenicaapartment@gmail.com" }]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterBaseCard
            logoText="Villa Juric"
            columns={[
              { title: "Smještaj", items: [{ label: "Apartmani", href: "#features" }, { label: "Lokacija", href: "#" }] },
              { title: "Kontakt info", items: [{ label: "0913021997", href: "tel:0913021997" }, { label: "crikvenicaapartment@gmail.com", href: "mailto:crikvenicaapartment@gmail.com" }] },
              { title: "Informacije", items: [{ label: "Kontakt", href: "#contact" }, { label: "Recenzije", href: "#testimonials" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}