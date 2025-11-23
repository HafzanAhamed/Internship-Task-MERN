
import { useState } from "react";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";

function App() {
  const [headerData, setHeaderData] = useState({
    title: "My Awesome Dashboard",
    image: "",
  });

  const [navbarData, setNavbarData] = useState({
    links: [
      { label: "Home", url: "/" },
      { label: "About", url: "/about" },
      { label: "Contact", url: "/contact" },
    ],
  });

  const [footerData, setFooterData] = useState({
    email: "example@email.com",
    phone: "+1 234 567 890",
    address: "123 Main Street, City",
  });

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      <Navbar links={navbarData.links} />
      <Header title={headerData.title} image={headerData.image} />
      <Dashboard
        headerData={headerData}
        setHeaderData={setHeaderData}
        navbarData={navbarData}
        setNavbarData={setNavbarData}
        footerData={footerData}
        setFooterData={setFooterData}
      />
      <Footer
        email={footerData.email}
        phone={footerData.phone}
        address={footerData.address}
      />
    </div>
  );
}

export default App;
