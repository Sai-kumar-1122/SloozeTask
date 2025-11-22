"use client";

import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import TopNavbar from "../components/TopNavbar";

export default function DashboardLayout({ children, title = "" }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      setIsMobile(width <= 768);      
      setIsTablet(width > 768 && width <= 1024); 

      if (width > 1024) {
        setSidebarOpen(true); 
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const toggleDarkMode = () => setDarkMode((prev) => !prev);

 
  const contentMargin = (() => {
    if (isMobile) return 0;
    if (isTablet) return sidebarOpen ? 200 : 60;
    return sidebarOpen ? 250 : 80; // desktop
  })();

  return (
    <div className={`dashboard-wrapper ${darkMode ? "dark" : ""}`}>
      
      <TopNavbar
        onToggle={toggleSidebar}
        isMobile={isMobile}
        isTablet={isTablet}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

     
      <Sidebar
        sidebarOpen={sidebarOpen}
        isMobile={isMobile}
        isTablet={isTablet}
        darkMode={darkMode}
      />

      
      <main
        className="dashboard-content"
        style={{ marginLeft: contentMargin }}
      >
        {title && <h2 className="page-title">{title}</h2>}
        {children}
      </main>

     
      <style jsx>{`
        .dashboard-wrapper {
          width: 100%;
          min-height: 100vh;
          background: #f3f4f6;
          color: #111827;
          transition: background 0.3s ease, color 0.3s ease;
          overflow-x: hidden;
          display: flex;
          flex-direction: column;
        }

        .dashboard-wrapper.dark {
          background: #0f172a;
          color: #ffffff;
        }

        .dashboard-content {
          padding: 20px;
          margin-top: 70px;
          min-height: calc(100vh - 70px);
          transition: margin-left 0.3s ease;
        }

        .page-title {
          margin-bottom: 20px;
          font-size: 22px;
          font-weight: 600;
        }

       
        @media (max-width: 1024px) {
          .dashboard-content {
            padding: 18px;
          }
        }

        @media (max-width: 768px) {
          .dashboard-content {
            padding: 15px;
            margin-top: 65px;
          }

          .page-title {
            font-size: 20px;
          }
        }

        @media (max-width: 480px) {
          .dashboard-content {
            padding: 12px;
            margin-top: 60px;
          }

          .page-title {
            font-size: 18px;
          }
        }
      `}</style>
    </div>
  );
}
