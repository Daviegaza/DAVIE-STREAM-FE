import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useUIStore } from '../store/uiStore';

export default function Login() {
  const [step, setStep] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setShowSplash, setActiveProfile } = useUIStore();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }
    setActiveProfile('1');
    setShowSplash(false);
  };

  return (
    <div className="min-h-screen bg-netflix-black flex flex-col">
      <div className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              'url(https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg)',
          }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 glass p-10 rounded-xl w-full max-w-md mx-4"
        >
          <div className="text-center mb-8">
            <span className="text-netflix-red font-bold text-4xl tracking-tighter">
              DAVIE<span className="text-white">STREAM</span>
            </span>
            <p className="text-white/50 text-sm mt-2">Unlimited entertainment, anywhere.</p>
          </div>

          <h2 className="text-2xl font-bold text-white mb-6">
            {step === 'login' ? 'Sign In' : 'Create Account'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full bg-netflix-gray/50 border border-white/20 text-white px-4 py-3 rounded outline-none focus:border-white/50 transition-colors"
              />
            </div>
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-netflix-gray/50 border border-white/20 text-white px-4 py-3 rounded outline-none focus:border-white/50 transition-colors"
              />
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-netflix-red text-sm"
              >
                {error}
              </motion.p>
            )}

            <button type="submit" className="btn-netflix-danger w-full py-3 text-lg">
              {step === 'login' ? 'Sign In' : 'Create Account'}
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveProfile('1');
                setShowSplash(false);
              }}
              className="btn-netflix-secondary w-full py-3 text-sm"
            >
              Skip Login (Demo Mode)
            </button>
          </form>

          <p className="text-center text-white/50 text-sm mt-6">
            {step === 'login' ? "New to DavieStream? " : 'Already have an account? '}
            <button
              onClick={() => setStep(step === 'login' ? 'signup' : 'login')}
              className="text-white hover:underline"
            >
              {step === 'login' ? 'Sign up now' : 'Sign in'}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
