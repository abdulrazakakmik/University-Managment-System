//App.jsx
import { useEffect, useState } from "react";
import { Home, Login, Account } from "./components/index";
import { useStore } from "./contexts/userContext";
import { useLanguage } from "./contexts/languageContext";

function App() {
  const { user } = useStore();
  const { language } = useLanguage();

  return (
    <div className="select-none mt-20">
      {user === null ? <Home /> : <Account />}
    </div>
  );
}

export default App;
