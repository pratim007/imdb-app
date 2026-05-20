import { Route, Routes } from "react-router-dom";
import Home from "../pages/home/Home";
import About from "../pages/about/about";
import WatchList from "../pages/watchList/WatchList";
import FavList from "../pages/favList/FavList";
import Contact from "../pages/contact/contact";

const Routings = () => {
    return (
        <>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/watchlist" element={<WatchList />} />
                <Route path="/favlist" element={<FavList />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </>
    );
}

export default Routings;