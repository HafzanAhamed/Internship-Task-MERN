

import { useState, useRef } from "react";

const Dashboard = ({ headerData, setHeaderData, navbarData, setNavbarData, footerData, setFooterData }) => {
  const [localHeader, setLocalHeader] = useState(headerData);
  const [localNavbar, setLocalNavbar] = useState(navbarData);
  const [localFooter, setLocalFooter] = useState(footerData);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef();

  const handleFileClick = () => fileInputRef.current.click();

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "dashboard_preset");

    const res = await fetch("https://api.cloudinary.com/v1_1/dodnkn2if/image/upload", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    setUploading(false);
    setLocalHeader({ ...localHeader, image: data.secure_url });
  };

  const inputClasses = "w-full p-3 rounded-lg bg-gray-700 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500";
  const buttonClasses = "py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all w-full";
  const cardClasses = "bg-gray-800 p-6 rounded-2xl shadow-xl flex flex-col justify-between";

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <h1 className="text-4xl font-bold text-white text-center mb-6">Dashboard Controls</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* Header Card */}
        <div className={`${cardClasses}`}>
          <div className="space-y-4 flex-1">
            <h2 className="text-xl font-semibold text-white">Header</h2>
            <input
              type="text"
              value={localHeader.title}
              placeholder="Header Title"
              onChange={(e) => setLocalHeader({ ...localHeader, title: e.target.value })}
              className={inputClasses}
            />
            <button onClick={handleFileClick} className={buttonClasses}>
              {uploading ? "Uploading..." : "Choose Header Image"}
            </button>
            <input ref={fileInputRef} type="file" className="hidden" onChange={handleImageUpload} />
            {uploading && <p className="text-yellow-400 mt-2">Uploading...</p>}
          </div>
          <button className={`${buttonClasses} mt-4`} onClick={() => setHeaderData(localHeader)}>
            Save Changes
          </button>
        </div>

        {/* Navbar Card */}
        <div className={`${cardClasses}`}>
          <div className="space-y-4 flex-1">
            <h2 className="text-xl font-semibold text-white">Navbar</h2>
            {localNavbar.links.map((link, i) => (
              <div key={i} className="space-y-2">
                <input
                  type="text"
                  value={link.label}
                  placeholder={`Link ${i + 1} Label`}
                  onChange={(e) => {
                    const newLinks = [...localNavbar.links];
                    newLinks[i].label = e.target.value;
                    setLocalNavbar({ links: newLinks });
                  }}
                  className={inputClasses}
                />
                <input
                  type="text"
                  value={link.url}
                  placeholder={`Link ${i + 1} URL`}
                  onChange={(e) => {
                    const newLinks = [...localNavbar.links];
                    newLinks[i].url = e.target.value;
                    setLocalNavbar({ links: newLinks });
                  }}
                  className={inputClasses}
                />
              </div>
            ))}
          </div>
          <button className={`${buttonClasses} mt-4`} onClick={() => setNavbarData(localNavbar)}>
            Save Changes
          </button>
        </div>

        {/* Footer Card */}
        <div className={`${cardClasses}`}>
          <div className="space-y-4 flex-1">
            <h2 className="text-xl font-semibold text-white">Footer</h2>
            <input
              type="text"
              placeholder="Email"
              value={localFooter.email}
              onChange={(e) => setLocalFooter({ ...localFooter, email: e.target.value })}
              className={inputClasses}
            />
            <input
              type="text"
              placeholder="Phone"
              value={localFooter.phone}
              onChange={(e) => setLocalFooter({ ...localFooter, phone: e.target.value })}
              className={inputClasses}
            />
            <input
              type="text"
              placeholder="Address"
              value={localFooter.address}
              onChange={(e) => setLocalFooter({ ...localFooter, address: e.target.value })}
              className={inputClasses}
            />
          </div>
          <button className={`${buttonClasses} mt-4`} onClick={() => setFooterData(localFooter)}>
            Save Changes
          </button>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
