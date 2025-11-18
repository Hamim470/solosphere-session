import { useLoaderData } from "react-router-dom";
import Carousel from "../components/Carousel";
import TabsCarousel from "../components/TabsCarousel";

const Home = () => {
    return (
        <div>
            <Carousel></Carousel>
            <TabsCarousel></TabsCarousel>
        </div>
    );
};

export default Home;