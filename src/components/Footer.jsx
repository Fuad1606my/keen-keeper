export default function Footer() {
  const social = ['/assets/instagram.png', '/assets/facebook.png', '/assets/twitter.png']

  return (
    <footer className="mt-24 bg-keeper text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 text-center md:px-8">
        <h2 className="text-5xl font-extrabold md:text-7xl">KeenKeeper</h2>
        <p className="mx-auto mt-5 max-w-3xl text-slate-300">Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.</p>
        <h3 className="mt-8 text-xl font-semibold">Social Links</h3>
        <div className="mt-5 flex justify-center gap-4">
          {social.map((src) => (
            <span key={src} className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
              <img src={src} alt="social link" className="h-6 w-6" />
            </span>
          ))}
        </div>
        <div className="mt-14 border-t border-white/10 pt-8 text-slate-400 md:flex md:items-center md:justify-between">
          <p>© 2026 KeenKeeper. All rights reserved.</p>
          <div className="mt-5 flex justify-center gap-10 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
