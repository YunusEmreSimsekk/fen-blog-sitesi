import Navbar from '../components/Navbar';
import Footer from '../components/Footer'; // <-- Yeni eklediğimiz kısım
import './globals.css';

export const metadata = {
  title: 'Fen Sanatı | Şeyma Hoca',
  description: 'Bilim ve Sanatın Buluşma Noktası',
  icons: {
    icon: '/images/channels4_profile.jpg', // Logo dosyanın yolu
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body className="flex flex-col min-h-screen"> 
        {/* Navbar her zaman üstte */}
        <Navbar />
        
        {/* Sayfa içerikleri burada değişecek */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Footer her zaman en altta */}
        <Footer />
      </body>
    </html>
  );
}