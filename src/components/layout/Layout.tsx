import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Map from "@/components/map/Map";
import ControlPanel from "@/components/ui/ControlPanel";
import ZoomControls from "@/components/ui/ZoomControls";
import { useLocation, Outlet } from 'react-router-dom';


// Update the window interface to match window.mapControls
declare global {
  interface Window {
    mapControls?: {
      startPlacingStart: () => void;
      startPlacingEnd: () => void;
      zoomIn: () => void;
      zoomOut: () => void;
      resetView: () => void;
      flyTo: (lat: number, lng: number, zoom?: number) => void;
      setStartLocation: (lat: number, lng: number) => void;
      setEndLocation: (lat: number, lng: number) => void;
    };
  }
}

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const handleStartMarkerSelect = () => {
    if (window.mapControls) {
      window.mapControls.startPlacingStart();
    }
  };

  const handleEndMarkerSelect = () => {
    if (window.mapControls) {
      window.mapControls.startPlacingEnd();
    }
  };





  return (
    <div className="flex flex-col h-[100dvh] bg-background text-foreground overflow-hidden font-['Josefin_Sans']">
      {isHomePage && <Header />}

      <div className="flex-1 relative overflow-hidden">
        {/* Main content (map) always takes full width and stays mounted */}
        <div className="absolute inset-0 z-0">
          <Map />
        </div>

        {/* Page Content Overlay */}
        {/* If we are on the home page, children (like WelcomeModal) are rendered on top */}
        {/* If we are on other pages, they are rendered here as well */}
        <div className="relative z-10 w-full h-full pointer-events-none">
          <div className="w-full h-full pointer-events-none [&>*]:pointer-events-auto">
            {children || <Outlet />}
          </div>
        </div>

        {/* Control Panel - Only show on Home Page */}
        {isHomePage && (
          <ControlPanel
            onStartMarkerSelect={handleStartMarkerSelect}
            onEndMarkerSelect={handleEndMarkerSelect}
          />
        )}

        {/* Zoom Controls - Only show on Home Page */}
        {isHomePage && <ZoomControls />}
      </div>

      <Footer />
    </div>
  );
};

export default Layout;