import dayjs from "dayjs";
import React from "react";

import { navIcons, navLinks } from "#constants";

const Navbar = () => {
  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="main-apple-logo" />
        <p className="font-bold">Sanket Singh Sameer</p>
        <ul>
          {navLinks.map(({ id, name }) => (
            <li key={id}>
              <p>{name}</p>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <ul>
          {navIcons.map(({id,img})=>(
            <li key={id}>
              <img src={img} className="icon-hover" alt={`icon-${img}`} />
            </li>
          ))}
        </ul>
        <time datetime="">{dayjs().format('D MMM ddd h:mm A')}</time>
      </div>
    </nav>
  );
};

export default Navbar;
