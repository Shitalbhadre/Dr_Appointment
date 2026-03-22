import TopBar from "../components/header/Topbar";
import Navbar from "../components/header/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const MainLayout = ({ children }) => {
  return (
    <>
      <TopBar />
      <Navbar />
      {children}
      <Footer />
    </>
  );
};

export default MainLayout;