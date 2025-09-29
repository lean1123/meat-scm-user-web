import BenefitsSection from "./BenefitsSection";
import RegistrationForm from "./RegistrationForm";

function TrialRegistration() {
  return (
    <section
      className="flex items-center justify-center min-h-screen"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, rgba(245, 245, 245, 0.8), rgba(245, 245, 245, 0.6)), url('https://images.pexels.com/photos/1094544/pexels-photo-1094544.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center">
        <BenefitsSection />

        <RegistrationForm />
      </div>
    </section>
  );
}

export default TrialRegistration;
