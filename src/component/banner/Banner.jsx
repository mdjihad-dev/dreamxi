import BannerLogo from '../../assets/image/banner-main.png'
const Banner = () => {
    return (
        <div className="hero bg-linear-to-r from-black/90 to-black/70 min-h-screen">
            <div className="hero-content text-center">
                <div className="flex flex-col justify-center text-white">
                    <img className='mb-4 max-w-md mx-auto' src={BannerLogo} alt="banner image" />
                    <h1 className='text-4xl font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
                    <p className="py-6">
                        Beyond Boundaries Beyond Limits
                    </p>
                    <button className="btn btn-warning max-w-sm mx-auto">Claim Free Credit</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;