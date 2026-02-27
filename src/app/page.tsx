import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import About from "@/components/landing/About";
import TechStack from "@/components/landing/TechStack";
import Projects from "@/components/landing/Projects";
import Certificates from "@/components/landing/Certificates";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

export default function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <About />
                <TechStack />
                <Projects />
                <Certificates />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
