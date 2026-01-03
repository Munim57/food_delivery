import React, { useContext, useEffect, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'

const Navbar = ({ setShowLogin }) => {

  const [menu, setMenu] = useState("home");
  const { getTotalCartAmount, token, setToken, food_list, searchTerm, setSearchTerm, url, currency } = useContext(StoreContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [showDropdown, setShowDropdown] = useState(false);
  const [searchResults, setSearchResults] = useState([]);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate('/')
  }

  const handleSearch = (value) => {
    setSearchTerm(value); // Update global state
    if (location.pathname !== '/menu') {
      if (value.trim() === "") {
        setShowDropdown(false);
      } else {
        const filtered = food_list.filter(item => item.name.toLowerCase().includes(value.toLowerCase()));
        setSearchResults(filtered);
        setShowDropdown(true);
      }
    }
  };

  const navigateToProduct = (id) => {
    navigate(`/product/${id}`);
    setShowDropdown(false);
    setSearchTerm(""); // Clear or keep? user might want to go back. Let's clear for now.
  }

  const goToMenuWithSearch = () => {
    // setSearchTerm() is already handled if we used the shared state? 
    // If we used local filtering for dropdown, we need to sync it.
    // Wait, handleSearch above sets local 'searchResults' but didn't set 'searchTerm' globally if not on menu.
    // Let's ensure global term is updated so Menu page picks it up.
    // Actually, let's update setSearchTerm always, but only show dropdown if not on menu.
    navigate('/menu');
    setShowDropdown(false);
  }

  // Effect to sync input if needed or clear dropdown on nav
  useEffect(() => {
    setShowDropdown(false);
  }, [location])

  return (
    <div className='navbar'>
      <Link to='/' className='logo'>Foodoo.</Link>
      <ul className="navbar-menu">
        <Link to="/" onClick={() => setMenu("home")} className={`${menu === "home" ? "active" : ""}`}>home</Link>
        <Link to="/menu" onClick={() => setMenu("menu")} className={`${menu === "menu" ? "active" : ""}`}>menu</Link>
        <Link to="/about" onClick={() => setMenu("about")} className={`${menu === "about" ? "active" : ""}`}>about</Link>
        <a href='#app-download' onClick={() => setMenu("mob-app")} className={`${menu === "mob-app" ? "active" : ""}`}>mobile app</a>
        <a href='#footer' onClick={() => setMenu("contact")} className={`${menu === "contact" ? "active" : ""}`}>contact us</a>
      </ul>
      <div className="navbar-right">

        <div className="navbar-search-container">
          <div className='search-box'>
            <input
              type="text"
              placeholder='Search...'
              onChange={(e) => handleSearch(e.target.value)}
              value={location.pathname === '/menu' ? searchTerm : undefined}
            />
            <button className="search-button">
              <img src={assets.search_icon} alt="" />
            </button>
          </div>

          {/* Dropdown for non-menu pages */}
          {showDropdown && (
            <div className="search-dropdown">
              {searchResults.slice(0, 4).map(item => (
                <div key={item._id} className="search-result-item" onClick={() => navigateToProduct(item._id)}>

                  <div className="search-item-left">
                    <img src={item.image.startsWith('http') ? item.image : url + "/images/" + item.image} alt="" />
                    <div className="search-item-info">
                      <h4>{item.name}</h4>
                      <p>{item.category}</p>
                    </div>
                  </div>

                  <div className="search-item-price">
                    {currency}{item.price}
                  </div>

                </div>
              ))}
              {searchResults.length > 4 && (
                <div className="view-all-results" onClick={goToMenuWithSearch}>
                  View all {searchResults.length} results
                </div>
              )}
              {searchResults.length === 0 && (
                <div className="no-results">No items found</div>
              )}
            </div>
          )}
        </div>

        <Link to='/cart' className='navbar-search-icon'>
          <img src={assets.basket_icon} alt="" />
          <div className={getTotalCartAmount() > 0 ? "dot" : ""}></div>
        </Link>
        {!token ? <button onClick={() => setShowLogin(true)}>sign in</button>
          : <div className='navbar-profile'>
            <img src={assets.profile_icon} alt="" />
            <ul className='navbar-profile-dropdown'>
              <li onClick={() => navigate('/myorders')}> <img src={assets.bag_icon} alt="" /> <p>Orders</p></li>
              <hr />
              <li onClick={logout}> <img src={assets.logout_icon} alt="" /> <p>Logout</p></li>
            </ul>
          </div>
        }

      </div>
    </div>
  )
}

export default Navbar
