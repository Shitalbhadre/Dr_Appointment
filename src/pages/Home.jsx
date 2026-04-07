import Banner from "../components/Home/Banner";
import About from "../components/Home/About";
import Treatments from "../components/Home/Treatments";
import KneeTechniqueSection from "../components/Home/KneeTechniqueSection";
import Reviews from "../components/Home/Reviews";
import FAQs from "../components/Home/FAQsSection";
import BlogSection from "../components/Home/BlogSection";
import RightSidebar from "../components/RightSidebar";

function Home(){
    return(
        <div className="">
        
            <Banner/>
            <About/>
            <Treatments/>
            <KneeTechniqueSection/>
            <Reviews/>
            <FAQs/>
            <BlogSection/>
            <RightSidebar/>

        
        </div>
    )
}
export default Home