import React from 'react'

const Cart = () => {
    return (
        <div className="bg-light">
            <div className="container ">
                <div className="row product-wrapper align-items-center">


                    <div className="col-md-6 product-img text-center">
                        <span className="badge-hot">HOT</span>
                        <span className="badge-discount">-16%</span>
                        <img src="https://portotheme.com/html/porto_ecommerce/assets/images/demoes/demo6/products/zoom/product-3-big.jpg" className='img-fluid' alt="" />
                    </div>


                    <div className="col-md-6">
                        <h2 className="product-title mb-2">BOY T-SHIRT</h2>


                        <div className="mb-3 text-warning">
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-fill"></i>
                            <i className="bi bi-star-half"></i>
                            <i className="bi bi-star"></i>
                            <span className="text-muted ms-2">(6 Reviews)</span>
                        </div>


                        <div className="mb-3">
                            <span className="price-old">$1,999.00</span>
                            <span className="price-new">$1,699.00</span>
                        </div>


                        <p className="text-muted">
                            Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.
                            Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante.
                        </p>


                        <div className="meta-info mb-3">
                            <p><span>SKU:</span> 654613612</p>
                            <p><span>Category:</span> Shoes</p>
                            <p><span>Tags:</span> Clothes, Sweater</p>
                        </div>


                        <div className="mb-3">
                            <strong>Color:</strong>
                            <span className="color-box" style={{ background: "#1e88e5" }}></span>
                            <span className="color-box" style={{ background: "#e0c097" }}></span>
                            <span className="color-box" style={{ background: "#607d8b" }}></span>
                        </div>



                        <div className="mb-4">
                            <strong>Size:</strong>
                            <button className="btn btn-outline-secondary btn-sm me-2">Extra Large</button>
                            <button className="btn btn-outline-secondary btn-sm">Large</button>
                        </div>


                        <div className="d-flex align-items-center mb-4">
                            <div className="input-group qty-box me-3">
                                <button className="btn btn-outline-secondary" type="button">-</button>
                                <input type="text" className='form-control text-center' value="1" />
                                <button className="btn btn-outline-secondary" type="button">+</button>
                            </div>
                            <button className="btn add-cart-btn">
                                <i className="bi bi-bag"></i> Add to Cart
                            </button>
                        </div>


                        <div className="d-flex align-items-center">
                            <div className="social-icons me-4">
                                <i className="bi bi-facebook"></i>
                                <i className="bi bi-twitter"></i>
                                <i className="bi bi-linkedin"></i>
                                <i className="bi bi-google"></i>
                                <i className="bi bi-envelope"></i>
                            </div>
                            <div>
                                <i className="bi bi-heart"></i> Add to Wishlist
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Cart