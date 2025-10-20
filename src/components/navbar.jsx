import React from 'react';
import { navLinks } from '../constants/index.js';

const NavBar = () => {
  return (
    <header>
        <nav>
            {/** logo col */}
            <img 
                src='/logo.svg'
                alt='Apple logo'
            />

            {/** menu list col */}
            <ul>
                {navLinks.map(({label}) => (
                    <li key={label}>
                        <a href={label}>
                            {label}
                        </a>
                    </li>
                ))}
            </ul>

            {/** search and cart icon col */}
            <div
                className='flex-center gap-3'
            >
                <button>
                    <img 
                        src='/search.svg'
                        alt='Search'
                    />
                </button>
                <button>
                    <img
                        src='/cart.svg'
                        alt='Cart'
                    />
                </button>
            </div>


        </nav>
    </header>
  );
}

export default NavBar;
