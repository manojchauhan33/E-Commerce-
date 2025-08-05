import React from 'react';
import logo from '../assest/mame.jpg';

const Logo = ({ w, h }) => {
  return (
    <img src={logo} alt="Logo" width={w} height={h} className=''/>
  );
};

export default Logo;
