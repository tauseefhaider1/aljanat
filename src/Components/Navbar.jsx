import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { IoMdContact } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { useCart } from "./CartContext"; // Import cart context

// Import all your product images
import img129 from "../assets/img129.webp";
import img130 from "../assets/img130.webp";
import img131 from "../assets/img131.webp";
import img132 from "../assets/img132.webp";
import img133 from "../assets/img133.webp";
import img134 from "../assets/img134.webp";
import img135 from "../assets/img135.webp";
import img136 from "../assets/img136.webp";
import img137 from "../assets/img137.webp";
import img138 from "../assets/img138.webp";
import img139 from "../assets/img139.avif";
import img140 from "../assets/img140.webp";
import img141 from "../assets/img141.webp";
import img142 from "../assets/img142.webp";
import img143 from "../assets/img143.webp";

// Your existing categories data
const categoriesData = {
  MEN: [
    { img: img132, title: "Coats", link: "/men/coats" },
    { img: img131, title: "Lowers", link: "/men/lowers" },
    { img: img130, title: "Ethnic", link: "/men/ethnic" },
    { img: img133, title: "Tracksuits", link: "/men/tracksuits" },
  ],
  WOMEN: [
    { img: img134, title: "Coats", link: "/women/coats" },
    { img: img135, title: "Ethnic", link: "/women/ethnic" },
    { img: img136, title: "Western", link: "/women/western" },
  ],
  KIDS: [ 
    { img: img137, title: "Ethnic", link: "/kids/ethnic" },
    { img: img138, title: "Western", link: "/kids/western" },
  ],
  ACCESSORIES: [
    { img: img139, title: "Bags", link: "/accessories/bags" },
    { img: img140, title: "Caps", link: "/accessories/caps" },
    { img: img141, title: "Watches", link: "/accessories/watches" },
  ],
  FRAGRANCES: [
    { img: img142, title: "Perfumes", link: "/fragrances/men" },
    { img: img143, title: "Body Spray", link: "/fragrances/women" },
  ],
};

// Complete product database
const allProducts = [
  // MEN's Products
  { id: 1, name: "Winter Coat", category: "Coats", brand: "Premium", price: 129, description: "Warm winter coat", type: "MEN", link: "/men/coats" },
  { id: 2, name: "Casual Lowers", category: "Lowers", brand: "Comfort", price: 49, description: "Comfortable casual lowers", type: "MEN", link: "/men/lowers" },
  { id: 3, name: "Traditional Ethnic", category: "Ethnic", brand: "Heritage", price: 89, description: "Traditional ethnic wear", type: "MEN", link: "/men/ethnic" },
  { id: 4, name: "Sports Tracksuit", category: "Tracksuits", brand: "Active", price: 79, description: "Sports tracksuit for men", type: "MEN", link: "/men/tracksuits" },

  // WOMEN's Products
  { id: 5, name: "Women's Winter Coat", category: "Coats", brand: "Fashion", price: 139, description: "Elegant women's coat", type: "WOMEN", link: "/women/coats" },
  { id: 6, name: "Saree Collection", category: "Ethnic", brand: "Traditional", price: 99, description: "Beautiful traditional saree", type: "WOMEN", link: "/women/ethnic" },
  { id: 7, name: "Western Dress", category: "Western", brand: "Modern", price: 69, description: "Trendy western dress", type: "WOMEN", link: "/women/western" },

  // KIDS Products
  { id: 8, name: "Kids Ethnic Set", category: "Ethnic", brand: "KidsFashion", price: 45, description: "Cute ethnic set for kids", type: "KIDS", link: "/kids/ethnic" },
  { id: 9, name: "Kids Western Outfit", category: "Western", brand: "KidsComfort", price: 39, description: "Comfortable western outfit", type: "KIDS", link: "/kids/western" },

  // ACCESSORIES
  { id: 10, name: "Leather Bag", category: "Bags", brand: "LeatherCraft", price: 89, description: "Genuine leather bag", type: "ACCESSORIES", link: "/accessories/bags" },
  { id: 11, name: "Baseball Cap", category: "Caps", brand: "Sporty", price: 25, description: "Classic baseball cap", type: "ACCESSORIES", link: "/accessories/caps" },
  { id: 12, name: "Smart Watch", category: "Watches", brand: "TechWear", price: 199, description: "Advanced smartwatch", type: "ACCESSORIES", link: "/accessories/watches" },
  { id: 13, name: "Luxury Watch", category: "Watches", brand: "EliteTime", price: 599, description: "Premium luxury watch", type: "ACCESSORIES", link: "/accessories/watches" },
  { id: 14, name: "Sports Watch", category: "Watches", brand: "ActiveGear", price: 129, description: "Durable sports watch", type: "ACCESSORIES", link: "/accessories/watches" },

  // FRAGRANCES
  { id: 15, name: "Men's Perfume", category: "Perfumes", brand: "ScentMaster", price: 59, description: "Long-lasting men's perfume", type: "FRAGRANCES", link: "/fragrances/men" },
  { id: 16, name: "Women's Body Spray", category: "Body Spray", brand: "FreshScent", price: 29, description: "Refreshing body spray", type: "FRAGRANCES", link: "/fragrances/women" },
  { id: 17, name: "Premium Perfume", category: "Perfumes", brand: "LuxuryScents", price: 129, description: "Premium luxury perfume", type: "FRAGRANCES", link: "/fragrances/men" },
];

// Dropdown card component
const DropdownCard = ({ img, title, link, onClick, size = "small" }) => (
  <NavLink
    to={link}
    onClick={onClick}
    className={({ isActive }) =>
      `group block p-2 border rounded hover:shadow-md transition no-underline ${
        isActive ? "text-blue-600 font-medium" : "text-black"
      } ${size === "small" ? "w-44 h-40" : "w-[280px]"}`
    }
  >
    {img && (
      <img 
        src={img} 
        alt={title} 
        className={`w-full object-cover rounded transition-transform duration-300 hover:scale-105 ${
          size === "small" ? "h-28" : "h-[200px]"
        }`} 
      />
    )}
    <p className="mt-2 text-sm font-light text-center group-hover:text-blue-600">
      {title}
    </p>
  </NavLink>
);

// Search Bar Component
const SearchBar = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (value.trim() === "") {
      setSearchResults([]);
      return;
    }

    // Search across all product fields
    const results = allProducts.filter(product =>
      product.name.toLowerCase().includes(value.toLowerCase()) ||
      product.category.toLowerCase().includes(value.toLowerCase()) ||
      product.brand.toLowerCase().includes(value.toLowerCase()) ||
      product.description.toLowerCase().includes(value.toLowerCase()) ||
      product.type.toLowerCase().includes(value.toLowerCase())
    );
    
    setSearchResults(results);
  };

  const handleProductClick = (product) => {
    navigate(product.link);
    setSearchTerm("");
    setSearchResults([]);
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      handleProductClick(searchResults[0]);
    }
  };

  const popularSearches = ["Watch", "Perfume", "Coat", "Ethnic", "Casual", "Winter"];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[9999] flex justify-center pt-20">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 h-fit max-h-[500px] overflow-hidden">
        <div className="p-4 border-b">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Search Products</h3>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-xl"
            >
              ×
            </button>
          </div>
        </div>
        
        <div className="p-4">
          <form onSubmit={handleSubmit} className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Search for watches, perfumes, clothes, accessories..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700"
            >
              <CiSearch className="text-xl" />
            </button>
          </form>

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div className="mt-4 max-h-64 overflow-y-auto">
              <h4 className="text-sm font-semibold text-gray-600 mb-2">
                Found {searchResults.length} products
              </h4>
              {searchResults.map(product => (
                <div
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="p-3 border-b hover:bg-gray-50 cursor-pointer flex justify-between items-center"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-600">
                      {product.brand} • {product.category} • ${product.price}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">{product.type.toLowerCase()}</p>
                  </div>
                  <CiSearch className="text-gray-400 ml-2" />
                </div>
              ))}
            </div>
          )}

          {searchTerm && searchResults.length === 0 && (
            <div className="mt-4 text-center text-gray-500 py-4">
              No products found for "<span className="font-medium">"{searchTerm}"</span>"
              <p className="text-sm mt-2">Try searching for watches, perfumes, coats, or other items</p>
            </div>
          )}

          {/* Popular Searches */}
          {!searchTerm && (
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-gray-600 mb-3">
                Popular Searches
              </h4>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map(term => (
                  <button
                    key={term}
                    onClick={() => setSearchTerm(term)}
                    className="px-3 py-2 bg-gray-100 rounded-full text-sm hover:bg-gray-200 transition hover:text-blue-600"
                  >
                    {term}
                  </button>
                ))}
              </div>
              
              {/* Quick Categories */}
              <h4 className="text-sm font-semibold text-gray-600 mb-3 mt-4">
                Browse Categories
              </h4>
              <div className="flex flex-wrap gap-2">
                {["Watches", "Perfumes", "Coats", "Ethnic Wear", "Bags", "Caps"].map(category => (
                  <button
                    key={category}
                    onClick={() => setSearchTerm(category)}
                    className="px-3 py-2 bg-blue-50 text-blue-600 rounded-full text-sm hover:bg-blue-100 transition"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main Navbar Component
const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  
  // Get cart data from context
  const { getCartTotalItems } = useCart();

  const toggleMobileMenu = () => setMobileOpen(!mobileOpen);
  const closeMobileMenu = () => setMobileOpen(false);
  
  const handleSearchClick = () => {
    setSearchOpen(true);
  };

  const handleCloseSearch = () => {
    setSearchOpen(false);
  };

  const handleNavItemClick = (item) => {
    const routeMap = {
      "MEN": "/men",
      "WOMEN": "/women", 
      "KIDS": "/kids",
      "ACCESSORIES": "/accessories",
      "FRAGRANCES": "/fragrances",
      "FOOTWEAR": "/footwear"
    };
    
    if (routeMap[item]) {
      navigate(routeMap[item]);
    }
    setActiveDropdown(null);
  };

  const handleDropdownItemClick = (link) => {
    navigate(link);
    setActiveDropdown(null);
    closeMobileMenu();
  };

  const iconClass = "text-2xl cursor-pointer hover:text-blue-600";

  return (
    <>
      {/* Main Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left Section - Mobile Menu and Logo */}
          <div className="flex items-center">
            <div className="md:hidden flex items-center gap-4">
              <FaBars className={iconClass} onClick={toggleMobileMenu} />
              <CiSearch className={iconClass} onClick={handleSearchClick} />
            </div>
            <NavLink to="/" className="hidden md:block">
              <img src={img129} alt="Logo" className="w-[100px]" />
            </NavLink>
          </div>

          {/* Center Section - Navigation Links */}
          <div className="flex-1 flex justify-center">
            <NavLink to="/" className="md:hidden">
              <img src={img129} alt="Logo" className="w-[100px]" />
            </NavLink>

            {/* Desktop Navigation Menu */}
            <ul className="hidden md:flex gap-6 relative">
              {["MEN", "WOMEN", "KIDS", "ACCESSORIES", "FRAGRANCES", "FOOTWEAR"].map((item) => (
                <li
                  key={item}
                  className="relative"
                  onMouseEnter={() => item !== "FOOTWEAR" && setActiveDropdown(item)}
                  onMouseLeave={() => item !== "FOOTWEAR" && setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleNavItemClick(item)}
                    className={`text-[15px] uppercase font-semibold tracking-wide transition ${
                      window.location.pathname.startsWith(`/${item.toLowerCase()}`) 
                        ? "text-blue-600" 
                        : "text-black hover:text-blue-600"
                    }`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Section - Icons */}
          <div className="flex items-center gap-4">
            {/* Search Icon - Desktop */}
            <div className="hidden md:block">
              <CiSearch onClick={handleSearchClick} className={iconClass} />
            </div>
            
            {/* Profile Icon */}
            <IoMdContact className={`${iconClass} hidden sm:block`} />
            
            {/* Cart Icon with Badge */}
            <NavLink to="/cart" className="relative">
              <FaShoppingCart className="text-xl cursor-pointer hover:text-blue-600" />
              {getCartTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {getCartTotalItems()}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Search Bar Modal */}
      <SearchBar isOpen={searchOpen} onClose={handleCloseSearch} />

      {/* Desktop Dropdown Menus */}
      {Object.entries(categoriesData).map(([category, items]) => (
        <div
          key={category}
          className={`hidden md:block fixed left-0 w-full bg-white shadow-lg overflow-hidden transition-all duration-500 z-[9999] ${
            activeDropdown === category
              ? "max-h-[420px] opacity-100"
              : "max-h-0 opacity-0"
          }`}
          style={{ top: "68px" }}
          onMouseEnter={() => setActiveDropdown(category)}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          <div className="flex px-[40px] gap-10 py-6">
            {items.map((item, i) => (
              <div
                key={i}
                onClick={() => handleDropdownItemClick(item.link)}
                className="cursor-pointer"
              >
                <DropdownCard
                  img={item.img}
                  title={item.title}
                  link={item.link}
                  size="large"
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={closeMobileMenu}
      />

      {/* Mobile Side Menu */}
      <div
        className={`fixed left-0 top-0 h-full w-80 bg-white shadow-xl z-50 md:hidden transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-4 overflow-y-auto">
          {/* Close Button */}
          <div className="flex justify-end mb-4">
            <FaTimes className={iconClass} onClick={closeMobileMenu} />
          </div>

          {/* Mobile Navigation Categories */}
          {Object.entries(categoriesData).map(([category, items]) => (
            <div key={category} className="mb-6">
              <button
                onClick={() => handleNavItemClick(category)}
                className="text-lg font-semibold mb-2 uppercase text-left hover:text-blue-600 transition"
              >
                {category}
              </button>
              <div className="grid grid-cols-2 gap-4">
                {items.map((item, i) => (
                  <div
                    key={i}
                    onClick={() => handleDropdownItemClick(item.link)}
                  >
                    <DropdownCard
                      img={item.img}
                      title={item.title}
                      link={item.link}
                      size="small"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Footwear Section in Mobile Menu */}
          <button
            onClick={() => handleNavItemClick("FOOTWEAR")}
            className="text-lg font-semibold uppercase text-left hover:text-blue-600 transition mt-4"
          >
            FOOTWEAR
          </button>

          {/* Mobile Cart Link */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <NavLink 
              to="/cart" 
              onClick={closeMobileMenu}
              className="flex items-center gap-2 text-lg font-semibold hover:text-blue-600 transition"
            >
              <FaShoppingCart className="text-xl" />
              Shopping Cart 
              {getCartTotalItems() > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                  {getCartTotalItems()}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;