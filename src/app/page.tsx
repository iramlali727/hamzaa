import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Home Section */}
      <section id="home" className="flex-1 p-10 bg-gray-100">
        <h2 className="text-3xl font-bold mb-4">Welcome to BuildCo</h2>
        <p className="text-lg text-gray-700">
          We specialize in modern construction projects, ensuring safety,
          durability, and innovative designs.
        </p>
        <img
          src="cons.jpg"
          alt="Construction Building"
          className="mt-6 rounded-lg shadow-lg"
        />
      </section>

      {/* About Section */}
      <section id="about" className="p-10 bg-white">
        <h2 className="text-2xl font-bold mb-4">About Us</h2>
        <p className="text-gray-700">
          BuildCo is a trusted construction company with years of experience
          delivering high-quality infrastructure, commercial, and residential
          projects.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="p-10 bg-gray-100">
        <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
        <p>Email: info@buildco.com</p>
        <p>Phone: +92 300 1234567</p>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
