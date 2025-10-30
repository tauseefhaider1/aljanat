// App.js
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import MainPage from "./Components/Mainpage";
import MenWrapper from "./Subcomponent/Men/MenWrapper";
import Coats from "./Subcomponent/Men/Coats/Coats";
import Tracksuits from "./Subcomponent/Men/Tracksuits/TrackSuits";
import Lowers from "./Subcomponent/Men/Lowers/Lowers";
import Ethnic from "./Subcomponent/Men/Ethnic/Ethnic";

// Import Women components
import WomenWrapper from "./Subcomponent/Women/WomenWrapper";
import WomenCoats from "./Subcomponent/Women/Coats/Womencoats";
import WomenEthnic from "./Subcomponent/Women/Ethnic/Ethnic";
import WomenWestern from "./Subcomponent/Women/Western/Western";

// Import Kids components
import Kidswrapper from "./Subcomponent/Kids/Kidswrapper";
import KidsWestern from "./Subcomponent/Kids/Western/Western";
import KidsEthnic from "./Subcomponent/Kids/Ethnic/Ethnic";

// Import Accessories components
import AccessoriesWrapper from "./Subcomponent/Accessories/Accessorieswrapper";
import Bags from "./Subcomponent/Accessories/Bags/Bags";
import Caps from "./Subcomponent/Accessories/Caps/Caps";
import Watches from "./Subcomponent/Accessories/Watches/Watches";

// Import Fragrances components from Perfumes folder
import FragrancesWrapper from "./Subcomponent/Perfumes/Fragranceswrapper";
import Men from "./Subcomponent/Perfumes/Men/Men";
import Women from "./Subcomponent/Perfumes/Women/Women";

// Import Footwear component
import FootwearPage from "./Subcomponent/Footwear/FootwearCard";

// IMPORT PRODUCTS DETAIL COMPONENT
import ProductsDetail from "./Components/ProductsDetail";

// IMPORT CART PAGE COMPONENT
import CartPage from "./pages/CartPage"; // Add this import

import { CartProvider } from "./Components/CartContext";

function App() { 
  return (
    <>
      <CartProvider>
        <Router>
          <Navbar />
          <Routes>
            {/* Default homepage */}
            <Route path="/" element={<MainPage />} />

            {/* PRODUCT DETAILS PAGE - UPDATED TO USE SLUG */}
            <Route path="/product/:slug" element={<ProductsDetail />} />

            {/* CART PAGE - ADD THIS NEW ROUTE */}
            <Route path="/cart" element={<CartPage />} />

            {/* MEN section with nested routes */}
            <Route path="/men/*" element={<MenWrapper />}>
              <Route index element={<Navigate to="coats" />} />
              <Route path="coats" element={<Coats />} />
              <Route path="lowers" element={<Lowers />} />
              <Route path="ethnic" element={<Ethnic />} />
              <Route path="tracksuits" element={<Tracksuits />} />
            </Route>

            {/* WOMEN section with nested routes */}
            <Route path="/women/*" element={<WomenWrapper />}>
              <Route index element={<Navigate to="coats" />} />
              <Route path="coats" element={<WomenCoats />} />
              <Route path="ethnic" element={<WomenEthnic />} />
              <Route path="western" element={<WomenWestern />} />
            </Route>

            {/* KIDS section with nested routes */}
            <Route path="/kids/*" element={<Kidswrapper />}>
              <Route index element={<Navigate to="western" />} />
              <Route path="western" element={<KidsWestern />} />
              <Route path="ethnic" element={<KidsEthnic />} />
            </Route>

            {/* ACCESSORIES section with nested routes */}
            <Route path="/accessories/*" element={<AccessoriesWrapper />}>
              <Route index element={<Navigate to="bags" />} />
              <Route path="bags" element={<Bags />} />
              <Route path="caps" element={<Caps />} />
              <Route path="watches" element={<Watches />} />
            </Route>

            {/* FRAGRANCES section with nested routes */}
            <Route path="/fragrances/*" element={<FragrancesWrapper />}>
              <Route index element={<Navigate to="men" />} />
              <Route path="men" element={<Men />} />
              <Route path="women" element={<Women />} />
            </Route>

            {/* FOOTWEAR route */}
            <Route path="/footwear" element={<FootwearPage />} />

            {/* Redirect unknown routes to home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
      </CartProvider>
    </>
  );
}

export default App;