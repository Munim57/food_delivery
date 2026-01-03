import React from 'react'
import './Sidebar.css'

const Sidebar = ({ categories, selectedCategory, setCategory, priceRange, setPriceRange }) => {
    return (
        <div className='sidebar'>

            {/* Product Categories */}
            <div className="sidebar-section">
                <h3>Product Category</h3>
                <ul className="sidebar-list">
                    <li className={selectedCategory === "All" ? "active" : ""}>
                        <label>
                            <input
                                type="radio"
                                name="category"
                                checked={selectedCategory === "All"}
                                onChange={() => setCategory("All")}
                            />
                            <span className="checkmark"></span>
                            All Products
                        </label>
                    </li>
                    {categories.map((cat, index) => (
                        <li key={index} className={selectedCategory === cat.menu_name ? "active" : ""}>
                            <label>
                                <input
                                    type="radio"
                                    name="category"
                                    checked={selectedCategory === cat.menu_name}
                                    onChange={() => setCategory(cat.menu_name)}
                                />
                                <span className="checkmark"></span>
                                {cat.menu_name}
                            </label>
                        </li>
                    ))}
                </ul>
            </div>

            <hr />

            {/* Filter By Price */}
            <div className="sidebar-section">
                <h3>Filter By Price</h3>
                <div className="price-slider-container">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="price-slider"
                    />
                    <div className="price-values">
                        Price: <span>$0 - ${priceRange}</span>
                    </div>
                    <button className="filter-btn">Filter</button>
                </div>
            </div>

        </div>
    )
}

export default Sidebar
