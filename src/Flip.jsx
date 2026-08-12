import React, { useState } from "react";
import "./App.css";

/*
  =========================
  BACKEND API URL
  =========================

  Local:
  http://localhost:5000

  Deployed:
  VITE_API_URL=https://your-backend.onrender.com
*/

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [page, setPage] = useState("home");

  const [cart, setCart] = useState([]);

  const [search, setSearch] = useState("");

  const [wishlist, setWishlist] = useState([]);

  /* =========================
     LOGIN / OTP STATES
  ========================= */

  const [showLogin, setShowLogin] = useState(false);

  const [loginStep, setLoginStep] = useState("email");

  const [email, setEmail] = useState("");

  const [otp, setOtp] = useState("");

  const [loggedIn, setLoggedIn] = useState(false);

  const [loggedInEmail, setLoggedInEmail] = useState("");

  const [loading, setLoading] = useState(false);

  /* =========================
     PRODUCTS
  ========================= */

  const products = [
    {
      id: 1,
      name: "Samsung Galaxy S24 5G",
      category: "Smartphones",
      price: 59999,
      oldPrice: 74999,
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600",
    },
    {
      id: 2,
      name: "MacBook Air M2",
      category: "Laptops",
      price: 84999,
      oldPrice: 99999,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
    },
    {
      id: 3,
      name: "Sony Wireless Headphones",
      category: "Audio",
      price: 12999,
      oldPrice: 17999,
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    },
    {
      id: 4,
      name: "Apple Watch Series 9",
      category: "Smart Watches",
      price: 39999,
      oldPrice: 44999,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?w=600",
    },
    {
      id: 5,
      name: "Nike Air Max Shoes",
      category: "Fashion",
      price: 4999,
      oldPrice: 7999,
      rating: 4.4,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    },
    {
      id: 6,
      name: "Canon DSLR Camera",
      category: "Cameras",
      price: 42999,
      oldPrice: 49999,
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
    },
    {
      id: 7,
      name: "JBL Portable Speaker",
      category: "Speakers",
      price: 3999,
      oldPrice: 5999,
      rating: 4.3,
      image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    },
    {
      id: 8,
      name: "Premium Casual T-Shirt",
      category: "Fashion",
      price: 899,
      oldPrice: 1499,
      rating: 4.2,
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    },
  ];

  /* =========================
     EMAIL OTP AUTHENTICATION
  ========================= */

  const sendOTP = async () => {
    if (!email.trim()) {
      alert("Please enter your email address.");
      return;
    }

    if (!email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/send-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("📧 OTP sent successfully to your email!");

        setLoginStep("otp");
      } else {
        alert(
          data.message ||
            "Failed to send OTP."
        );
      }
    } catch (error) {
      console.error(
        "Send OTP Error:",
        error
      );

      alert(
        "Unable to connect to the backend. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    if (!otp) {
      alert("Please enter the OTP.");
      return;
    }

    if (otp.length !== 6) {
      alert(
        "Please enter the complete 6-digit OTP."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            otp: otp.trim(),
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setLoggedIn(true);

        setLoggedInEmail(
          data.email || email
        );

        setShowLogin(false);

        setLoginStep("email");

        setOtp("");

        alert("🎉 Login successful!");
      } else {
        alert(
          data.message ||
            "Invalid OTP."
        );
      }
    } catch (error) {
      console.error(
        "Verify OTP Error:",
        error
      );

      alert(
        "Unable to connect to the backend. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setLoggedIn(false);

    setLoggedInEmail("");

    setEmail("");

    setOtp("");

    setLoginStep("email");

    alert("You have been logged out.");
  };

  /* =========================
     CART
  ========================= */

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existing = currentCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return currentCart.map(
          (item) =>
            item.id === product.id
              ? {
                  ...item,
                  quantity:
                    item.quantity + 1,
                }
              : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });

    alert(
      `${product.name} added to cart!`
    );
  };

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => item.id !== id
      )
    );

    alert("Product removed from cart!");
  };

  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id &&
        item.quantity > 1
          ? {
              ...item,
              quantity:
                item.quantity - 1,
            }
          : item
      )
    );
  };

  /* =========================
     WISHLIST
  ========================= */

  const toggleWishlist = (id) => {
    setWishlist((currentWishlist) => {
      if (currentWishlist.includes(id)) {
        return currentWishlist.filter(
          (item) => item !== id
        );
      }

      return [
        ...currentWishlist,
        id,
      ];
    });
  };

  /* =========================
     TOTALS
  ========================= */

  const totalItems = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) =>
      total +
      item.price * item.quantity,
    0
  );

  /* =========================
     PLACE ORDER
  ========================= */

  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (!loggedIn) {
      alert(
        "Please login before placing your order."
      );

      setShowLogin(true);

      setLoginStep("email");

      return;
    }

    alert(
      "🎉 Your order has been placed successfully!"
    );

    setCart([]);

    setPage("home");
  };

  /* =========================
     FILTER PRODUCTS
  ========================= */

  const filteredProducts =
    products.filter((product) =>
      product.name
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  /* =========================
     PRODUCT CARD
  ========================= */

  const ProductCard = ({
    product,
  }) => {
    const discount = Math.round(
      ((product.oldPrice -
        product.price) /
        product.oldPrice) *
        100
    );

    return (
      <div className="product-card">

        <div className="product-image-box">

          <span className="discount">
            -{discount}%
          </span>

          <button
            className={`wishlist ${
              wishlist.includes(
                product.id
              )
                ? "liked"
                : ""
            }`}
            onClick={() =>
              toggleWishlist(
                product.id
              )
            }
          >
            {wishlist.includes(
              product.id
            )
              ? "♥"
              : "♡"}
          </button>

          <img
            src={product.image}
            alt={product.name}
          />

        </div>

        <div className="product-content">

          <span className="product-category">
            {product.category}
          </span>

          <h3>
            {product.name}
          </h3>

          <div className="rating">
            ⭐ {product.rating}

            <span>
              {" "}
              • 2.4k reviews
            </span>
          </div>

          <div className="product-price">

            <strong>
              ₹
              {product.price.toLocaleString()}
            </strong>

            <del>
              ₹
              {product.oldPrice.toLocaleString()}
            </del>

          </div>

          <div className="product-actions">

            <button
              className="cart-button"
              onClick={() =>
                addToCart(product)
              }
            >
              + Add to Cart
            </button>

            <button
              className="buy-button"
              onClick={() => {
                addToCart(product);

                setPage("checkout");
              }}
            >
              Buy Now
            </button>

          </div>

        </div>

      </div>
    );
  };

  /* =========================
     HOME
  ========================= */

  const Home = () => (
    <>
      <section className="hero">

        <div className="hero-text">

          <span className="hero-label">
            ✦ NEW COLLECTION 2026
          </span>

          <h1>
            Find things
            <br />

            <span>
              you'll love.
            </span>
          </h1>

          <p>
            Discover hand-picked
            products, exclusive deals
            and everything you need in
            one place.
          </p>

          <button
            className="explore-button"
            onClick={() =>
              document
                .getElementById(
                  "products"
                )
                ?.scrollIntoView({
                  behavior: "smooth",
                })
            }
          >
            Explore Products →
          </button>

        </div>

        <div className="hero-visual">

          <div className="hero-circle"></div>

          <div className="hero-product product-a">
            📱
          </div>

          <div className="hero-product product-b">
            🎧
          </div>

          <div className="hero-product product-c">
            ⌚
          </div>

          <div className="hero-small-card">

            <span>🔥</span>

            <div>

              <strong>
                Hot Deals
              </strong>

              <small>
                Up to 50% OFF
              </small>

            </div>

          </div>

        </div>

      </section>

      <section className="category-section">

        <div className="category-title">

          <span>
            Explore
          </span>

          <h2>
            Shop by Category
          </h2>

        </div>

        <div className="category-list">

          <div>
            📱
            <span>
              Mobiles
            </span>
          </div>

          <div>
            💻
            <span>
              Laptops
            </span>
          </div>

          <div>
            🎧
            <span>
              Audio
            </span>
          </div>

          <div>
            👟
            <span>
              Fashion
            </span>
          </div>

          <div>
            📷
            <span>
              Cameras
            </span>
          </div>

          <div>
            ⌚
            <span>
              Watches
            </span>
          </div>

        </div>

      </section>

      <section
        className="products-section"
        id="products"
      >

        <div className="section-top">

          <div>

            <span>
              OUR COLLECTION
            </span>

            <h2>
              Trending Products
            </h2>

          </div>

          <button
            onClick={() =>
              setPage("products")
            }
          >
            View all →
          </button>

        </div>

        <div className="product-grid">

          {filteredProducts
            .slice(0, 8)
            .map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

        </div>

      </section>
    </>
  );

  /* =========================
     PRODUCTS PAGE
  ========================= */

  const ProductsPage = () => (
    <main className="page">

      <div className="page-heading">

        <span>
          OUR STORE
        </span>

        <h1>
          All Products
        </h1>

        <p>
          Explore our complete
          collection.
        </p>

      </div>

      <div className="product-grid">

        {filteredProducts.map(
          (product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          )
        )}

      </div>

    </main>
  );

  /* =========================
     CART PAGE
  ========================= */

  const CartPage = () => (
    <main className="page">

      <div className="page-heading">

        <span>
          SHOPPING BAG
        </span>

        <h1>
          Your Cart
        </h1>

      </div>

      {cart.length === 0 ? (

        <div className="empty-cart">

          <div className="empty-icon">
            🛍️
          </div>

          <h2>
            Your bag is empty
          </h2>

          <p>
            Discover something amazing
            and add it to your cart.
          </p>

          <button
            onClick={() =>
              setPage("home")
            }
          >
            Start Shopping →
          </button>

        </div>

      ) : (

        <div className="cart-layout">

          <div className="cart-list">

            <div className="cart-list-header">

              <h2>
                Your Items

                <span>
                  {totalItems} items
                </span>
              </h2>

            </div>

            {cart.map((item) => (

              <div
                className="cart-product"
                key={item.id}
              >

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-product-info">

                  <span>
                    {item.category}
                  </span>

                  <h3>
                    {item.name}
                  </h3>

                  <strong>
                    ₹
                    {item.price.toLocaleString()}
                  </strong>

                  <div className="quantity">

                    <button
                      onClick={() =>
                        decreaseQuantity(
                          item.id
                        )
                      }
                    >
                      −
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(
                          item.id
                        )
                      }
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-button"
                    onClick={() =>
                      removeFromCart(
                        item.id
                      )
                    }
                  >
                    Remove item
                  </button>

                </div>

                <div className="item-total">

                  ₹
                  {(
                    item.price *
                    item.quantity
                  ).toLocaleString()}

                </div>

              </div>

            ))}

          </div>

          <div className="summary-card">

            <span>
              ORDER SUMMARY
            </span>

            <h2>
              Summary
            </h2>

            <div>

              <span>
                Subtotal
              </span>

              <strong>
                ₹
                {totalPrice.toLocaleString()}
              </strong>

            </div>

            <div>

              <span>
                Shipping
              </span>

              <strong className="green">
                FREE
              </strong>

            </div>

            <div>

              <span>
                Discount
              </span>

              <strong className="green">
                Applied
              </strong>

            </div>

            <hr />

            <div className="summary-total">

              <span>
                Total
              </span>

              <strong>
                ₹
                {totalPrice.toLocaleString()}
              </strong>

            </div>

            <button
              onClick={() => {

                if (!loggedIn) {

                  alert(
                    "Please login before checkout."
                  );

                  setShowLogin(true);

                  setLoginStep("email");

                  return;
                }

                setPage("checkout");

              }}
            >
              Continue to Checkout →
            </button>

          </div>

        </div>

      )}

    </main>
  );

  /* =========================
     CHECKOUT PAGE
  ========================= */

  const CheckoutPage = () => (
    <main className="page">

      <div className="page-heading">

        <span>
          SECURE CHECKOUT
        </span>

        <h1>
          Complete Your Order
        </h1>

      </div>

      <div className="checkout-layout">

        <div>

          <div className="checkout-card">

            <div className="checkout-number">
              01
            </div>

            <div className="checkout-content">

              <h2>
                Delivery Information
              </h2>

              <p>
                Where should we deliver
                your order?
              </p>

              <div className="form-grid">

                <input
                  placeholder="Full Name"
                />

                <input
                  placeholder="Phone Number"
                />

                <input
                  placeholder="PIN Code"
                />

                <input
                  placeholder="City"
                />

              </div>

              <input
                className="full-field"
                placeholder="House / Building / Street"
              />

              <textarea
                placeholder="Additional address details"
              ></textarea>

            </div>

          </div>

          <div className="checkout-card">

            <div className="checkout-number">
              02
            </div>

            <div className="checkout-content">

              <h2>
                Payment Method
              </h2>

              <p>
                Select your preferred
                payment method.
              </p>

              <label className="payment">

                <input
                  type="radio"
                  name="payment"
                  defaultChecked
                />

                <div>

                  <strong>
                    Cash on Delivery
                  </strong>

                  <span>
                    Pay when your order arrives
                  </span>

                </div>

              </label>

              <label className="payment">

                <input
                  type="radio"
                  name="payment"
                />

                <div>

                  <strong>
                    UPI Payment
                  </strong>

                  <span>
                    Google Pay, PhonePe, Paytm
                  </span>

                </div>

              </label>

              <label className="payment">

                <input
                  type="radio"
                  name="payment"
                />

                <div>

                  <strong>
                    Credit / Debit Card
                  </strong>

                  <span>
                    Visa, Mastercard, RuPay
                  </span>

                </div>

              </label>

            </div>

          </div>

        </div>

        <div className="checkout-summary">

          <span>
            YOUR ORDER
          </span>

          <h2>
            Order Summary
          </h2>

          {cart.map((item) => (

            <div
              className="checkout-item"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <div>

                <strong>
                  {item.name}
                </strong>

                <span>
                  Qty: {item.quantity}
                </span>

              </div>

              <b>
                ₹
                {(
                  item.price *
                  item.quantity
                ).toLocaleString()}
              </b>

            </div>

          ))}

          <hr />

          <div className="checkout-price">

            <span>
              Subtotal
            </span>

            <span>
              ₹
              {totalPrice.toLocaleString()}
            </span>

          </div>

          <div className="checkout-price">

            <span>
              Delivery
            </span>

            <span className="green">
              FREE
            </span>

          </div>

          <div className="checkout-total">

            <span>
              Total
            </span>

            <strong>
              ₹
              {totalPrice.toLocaleString()}
            </strong>

          </div>

          <button
            className="place-order"
            onClick={placeOrder}
          >
            🔒 Place Order
          </button>

        </div>

      </div>

    </main>
  );

  /* =========================
     LOGIN / OTP MODAL
  ========================= */

  const LoginModal = () => {

    if (!showLogin) {
      return null;
    }

    return (
      <div className="login-overlay">

        <div className="login-modal">

          <button
            className="close-login"
            onClick={() => {
              setShowLogin(false);
              setOtp("");
            }}
          >
            ×
          </button>

          {loginStep === "email" && (
            <>
              <div className="login-logo">
                S
              </div>

              <h2>
                Welcome to ShopEasy
              </h2>

              <p>
                Enter your email address
                to continue shopping.
              </p>

              <div className="login-input">

                <span>
                  📧
                </span>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(
                      e.target.value
                    )
                  }
                  onKeyDown={(e) => {

                    if (
                      e.key === "Enter"
                    ) {
                      sendOTP();
                    }

                  }}
                />

              </div>

              <button
                className="otp-button"
                onClick={sendOTP}
                disabled={loading}
              >
                {loading
                  ? "Sending OTP..."
                  : "Send OTP"}
              </button>

              <small>
                A 6-digit OTP will be
                sent to your email.
              </small>
            </>
          )}

          {loginStep === "otp" && (
            <>
              <div className="login-logo">
                ✓
              </div>

              <h2>
                Verify Your Email
              </h2>

              <p>
                We sent a 6-digit OTP to
                <br />

                <strong>
                  {email}
                </strong>
              </p>

              <div className="otp-input">

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength="6"
                  placeholder="000000"
                  value={otp}
                  autoFocus
                  onChange={(e) => {

                    const value =
                      e.target.value.replace(
                        /\D/g,
                        ""
                      );

                    setOtp(value);
                  }}
                  onKeyDown={(e) => {

                    if (
                      e.key === "Enter"
                    ) {
                      verifyOTP();
                    }

                  }}
                />

              </div>

              <button
                className="otp-button"
                onClick={verifyOTP}
                disabled={loading}
              >
                {loading
                  ? "Verifying..."
                  : "Verify OTP"}
              </button>

              <button
                className="back-login"
                onClick={() => {
                  setLoginStep("email");
                  setOtp("");
                }}
              >
                ← Change Email
              </button>

              <button
                className="resend-button"
                onClick={sendOTP}
                disabled={loading}
              >
                Resend OTP
              </button>

            </>
          )}

        </div>

      </div>
    );
  };

  /* =========================
     MAIN RETURN
  ========================= */

  return (
    <div className="app">

      {/* HEADER */}

      <header className="header">

        <div
          className="brand"
          onClick={() =>
            setPage("home")
          }
        >

          <div className="brand-symbol">
            S
          </div>

          <div>

            <h2>
              ShopEasy
            </h2>

            <span>
              Find what you love.
            </span>

          </div>

        </div>

        <div className="search">

          <span>
            ⌕
          </span>

          <input
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            placeholder="Search products..."
          />

        </div>

        <div className="header-actions">

          {/* WISHLIST */}

          <button
            onClick={() =>
              alert(
                `You have ${wishlist.length} wishlist item(s)`
              )
            }
          >
            ♡
          </button>

          {/* LOGIN */}

          {loggedIn ? (

            <button
              onClick={logout}
              title={loggedInEmail}
            >
              <span className="user-icon">
                ◉
              </span>

              Logout
            </button>

          ) : (

            <button
              onClick={() => {
                setShowLogin(true);
                setLoginStep("email");
              }}
            >
              <span className="user-icon">
                ◉
              </span>

              Login
            </button>

          )}

          {/* CART */}

          <button
            className="cart-icon"
            onClick={() =>
              setPage("cart")
            }
          >

            🛒

            {totalItems > 0 && (
              <span>
                {totalItems}
              </span>
            )}

          </button>

        </div>

      </header>

      {/* NAVIGATION */}

      <nav className="navigation">

        <button
          onClick={() =>
            setPage("home")
          }
          className={
            page === "home"
              ? "active"
              : ""
          }
        >
          Home
        </button>

        <button
          onClick={() =>
            setPage("products")
          }
          className={
            page === "products"
              ? "active"
              : ""
          }
        >
          Discover
        </button>

        <button
          onClick={() =>
            setPage("cart")
          }
          className={
            page === "cart"
              ? "active"
              : ""
          }
        >
          Shopping Bag
        </button>

        <span></span>

        <small>
          Free delivery on orders above ₹999
        </small>

      </nav>

      {/* CONTENT */}

      {page === "home" && (
        <Home />
      )}

      {page === "products" && (
        <ProductsPage />
      )}

      {page === "cart" && (
        <CartPage />
      )}

      {page === "checkout" && (
        <CheckoutPage />
      )}

      {/* LOGIN MODAL */}

      <LoginModal />

      {/* FOOTER */}

      <footer className="footer">

        <div>

          <div className="footer-brand">

            <div className="brand-symbol">
              S
            </div>

            <h2>
              ShopEasy
            </h2>

          </div>

          <p>
            A modern shopping experience
            made simple.
          </p>

        </div>

        <div>

          <h3>
            SHOP
          </h3>

          <p>
            All Products
          </p>

          <p>
            Trending
          </p>

          <p>
            New Arrivals
          </p>

        </div>

        <div>

          <h3>
            HELP
          </h3>

          <p>
            Contact Us
          </p>

          <p>
            Shipping
          </p>

          <p>
            Returns
          </p>

        </div>

        <div>

          <h3>
            FOLLOW
          </h3>

          <p>
            Instagram
          </p>

          <p>
            Facebook
          </p>

          <p>
            Twitter
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;