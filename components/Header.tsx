
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800 shadow-md p-4 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <img src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" alt="HERE AND NOW AI Logo" className="h-10" />
      </div>
      <div className="flex items-center space-x-4">
        <img src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/caramel.jpeg" alt="User Avatar" className="w-10 h-10 rounded-full" />
      </div>
    </header>
  );
};

export default Header;
