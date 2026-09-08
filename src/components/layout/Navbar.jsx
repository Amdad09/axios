import LWSLogo from '../../assets/airbnb-2-logo-svgrepo-com.svg';
export default function Header() {
    return (
        <nav className="py-3 fixed top-0 left-0 w-full bg-[#191D26] z-50">
            <div className=" mx-auto flex items-center justify-between gap-x-6 px-20">
                <a href="/">
                    <img className="h-11.25" src={LWSLogo} alt="Lws" />
                </a>
            </div>
        </nav>
    );
}
