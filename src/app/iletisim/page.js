"use client";

import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import ReCAPTCHA from "react-google-recaptcha";

export default function Iletisim() {
  const formRef = useRef();
  const recaptchaRef = useRef(); // reCAPTCHA'yı sıfırlamak için ref
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [captchaToken, setCaptchaToken] = useState(null); // Token'ı saklamak için

  const handleCaptchaChange = (token) => {
    setCaptchaToken(token);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // reCAPTCHA kontrolü
    if (!captchaToken) {
      alert("Lütfen robot olmadığınızı doğrulayın.");
      return;
    }

    setLoading(true);

    // Eski tırnak içindeki ID'leri tamamen siliyoruz
    emailjs.sendForm(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,    // service_yx0tjae
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,   // template_kenr20m
      formRef.current,
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY     // dbchzo-a91pe2hfDO
    )
      .then((result) => {
        setLoading(false);
        setStatus('success');
        e.target.reset(); // Başarılıysa formu temizle
      }, (error) => {
        setLoading(false);
        setStatus('error');
        console.error("Hata detayı:", error.text);
      });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 md:px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-gray-100">

        {/* Sol Taraf: İletişim Bilgileri Paneli */}
        <div className="bg-fen-dark p-10 md:p-14 text-white md:w-2/5 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-fen-orange rounded-full opacity-20"></div>

          <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter leading-none relative z-10">
            BİZE<br />ULAŞIN
          </h2>
          <p className="opacity-70 mb-12 text-lg font-light relative z-10">
            Fen bilimlerinin mantığı ile sanatın estetiğini buluşturduğumuz bu yolda sizinle de yürümek isteriz. İster birebir özel derslerimiz hakkında bilgi alın, isterseniz yeni fikirlerinizi bizimle paylaşın. Formun diğer ucunda sizi bekliyoruz.
          </p>

          <div className="space-y-8 relative z-10">
            <div className="group">
              <p className="text-fen-orange font-black uppercase text-xs tracking-[0.2em] mb-2 group-hover:translate-x-2 transition-transform">E-POSTA ADRESİ</p>
              <p className="text-xl font-semibold break-all">fensanatii@gmail.com</p>
            </div>
            <div className="group">
              <p className="text-fen-orange font-black uppercase text-xs tracking-[0.2em] mb-2 group-hover:translate-x-2 transition-transform">İNSTAGRAM</p>
              <p className="text-xl font-semibold">@fensanatii</p>
            </div>
          </div>
        </div>

        {/* Sağ Taraf: Ziyaretçi Giriş Formu */}
        <div className="p-10 md:p-14 md:w-3/5">
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-xs font-black text-fen-dark uppercase mb-2 ml-1 tracking-widest">Adınız Soyadınız</label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Ahmet Yılmaz..."
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-fen-orange focus:bg-white focus:shadow-lg outline-none transition-all placeholder:text-gray-300"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-fen-dark uppercase mb-2 ml-1 tracking-widest">E-Posta Adresiniz</label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="mailiniz@mail.com"
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-fen-orange focus:bg-white focus:shadow-lg outline-none transition-all placeholder:text-gray-300"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-fen-dark uppercase mb-2 ml-1 tracking-widest">Mesajınız</label>
                <textarea
                  name="message"
                  rows="5"
                  required
                  placeholder="Mesajınızı buraya bırakın..."
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-2 border-transparent focus:border-fen-orange focus:bg-white focus:shadow-lg outline-none transition-all placeholder:text-gray-300 resize-none"
                ></textarea>
              </div>
            </div>

            {/* reCAPTCHA Bileşeni */}
            <div className="flex justify-center md:justify-start">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey="6LerxWUsAAAAAHZz4PRKCR49gbQ5lSn9Z_1hqHjA" // <--- Google'dan aldığın Site Key'i buraya yapıştır
                onChange={handleCaptchaChange}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !captchaToken} // Token yoksa buton tıklanamaz hale gelebilir (opsiyonel)
              className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl transition-all duration-300 ${loading || !captchaToken
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-fen-orange text-white hover:bg-fen-dark hover:scale-[1.02] active:scale-[0.98]'
                }`}
            >
              {loading ? "MESAJINIZ GÖNDERİLİYOR..." : "BİZE GÖNDERİN"}
            </button>

            {/* Durum Bildirimleri */}
            {status === 'success' && (
              <div className="mt-4 p-5 bg-green-50 text-green-700 rounded-2xl text-center font-bold border border-green-200 animate-in fade-in zoom-in duration-300">
                ✨ Mesajınız başarıyla fensanatii@gmail.com adresine iletildi!
              </div>
            )}
            {status === 'error' && (
              <div className="mt-4 p-5 bg-red-50 text-red-700 rounded-2xl text-center font-bold border border-red-200">
                ❌ Bir hata oluştu, lütfen tekrar deneyin.
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}