import logo from '../../assets/image/logo.png'
import Dollar from '../../assets/image/dollar.png'
const Nabvar = ({coin}) => {
    return (
        <div className="navbar bg-base-100 z-30 shadow-sm px-6 sticky top-0">
            <div className="flex-1">
                <img className='max-w-xs' src={logo} alt="header logo" />
            </div>
            <div className="flex">
                <ul className="text-base font-medium menu menu-horizontal px-1 space-x-3">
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