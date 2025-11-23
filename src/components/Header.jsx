

import { motion } from "framer-motion";

const Header = ({ title, image }) => {
  return (
    <header className="bg-gradient-to-r from-purple-800 via-indigo-800 to-blue-900 text-white py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {/* Example animated background circles */}
        <motion.div
          animate={{ x: [0, 200, 0], y: [0, 100, 0] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute w-40 h-40 bg-purple-600 rounded-full opacity-20 top-10 left-10"
        />
        <motion.div
          animate={{ x: [0, -150, 0], y: [0, 80, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute w-56 h-56 bg-indigo-500 rounded-full opacity-20 top-40 right-20"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center flex flex-col items-center space-y-6 relative z-10">
        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, type: "spring", stiffness: 80 }}
          className="text-5xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg"
        >
          {title || "Your Dashboard Title"}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.2 }}
          className="text-gray-200 text-lg md:text-xl drop-shadow-md"
        >
          Customize your dashboard in real-time with ease
        </motion.p>

        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-52 h-52 rounded-full overflow-hidden shadow-2xl border-4 border-white flex items-center justify-center mt-6"
        >
          {image ? (
            <img src={image} alt="Header" className="w-full h-full object-cover" />
          ) : (
            <span className="text-gray-300 text-sm">No Image Uploaded</span>
          )}
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
