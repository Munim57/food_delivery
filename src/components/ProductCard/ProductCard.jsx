import React, { useContext } from 'react'
import './ProductCard.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const ProductCard = ({ id, name, price, description, image, category }) => {

    const navigate = useNavigate();
    const { cartItems, addToCart, removeFromCart, url, currency } = useContext(StoreContext);

    return (
        <div onClick={() => navigate(`/product/${id}`)} className='product-card'>
            <div className='product-card-img-container'>
                <img className='product-card-image' src={image.startsWith('http') ? image : url + "/images/" + image} alt="" />
                <div className="product-card-cart-action">
                    <div className="cart-icon-wrapper add" onClick={(e) => {
                        e.stopPropagation();
                        addToCart(id);
                        toast.success(
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <img src={assets.bag_icon} style={{ width: '20px' }} alt="" />
                                <span>{name} added to cart!</span>
                            </div>,
                            { position: "top-right" }
                        );
                    }}>
                        <img src={assets.bag_icon} alt="Add to cart" />
                    </div>
                </div>
            </div>
            <div className="product-card-info">
                <p className="product-card-category">{category}</p>
                <div className="product-card-rating">
                    <img src={assets.rating_starts} alt="Rating" />
                    <span>(4.5)</span>
                </div>
                <p className="product-card-name">{name}</p>
                <div className="product-card-price-row">
                    <p className="product-card-price">{currency}{price}</p>
                    <p className="product-card-old-price">{currency}{price + 5}</p>
                </div>
            </div>
        </div>
    )
}

export default ProductCard
