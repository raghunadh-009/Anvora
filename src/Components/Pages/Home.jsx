

import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {

    return (
        <div className="home">

            <section className="hero">

                <div className="heroText">

                    <p className="tag">
                        STYLE, EVERYDAY - CONSIDERED
                    </p>

                    <h1>
                        A good day
                        <span> starts here.</span>
                    </h1>

                    <p className="description">
                        Discover distinctive fashion, thoughtful technology
                        and small upgrades for home, handpicked to bring
                        more style and ease to the everyday.
                    </p>

                    <div className="heroButtons">
                        <button className="shop">
                            Shop Now →
                        </button>

                        <button className="explore">
                            Explore More
                        </button>
                    </div>

                    <div className="details">

                        <div>
                            <h2>Curated</h2>
                            <p>A thoughtful edit</p>
                        </div>

                        <div>
                            <h2>Useful</h2>
                            <p>Made for everyday</p>
                        </div>

                        <div>
                            <h2>Distinctive</h2>
                            <p>Find your kind of style</p>
                        </div>

                    </div>

                </div>

                <div className="heroImage">

                    <img
                        className="mainImage"
                        src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&auto=format&fit=crop&q=85"
                        alt="A warm boutique display of curated clothing"
                    />

                    <div className="smallImage">

                        <img
                            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=85"
                            alt="A classic wristwatch"
                        />

                    </div>

                </div>

            </section>


            <section className="categories">

                <div className="heading">
                    <p>MADE FOR YOUR EVERYDAY</p>
                    <h2>Find your next favorite</h2>
                </div>

                <div className="categoryList">

                    <div className="category">
                        <img
                            src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&auto=format&fit=crop&q=85"
                            alt="A laptop on a desk"
                        />
                        <h3>Technology</h3>
                    </div>

                    <div className="category">
                        <img
                            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=85"
                            alt="A curated fashion wardrobe"
                        />
                        <h3>Fashion</h3>
                    </div>

                    <div className="category">
                        <img
                            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=85"
                            alt="A warm, thoughtfully styled living room"
                        />
                        <h3>Home & Living</h3>
                    </div>

                    <div className="category">
                        <img
                            src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&auto=format&fit=crop&q=85"
                            alt="A pair of classic leather shoes"
                        />
                        <h3>Footwear</h3>
                    </div>

                </div>
            </section>


            <section className="banner">

                <div>
                    <p>A NOTE FROM ANVORA</p>

                    <h2>Make room for good things.</h2>

                    <h3>Considered finds for a life well lived.</h3>

                    <button>
                        Discover the collection →
                    </button>
                </div>

            </section>


            <section className="features">

                <div>
                    <h2>🚚</h2>
                    <h3>A Thoughtful Edit</h3>
                    <p>A considered mix of fashion, home, tech and more</p>
                </div>

                <div>
                    <h2>🔒</h2>
                    <h3>Everyday, Elevated</h3>
                    <p>Useful finds and small details for daily life</p>
                </div>

                <div>
                    <h2>↩️</h2>
                    <h3>Made to Be Found</h3>
                    <p>Explore new favorites across our collection</p>
                </div>

                <div>
                    <h2>🎧</h2>
                    <h3>Your Kind of Style</h3>
                    <p>Discover pieces that reflect the way you live</p>
                </div>

            </section>


            <footer className="footer">

                <div>
                    <h2>
                        ANVORA<span>.</span>
                    </h2>

                    <p>
                        A thoughtful collection of fashion, home and
                        everyday essentials, chosen with care.
                    </p>
                </div>

                <div>
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/about">About Us</Link>
                </div>

                <div>
                    <h3>Customer Support</h3>
                    <Link to="/contact">Contact Us</Link>
                    <Link to="/shipping">Shipping Policy</Link>
                    <Link to="/returns">Return Policy</Link>
                </div>

                <div>
                    <h3>Follow Us</h3>
                    <p>Instagram | Facebook | Twitter</p>
                </div>

                <p className="copyright">
                    © 2026 ANVORA. All Rights Reserved.
                </p>

            </footer>

        </div>
    )
}

export default Home
