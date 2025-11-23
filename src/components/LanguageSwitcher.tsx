import { useState } from "react";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState("EN");

  const languages = [
    { code: "EN", label: "English" },
    { code: "HE", label: "עברית" },
    { code: "RU", label: "Русский" }
  ];

  const handleLanguageChange = (code: string) => {
    setLanguage(code);
    setIsOpen(false);
    // In a real app, this would trigger language change
  };

  return (
    <div className="fixed top-20 right-6 z-40">
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 bg-white hover:border-gray-900 transition-all shadow-sm"
        >
          <Globe className="w-4 h-4 text-gray-700" />
          <span className="text-xs text-gray-700 uppercase tracking-wide">
            {language}
          </span>
        </button>

        {isOpen && (
          <div className="absolute top-full right-0 mt-2 border border-gray-300 bg-white shadow-lg overflow-hidden">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`block w-full px-6 py-3 text-left text-sm transition-all ${
                  language === lang.code
                    ? "bg-gray-900 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
