//

import Navbar from './components/Navbar';        // 1. Import your new Navbar
import reactLogo from './assets/react.svg';    // 2. Import a logo (it's in the assets folder)


function App() {

  // 3. Define your nav links HERE.
 
  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Contact', href: '/contact' }
  ];

  return (
    <>
      {/* 4. Use the component and pass in the props */}
      <Navbar
        logo={reactLogo}
        logoAlt="My Logo"
        items={navItems}
        activeHref="/"
        baseColor="#b19eef"
        pillColor="#060010"
        hoveredPillTextColor="#ffffff"
        pillTextColor="#ffffff"
      />
      
      
      
    </>
  );
}

export default App;