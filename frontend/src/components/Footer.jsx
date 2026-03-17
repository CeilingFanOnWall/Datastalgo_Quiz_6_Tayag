import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-light text-center py-3 mt-5">
      <div className="container">
        <span className="text-muted">&copy; {new Date().getFullYear()} Tree Service Site</span>
      </div>
    </footer>
  );
};

export default Footer;
