import { Link } from "react-router-dom";
import { auth } from "../firebase";
import { useState, useEffect } from "react";
export default function Navbar(){
  const [user, setUser] = useState(null);
  useEffect(()=> {
    const unsubscribe = auth.onAuthStateChanged(u => setUser(u));
    return unsubscribe;
  }, []);
  const handleLogout = async () => {
    try { await auth.signOut(); window.location.href = '/'; } catch(e){ console.error(e); }
  };
  return (
    <nav>
      <Link to="/">الرئيسية</Link>
      <Link to="/upload">رفع</Link>
      <Link to="/stats">إحصائيات</Link>
      {user ? <button style={{marginLeft:12}} onClick={handleLogout}>خروج</button> : <Link to="/">تسجيل</Link>}
    </nav>
  );
}
