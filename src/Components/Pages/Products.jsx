import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Products = () => {

  const locationObj = useLocation()
  let bool = locationObj.pathname.startsWith(`/adminportal`)

  let [products, setProducts] = useState([])
  let [category, setCategory] = useState("all")

  let fetchApi = async () => {
    let apidata = await axios.get('https://anvora-api-snnk.onrender.com/products')
    setProducts(apidata.data)
  }
  useEffect(() => {
    fetchApi()
  }, [])

  const navigate = useNavigate()

  let handleViewMoreBtn = (id) => {
    if(bool){
      navigate(`/adminportal/viewmore/${id}`)
    }else{
      navigate(`/usersportal/viewmore/${id}`)
    }
  }

  return (
    <>
      <div className="products">

        <div className="head">
          <h1>All Products</h1>

          {bool && <button onClick={() => { navigate(`/adminportal/addproducts`) }}>
            Add Product
          </button>}
        </div>

        <div className="heading">
          <p>OUR COLLECTION</p>
          <h1>Discover Your Favorites</h1>
          <span>Find the perfect products for your everyday needs.</span>
        </div>


        <div className="category-buttons">
          <button onClick={() => setCategory("all")}>All</button>

          <button onClick={() => setCategory("men's clothing")}>
            Men's Clothing
          </button>

          <button onClick={() => setCategory("women's clothing")}>
            Women's Clothing
          </button>

          <button onClick={() => setCategory("jewelery")}>
            Jewelery
          </button>

          <button onClick={() => setCategory("electronics")}>
            Electronics
          </button>
        </div>

        <div className="container">

          {products.filter((elem) => category === "all" || elem.category === category).map((elem) => {

            let { id, category, image, rating, price, title } = elem

            return (
              <div className="card" key={id}>

                <div className="image">
                  <span className="category">{category}</span>
                  <img src={image} alt={title} />
                </div>

                <div className="details">

                  <h3>{title}</h3>

                  <div className="rating">
                    <span>★ {rating.rate}</span>
                    <small>({rating.count} reviews)</small>
                  </div>

                  <div className="bottom">

                    <div className="price">
                      <small>Price</small>
                      <h2>₹{(price * 96).toFixed(0)}</h2>
                    </div>

                    <button onClick={() => { handleViewMoreBtn(id) }}>
                      View More
                    </button>

                  </div>

                </div>

              </div>
            )
          })}

        </div>
      </div>
    </>
  )
}

export default Products
