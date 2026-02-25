import React from "react";

const Header = () => {
    return (
        <header className="bg-dark text-white py-3 shadow-sm">
            <div className="container d-flex justify-content-between align-items-center">
                
                <h4 className="m-0 fw-bold">MyShop</h4>

                <nav>
                    <ul className="nav">
                        <li className="nav-item">
                            <a href="#" className="nav-link text-white">Home</a>
                        </li>
                        <li className="nav-item">
                            <a href="#" className="nav-link text-white">Shop</a>
                        </li>
                        <li className="nav-item">
                            <a href="#" className="nav-link text-white">Reviews</a>
                        </li>
                        <li className="nav-item">
                            <a href="#" className="nav-link text-white">Contact</a>
                        </li>
                    </ul>
                </nav>

                <div>
                    <i className="bi bi-search me-3"></i>
                    <i className="bi bi-person me-3"></i>
                    <i className="bi bi-cart"></i>
                </div>

            </div>
        </header>
    );
};

export default Header;