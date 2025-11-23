

import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/outline";

const Footer = ({ email, phone, address }) => {
  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-700 mt-12 py-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start space-x-2">
          <EnvelopeIcon className="w-6 h-6 text-blue-400" />
          <span>{email}</span>
        </div>
        <div className="flex items-center justify-center md:justify-start space-x-2">
          <PhoneIcon className="w-6 h-6 text-blue-400" />
          <span>{phone}</span>
        </div>
        <div className="flex items-center justify-center md:justify-start space-x-2">
          <MapPinIcon className="w-6 h-6 text-blue-400" />
          <span>{address}</span>
        </div>
      </div>
      <p className="text-gray-500 text-center mt-6 text-sm">
        © {new Date().getFullYear()} Dashboard System. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
