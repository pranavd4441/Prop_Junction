import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import CommonRisks from "./components/CommonRisks";
import DocumentRepository from "./components/DocumentRepository";
import Services from "./components/Services";
import RiskAnalysisUpload from "./components/RiskAnalysisUpload";
import UserProfile from "./components/UserProfile";
import ContactUs from "./components/ContactUs";
import HelpButton from "./components/HelpButton";
import GetRiskAnalysis from "./components/GetRiskAnalysis";
function App() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <CommonRisks />
      <DocumentRepository />
      <Services />
      <RiskAnalysisUpload />
      <UserProfile />
      <ContactUs />
      <HelpButton />
      <GetRiskAnalysis />
    </>
  );
}

export default App;