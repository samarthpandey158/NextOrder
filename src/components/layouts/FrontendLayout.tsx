import Footer from "../Home/Footer";
import LoginModal from "../Modals/LoginModal";
import RegisterModal from "../Modals/RegisterModal";
import Navbar from "../navbar/Navbar";

export default function FrontendLayout({children}:{children : React.ReactNode}) {
  return (
    <>
      <Navbar/>
        <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
            {children}
        </div>
        <Footer/>
        <RegisterModal/>
        <LoginModal/>
    </>
  );
}