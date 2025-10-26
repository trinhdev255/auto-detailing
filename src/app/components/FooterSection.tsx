"use client";

import { useLanguage } from '../context/LanguageContext';

export default function FooterSection() {
  const { language, setLanguage } = useLanguage();

  return (
    <footer className="bg-[#0a0a0a] text-white py-12 px-4 snap-start snap-always">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth={1.5} 
                  stroke="white" 
                  className="w-6 h-6"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" 
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold">Auto Detailing</h3>
                <p className="text-sm text-white/60">{language === 'vi' ? 'Chăm Sóc Xe Cao Cấp' : 'Premium Car Care'}</p>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              {language === 'vi' 
                ? 'Dịch vụ chăm sóc xe chuyên nghiệp với hơn 15 năm kinh nghiệm. Chúng tôi mang đến sự hoàn hảo cho mỗi chiếc xe.'
                : 'Professional auto detailing service with over 15 years of experience. We bring perfection to every vehicle.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">
              {language === 'vi' ? 'Liên Kết Nhanh' : 'Quick Links'}
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-sm text-white/70 hover:text-white transition-colors">
                  {language === 'vi' ? 'Dịch Vụ' : 'Services'}
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-sm text-white/70 hover:text-white transition-colors">
                  {language === 'vi' ? 'Thư Viện' : 'Gallery'}
                </a>
              </li>
              <li>
                <a href="#about" className="text-sm text-white/70 hover:text-white transition-colors">
                  {language === 'vi' ? 'Giới Thiệu' : 'About'}
                </a>
              </li>
              <li>
                <a href="#book" className="text-sm text-white/70 hover:text-white transition-colors">
                  {language === 'vi' ? 'Đặt Lịch' : 'Book Now'}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">
              {language === 'vi' ? 'Liên Hệ' : 'Contact'}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-white/70">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mt-0.5 flex-shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <span>123 Main Street, City, Country</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/70">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <a href="tel:+1234567890" className="hover:text-white transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/70">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 flex-shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <a href="mailto:info@autodetailing.com" className="hover:text-white transition-colors">
                  info@autodetailing.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-sm text-white/60 text-center md:text-left">
              © 2024 Auto Detailing. {language === 'vi' ? 'Bảo lưu mọi quyền.' : 'All rights reserved.'}
            </p>

            {/* Language Switcher */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-white/60">
                {language === 'vi' ? 'Ngôn ngữ:' : 'Language:'}
              </span>
              <div className="flex items-center gap-1 bg-white/10 backdrop-blur-sm rounded-full p-1">
                <button
                  onClick={() => setLanguage('vi')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    language === 'vi'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  Tiếng Việt
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    language === 'en'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  English
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
