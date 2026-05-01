export default function Footer() {
  return (
    <footer className="px-4 md:px-12 py-12 mt-12 border-t border-white/10">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-netflix-red font-bold text-xl tracking-tighter">
          DAVIE<span className="text-white">STREAM</span>
        </span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-white/50">
        <a href="#" className="hover:text-white/80 transition-colors">Audio Description</a>
        <a href="#" className="hover:text-white/80 transition-colors">Help Center</a>
        <a href="#" className="hover:text-white/80 transition-colors">Gift Cards</a>
        <a href="#" className="hover:text-white/80 transition-colors">Media Center</a>
        <a href="#" className="hover:text-white/80 transition-colors">Investor Relations</a>
        <a href="#" className="hover:text-white/80 transition-colors">Jobs</a>
        <a href="#" className="hover:text-white/80 transition-colors">Terms of Use</a>
        <a href="#" className="hover:text-white/80 transition-colors">Privacy</a>
        <a href="#" className="hover:text-white/80 transition-colors">Legal Notices</a>
        <a href="#" className="hover:text-white/80 transition-colors">Cookie Preferences</a>
        <a href="#" className="hover:text-white/80 transition-colors">Corporate Info</a>
        <a href="#" className="hover:text-white/80 transition-colors">Contact Us</a>
      </div>
      <p className="text-xs text-white/30 mt-8">© 2026 DavieStream. All rights reserved.</p>
    </footer>
  );
}
