import React from 'react';
import Logoimg from '../../assets/favicon.png';

const Logo = () => {
    return (
        <div className='flex items-center gap-1'>
            <figure className='w-8'>
                <img src={Logoimg} alt="Site Logo" />
            </figure>
            <h5 className="font-extrabold text-xl tracking-wide">
  <span className="text-green-600">Club</span>
  <span className="text-yellow-400 italic">Sphere</span>
</h5>
        </div>
    );
};

export default Logo;