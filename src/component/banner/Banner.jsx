import BannerLogo from '../../assets/image/banner-main.png'
const Banner = () => {
    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content text-center">
                <div className="max-w-lg flex flex-col justify-center space-y-4">
                    <img className='max-w-md' src={BannerLogo} alt="banner image" />
                    <h1 className='text-4xl font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
                    <p className="py-6">
                        Beyond Boundaries Beyond Limits
                    </p>
                    <button className="btn btn-warning">Claim Free Credit</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;