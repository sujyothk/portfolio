import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Jost } from 'next/font/google';
import Splash from '../components/Splash';
import '../styles/globals.css';

const jost = Jost({ subsets: ['latin'] });

export default function MyApp({ Component, pageProps }) {
  const { pathname } = useRouter();
  // The intro only plays when the home page is the first page opened
  const [introDone, setIntroDone] = useState(pathname !== '/');
  const showSplash = pathname === '/' && !introDone;

  useEffect(() => {
    if (introDone) return;
    const finish = () => setIntroDone(true);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(finish, still ? 0 : 3000);
    window.addEventListener('keydown', finish);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', finish);
    };
  }, [introDone]);

  return (
    <div className={jost.className}>
      {showSplash && <Splash onSkip={() => setIntroDone(true)} />}
      <Component {...pageProps} introDone={introDone} />
    </div>
  );
}
