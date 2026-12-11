import logo from '../../assets/image/logo.png'
import Dollar from '../../assets/image/dollar.png'
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoCloseSharp } from 'react-icons/io5';
import { useState } from 'react';

const Nabvar = ({coin}) => {

    const [menu, setMenu] = useState(false)

    return (
        <div className="flex justify-between navbar bg-base-100 z-30 shadow-sm px-6 sticky top-0">

            {/* Small device */}
            <div className="flex justify-between">

                <button className="md:hidden" onClick={() => setMenu(!menu)}>
                    {menu ? <IoCloseSharp size={28}/> : <GiHamburgerMenu size={28}/>}
                </button>

                <div className="flex-1 md:block hidden">
                    <img className='max-w-xs' src={logo} alt="header logo" />
                </div>
            </div>
            <div className="flex justify-between items-center">
                <ul className={`
                    fixed w-1/2 top-16 left-0 z-40
                    h-[calc(100vh)]
                    p-6
                    flex flex-col gap-6
                    bg-slate-900 text-white
                    transition-transform duration-300 ease-in-out

                    md:static md:h-auto
                    md:flex-row md:justify-center md:gap-10
                    md:p-0
                    md:bg-transparent md:text-inherit
                

                    ${menu ? "translate-x-0" : "-translate-x-full"}
                    md:translate-x-0
                    `}>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Fixture</a></li>
                    <li><a href="#">Teams</a></li>
                    <li><a href="#">Schedules</a></li>
                </ul>
                <button className='px-4 flex items-center gap-2 text-base font-medium'>
                    <span>{coin}</span> Coin <img src={Dollar} alt="dollar image" />
                </button>
            </div>
        </div>
    );
};
export default Nabvar;