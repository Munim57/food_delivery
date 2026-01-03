import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'
import Sidebar from '../../components/Sidebar/Sidebar'
import ProductCard from '../../components/ProductCard/ProductCard'
import { assets } from '../../assets/assets'
import { toast } from 'react-toastify'
import './Product.css'

const Product = () => {
    const { productId } = useParams();
    const { food_list, addToCart, cartItems, menu_list, url, currency } = useContext(StoreContext);
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');

    // Sidebar State (Not interactive here but kept for layout consistency)
    const [category, setCategory] = useState("All");
    const [priceRange, setPriceRange] = useState(100);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (food_list.length > 0) {
            const foundProduct = food_list.find(item => item._id === productId);
            setProduct(foundProduct);
        }
    }, [food_list, productId]);

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(productId);
        }
        toast.success(
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <img src={assets.bag_icon} style={{ width: '20px' }} alt="" />
                <span>{product.name} added to cart!</span>
            </div>,
            { position: "top-right" }
        );
    };

    if (!product) return <div className="product-page-container">Loading...</div>;

    // Dynamic Mock Data Generation
    const generateProductDetails = (item) => {
        let details = {
            brand: "Foodoo Specials",
            flavour: "Original",
            dietType: "Non-Vegetarian",
            weight: "250 Grams",
            speciality: "Chef's Special",
            info: "Contains Allergens",
            items: 1
        };

        const isVeg = item.category === "Salad" || item.category === "Pure Veg" || item.category === "Deserts" || item.category === "Cake" || item.category === "Pasta" || item.category === "Noodles";
        // Note: Pasta/Noodles can be non-veg, we'll refine below based on name.

        // Refine Diet Type
        if (item.name.toLowerCase().includes('chicken') || item.name.toLowerCase().includes('egg') || item.name.toLowerCase().includes('non-veg')) {
            details.dietType = "Non-Vegetarian";
        } else if (isVeg) {
            details.dietType = "Vegetarian";
        }

        // Category Specifics
        switch (item.category) {
            case "Salad":
                details.brand = "Green Earth";
                details.weight = "200 Grams";
                details.speciality = "Gluten Free, Fresh";
                details.info = "Wash before use";
                details.flavour = "Fresh & Crunchy";
                break;
            case "Rolls":
                details.brand = "Rolls King";
                details.weight = "180 Grams";
                details.flavour = "Spicy & Tangy";
                break;
            case "Deserts":
                details.brand = "Sweet Tooth";
                details.weight = "150 Grams";
                details.speciality = "Sugar Free Options";
                details.flavour = "Sweet Delight";
                break;
            case "Sandwich":
                details.brand = "Snack Point";
                details.weight = "250 Grams";
                details.flavour = "Cheesy & Grilled";
                break;
            case "Cake":
                details.brand = "Bakery Fresh";
                details.weight = "500 Grams";
                details.speciality = "Eggless Options";
                details.flavour = "Rich Cream";
                break;
            case "Pure Veg":
                details.brand = "Veggie Delight";
                details.weight = "300 Grams";
                details.speciality = "100% Veg";
                break;
            case "Pasta":
                details.brand = "Italiano";
                details.weight = "350 Grams";
                details.flavour = "Authentic Italian";
                break;
            case "Noodles":
                details.brand = "Wok Express";
                details.weight = "400 Grams";
                details.flavour = "Asian Spice";
                break;
            default:
                break;
        }

        return details;
    };

    const mockData = generateProductDetails(product);

    // Related products (Same category)
    const relatedProducts = food_list.filter(item => item.category === product.category && item._id !== product._id).slice(0, 4);

    return (
        <div className='product-page-container'>
            <Sidebar
                categories={menu_list}
                selectedCategory={category}
                setCategory={() => { }} // Dummy for appearance
                priceRange={priceRange}
                setPriceRange={() => { }}
            />

            <div className="product-page-content">
                <div className="product-details">
                    <div className="product-details-img">
                        <img src={product.image.startsWith('http') ? product.image : url + "/images/" + product.image} alt={product.name} />
                    </div>
                    <div className="product-details-info">
                        <h1>{product.name}</h1>
                        <div className="product-details-meta">
                            {product.description} Made with the finest ingredients to satisfy your cravings.
                        </div>

                        <div className="product-rating-large">
                            <img src={assets.rating_starts} alt="" />
                            <span>(75 Review)</span>
                        </div>

                        <div className="product-meta-table">
                            <div className="meta-row">
                                <span className="meta-label">Brand:</span>
                                <span className="meta-value">{mockData.brand}</span>
                            </div>
                            <div className="meta-row">
                                <span className="meta-label">Flavour:</span>
                                <span className="meta-value">{mockData.flavour}</span>
                            </div>
                            <div className="meta-row">
                                <span className="meta-label">Diet Type:</span>
                                <span className="meta-value">{mockData.dietType}</span>
                            </div>
                            <div className="meta-row">
                                <span className="meta-label">Weight:</span>
                                <span className="meta-value">{mockData.weight}</span>
                            </div>
                            <div className="meta-row">
                                <span className="meta-label">Speciality:</span>
                                <span className="meta-value">{mockData.speciality}</span>
                            </div>
                            <div className="meta-row">
                                <span className="meta-label">Info:</span>
                                <span className="meta-value">{mockData.info}</span>
                            </div>
                            <div className="meta-row">
                                <span className="meta-label">Items:</span>
                                <span className="meta-value">{mockData.items}</span>
                            </div>
                        </div>

                        <div className="product-price-large">
                            {currency}{product.price}
                        </div>
                        <div className="product-price-strike">
                            {currency}{product.price + 5}
                        </div>

                        <div className="product-actions">
                            <div className="quantity-selector">
                                <div className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</div>
                                <div className="qty-display">{quantity}</div>
                                <div className="qty-btn" onClick={() => setQuantity(q => q + 1)}>+</div>
                            </div>
                            <button className="add-to-cart-btn" onClick={handleAddToCart}>
                                Add To Cart
                            </button>
                            {/* Wishlist icons could go here */}
                        </div>

                    </div>
                </div>

                {/* Tabs */}
                <div className="product-tabs">
                    <div className="tabs-header">
                        <div className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`} onClick={() => setActiveTab('description')}>Description</div>
                        <div className={`tab-btn ${activeTab === 'information' ? 'active' : ''}`} onClick={() => setActiveTab('information')}>Information</div>
                        <div className={`tab-btn ${activeTab === 'review' ? 'active' : ''}`} onClick={() => setActiveTab('review')}>Review</div>
                    </div>
                    <div className="tab-content">
                        {activeTab === 'description' && (
                            <p>
                                {product.description}. Experience the authentic taste of {product.category}, prepared with love and high-quality ingredients.
                                Whether you're looking for a quick bite or a wholesome meal, this dish is sure to delight your taste buds.
                            </p>
                        )}
                        {activeTab === 'information' && <p>Delivered in localized eco-friendly packaging to ensure freshness and safety. Best consumed within 2 hours of delivery.</p>}
                        {activeTab === 'review' && <p><strong>John D.</strong>: Absolutely delicious! The {product.name} was fresh and flavorful.<br /><br /><strong>Sarah M.</strong>: Highly recommended! Fast delivery and great packaging.</p>}
                    </div>
                </div>

                {/* Popular Products */}
                <div className="related-products">
                    <h2>Popular Products</h2>
                    <div className="related-products-grid">
                        {relatedProducts.map(item => (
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
                </div>

            </div>
        </div>
    )
}

export default Product
