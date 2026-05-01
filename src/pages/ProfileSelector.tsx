import { motion } from 'framer-motion';
import { useUIStore } from '../store/uiStore';

const profiles = [
  { id: '1', name: 'Davie', avatar: 'D', color: 'bg-netflix-red' },
  { id: '2', name: 'Kids', avatar: 'K', color: 'bg-blue-500' },
  { id: '3', name: 'Guest', avatar: 'G', color: 'bg-green-500' },
];

export default function ProfileSelector() {
  const { setActiveProfile, setShowSplash } = useUIStore();

  const handleSelect = (id: string) => {
    setActiveProfile(id);
    setShowSplash(false);
  };

  return (
    <div className="min-h-screen bg-netflix-black flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-3xl md:text-5xl font-light text-white mb-12">
          Who&apos;s watching?
        </h1>

        <div className="flex flex-wrap justify-center gap-8">
          {profiles.map((profile, i) => (
            <motion.button
              key={profile.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.4 }}
              onClick={() => handleSelect(profile.id)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="group flex flex-col items-center gap-3"
            >
              <div
                className={`w-32 h-32 md:w-40 md:h-40 rounded-lg ${profile.color} flex items-center justify-center text-5xl md:text-6xl font-bold text-white shadow-lg group-hover:ring-4 group-hover:ring-white/50 transition-all`}
              >
                {profile.avatar}
              </div>
              <span className="text-white/60 group-hover:text-white text-lg md:text-xl transition-colors">
                {profile.name}
              </span>
            </motion.button>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-white/40 hover:text-white/70 transition-colors text-sm border border-white/20 px-6 py-2 rounded"
        >
          Manage Profiles
        </motion.button>
      </motion.div>
    </div>
  );
}
