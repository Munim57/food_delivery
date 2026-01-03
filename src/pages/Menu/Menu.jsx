import React, { useState, useContext, useEffect } from 'react'
import './Menu.css'
import { StoreContext } from '../../Context/StoreContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import ProductCard from '../../components/ProductCard/ProductCard'

const Menu = () => {
    const { food_list, menu_list, searchTerm } = useContext(StoreContext);

    // State
    const [category, setCategory] = useState("All");
    const [priceRange, setPriceRange] = useState(100);
    const [sortBy, setSortBy] = useState("default");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9;

    // Filter Logic
    const getFilteredProducts = () => {
        let items = food_list;

        // Category Filter
        if (category !== "All") {
            items = items.filter(item => item.category === category);
        }

        // Price Filter
        items = items.filter(item => item.price <= priceRange);

        // Search Filter
        if (searchTerm) {
            items = items.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
        }

        // Sorting
        if (sortBy === "low-high") {
            items.sort((a, b) => a.price - b.price);
        } else if (sortBy === "high-low") {
            items.sort((a, b) => b.price - a.price);
        }

        return items;
    };

    const filteredItems = getFilteredProducts();

    // Pagination Logic
    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (pageNum) => {
        setCurrentPage(pageNum);
        window.scrollTo(0, 0); // Scroll to top on page change
    };

    return (
        <div className='menu-container'>
            <Sidebar
                categories={menu_list}
                selectedCategory={category}
                setCategory={setCategory}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
            />

            <div className='menu-content'>

                {/* Top Bar */}
                <div className="menu-top-bar">
                    <div className="results-count">
                        We found <span>{filteredItems.length}</span> items for you!
                    </div>
                    <div className="sort-container">
                        <label>Sort By:</label>
                        <select onChange={(e) => setSortBy(e.target.value)} value={sortBy}>
                            <option value="default">Featured</option>
                            <option value="low-high">Price: Low to High</option>
                            <option value="high-low">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {/* Grid */}
                {currentItems.length > 0 ? (
                    <div className="menu-grid">
                        {currentItems.map((item, index) => (
                            <ProductCard
                                key={item._id}
                                id={item._id}
                                name={item.name}
                                image={item.image}
                                price={item.price}
                                description={item.description}
                                category={item.category}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="no-products">
                        <h3>No products found under custom filters.</h3>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="pagination">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => handlePageChange(currentPage - 1)}
                        >
                            Prev
                        </button>

                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                className={currentPage === i + 1 ? "active" : ""}
                                onClick={() => handlePageChange(i + 1)}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => handlePageChange(currentPage + 1)}
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Menu
