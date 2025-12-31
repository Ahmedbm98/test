import { Globe } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const LanguageDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('ar');
  const dropdownRef = useRef(null);

  const languages = [
    { code: 'ar', name: 'العربية', dir: 'rtl' },
    { code: 'en', name: 'English', dir: 'ltr' }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLanguageChange = (lang) => {
    setSelectedLanguage(lang.code);
    setIsOpen(false);


    document.documentElement.dir = lang.dir;
    document.documentElement.lang = lang.code;
  };


  return (
    <div className="relative" ref={dropdownRef} dir="ltr">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
      >
        {/* أيقونة الكرة الأرضية */}
        <Globe className="w-5 h-5 text-gray-700" />

        {/* اختصار اللغة */}
        <span className="font-medium text-gray-700 uppercase">
          {selectedLanguage}
        </span>

        {/* سهم الدروب داون */}
        <svg
          className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-50 py-2">
          <div className="px-4 py-2 border-b border-gray-100">
            <p className="text-sm font-semibold text-gray-500">اختر اللغة</p>
          </div>

          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang)}
              className={`w-full flex items-center justify-between px-4 py-3 text-right hover:bg-blue-50 transition-colors duration-150 ${selectedLanguage === lang.code ? 'bg-blue-50 text-blue-600' : 'text-gray-700'}`}
            >
              <div className="flex items-center space-x-3">
                <span className={`text-lg ${lang.code === 'ar' ? 'ml-2' : ''}`}>
                  {lang.code === 'ar' ? '🇸🇦' : '🇺🇸'}
                </span>
                <span className="font-medium">{lang.name}</span>
              </div>

              {selectedLanguage === lang.code && (
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}

        </div>
      )}
    </div>
  );
};

export default LanguageDropdown;