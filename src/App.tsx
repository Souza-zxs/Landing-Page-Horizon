
import AmbientBackground from "./components/AmbientBackground";
import Hero from "./components/Hero";
import Problems from "./components/Problems";
import About from "./components/About";
import HorizonCyber from "./components/HorizonCyber";
import SolutionsTeaser from "./components/SolutionsTeaser";
import Ecosystem from "./components/Ecosystem";
import Results from "./components/Results";
import Services from "./components/Services";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import PropostasList from "./components/PropostasList";
import PropostaForm from "./components/PropostaForm";
import PropostaPublica from "./components/PropostaPublica";
import CyberPage from "./components/cyber/CyberPage";
import SolucoesPage from "./components/solucoes/SolucoesPage";
import DiagnosticoPage from "./components/diagnostico/DiagnosticoPage";
import { itamaraca } from "./components/diagnostico/data";
import InsightPage from "./components/diagnostico/InsightPage";
import InsightEscopoPage from "./components/diagnostico/InsightEscopoPage";
import Plano2027Page from "./components/diagnostico/Plano2027Page";
import ZyraComercialPage from "./components/diagnostico/ZyraComercialPage";

function App() {
  const pathname = window.location.pathname;

  if (pathname === "/solucoes" || pathname === "/solucoes/") {
    return <SolucoesPage />;
  }

  if (pathname === "/cyber" || pathname === "/cyber/") {
    return <CyberPage />;
  }

  if (pathname === "/diagnostico/itamaraca" || pathname === "/diagnostico/itamaraca/") {
    return <DiagnosticoPage d={itamaraca} />;
  }

  if (pathname === "/diagnostico/insight" || pathname === "/diagnostico/insight/") {
    return <InsightPage />;
  }

  if (pathname === "/diagnostico/insight/proposta" || pathname === "/diagnostico/insight/proposta/") {
    // Link já enviado continua valendo, agora no modelo de proposta.
    return <PropostaPublica slug="insight-os" />;
  }
  if (pathname === "/diagnostico/insight/escopo" || pathname === "/diagnostico/insight/escopo/") {
    return <InsightEscopoPage />;
  }

  if (pathname === "/diagnostico/horizon-2027" || pathname === "/diagnostico/horizon-2027/") {
    return <Plano2027Page />;
  }

  if (pathname === "/diagnostico/zyra-hdm" || pathname === "/diagnostico/zyra-hdm/") {
    return <ZyraComercialPage />;
  }

  if (pathname === "/dashboard") {
    return <Dashboard />;
  }

  if (pathname === "/dashboard/propostas") {
    return <PropostasList />;
  }

  if (pathname === "/dashboard/propostas/nova") {
    return <PropostaForm />;
  }

  if (pathname.startsWith("/proposta/")) {
    const slug = pathname.slice("/proposta/".length);
    return <PropostaPublica slug={slug} />;
  }

  return (
    <>
      <AmbientBackground />
      <div className="relative z-10">
        <Hero />
        <Problems />
        <About />
        <Services />
        <HorizonCyber />
        <SolutionsTeaser />
        <Ecosystem />
        <Results />
        <Process />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;
