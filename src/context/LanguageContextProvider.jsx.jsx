
import { useState } from "react";
import { LanguageContext } from "./LanguageContext";

export default function LanguageContextProvider({ children }) {
  const [language, setLanguage] = useState("en");

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}