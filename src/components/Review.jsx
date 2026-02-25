import React, { useState } from "react";

const Review = () => {
    const [formData, setFormData] = useState({
        name: "",
        image: "",
        email: "",
        rating: "",
        gender: "",
        comment: ""
    });

    const [errors, setErrors] = useState({});
    const [reviews, setReviews] = useState([]);

    const validate = () => {
        let newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.image.trim()) {
            newErrors.image = "Profile image link is required";
        }

        if (!formData.email.includes("@")) {
            newErrors.email = "Valid email is required";
        }

        if (!formData.rating || formData.rating < 1 || formData.rating > 5) {
            newErrors.rating = "Rating must be between 1 and 5";
        }

        if (!formData.gender) {
            newErrors.gender = "Gender is required";
        }

        if (!formData.comment.trim()) {
            newErrors.comment = "Comment is required";
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();

        if (Object.keys(validationErrors).length === 0) {
            setReviews([...reviews, formData]);

            setFormData({
                name: "",
                image: "",
                email: "",
                rating: "",
                gender: "",
                comment: ""
            });

            setErrors({});
        } else {
            setErrors(validationErrors);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="light-wrapper bg-color">
            <div className="container">
                <div className="light-grid">

                    <div className="light-form-card">
                        <h3 className="light-title">Review Form</h3>

                        <form onSubmit={handleSubmit}>
                            <div className="light-field">
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Full Name"
                                    className={`light-input ${errors.name ? "light-error-border" : ""}`}
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                                {errors.name && <small className="light-error">{errors.name}</small>}
                            </div>

                            <div className="light-field">
                                <input
                                    type="text"
                                    name="image"
                                    placeholder="Profile Image URL"
                                    className={`light-input ${errors.image ? "light-error-border" : ""}`}
                                    value={formData.image}
                                    onChange={handleChange}
                                />
                                {errors.image && <small className="light-error">{errors.image}</small>}
                            </div>

                            <div className="light-field">
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    className={`light-input ${errors.email ? "light-error-border" : ""}`}
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                                {errors.email && <small className="light-error">{errors.email}</small>}
                            </div>

                            <div className="light-field">
                                <div className="star-rating">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <span
                                            key={star}
                                            className={`star ${star <= formData.rating ? "active" : ""}`}
                                            onClick={() =>
                                                setFormData({ ...formData, rating: star })
                                            }
                                        >
                                            ★
                                        </span>
                                    ))}
                                </div>
                                {errors.rating && <small className="light-error">{errors.rating}</small>}
                            </div>

                            <div className="light-field">
                                <select
                                    name="gender"
                                    className={`light-select ${errors.gender ? "light-error-border" : ""}`}
                                    value={formData.gender}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Gender</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                </select>
                                {errors.gender && <small className="light-error">{errors.gender}</small>}
                            </div>

                            <div className="light-field">
                                <textarea
                                    name="comment"
                                    placeholder="Write your comment..."
                                    rows="3"
                                    className={`light-textarea ${errors.comment ? "light-error-border" : ""}`}
                                    value={formData.comment}
                                    onChange={handleChange}
                                />
                                {errors.comment && <small className="light-error">{errors.comment}</small>}
                            </div>

                            <button type="submit" className="light-button">
                                Submit Review
                            </button>
                        </form>
                    </div>

                    <div className="light-review-card">
                        <h4 className="light-title">Customer Reviews</h4>

                        {reviews.length === 0 ? (
                            <p className="light-empty">No reviews added yet.</p>
                        ) : (
                            <div className="light-review-grid">
                                {reviews.map((review, index) => (
                                    <div key={index} className="light-review-item">
                                        <img
                                            src={review.image}
                                            alt="profile"
                                            className="light-avatar"
                                        />
                                        <h6 className="light-name">{review.name}</h6>
                                        <small className="light-email">{review.email}</small>

                                        <div className="light-rating">
                                            {"⭐".repeat(review.rating)}
                                        </div>

                                        <p className="light-gender">
                                            <strong>Gender:</strong> {review.gender}
                                        </p>

                                        <p className="light-comment">
                                            "{review.comment}"
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Review;