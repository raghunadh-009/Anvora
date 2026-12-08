import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'

const ViewMore = () =>{

  let params = useParams()
  let productId = params.id
  const navigate = useNavigate()
  let location = useLocation()

  let [singleCard, setSingleCard] = useState({})
  let [adding, setAdding] = useState(false)

  let bool = location.pathname.includes('/adminportal')

  let fetchOneCard = async () =>{
    let OneProduct = await axios.get(`http://localhost:4000/products/${productId}`)
    setSingleCard(OneProduct.data)
  }
  useEffect(() =>{
    fetchOneCard()
  }, [productId])

  // Add to Cart Functionality

  let addToCart = async () =>{

    setAdding(true)
    try {
      let cartApi = await axios.get(`http://localhost:4000/cart`)

      let existingProduct = cartApi.data.find(
        elem => elem.id === singleCard.id
      )
      if (existingProduct){
        await axios.patch(
          `http://localhost:4000/cart/${existingProduct.id}`,
          {
            quantity: existingProduct.quantity + 1
          }
        )

        toast.success("Product Quantity Updated")

      } else{
        let newProduct = {
          ...singleCard,
          quantity: 1
        }

        await axios.post(`http://localhost:4000/cart`, newProduct)

        toast.success("Product Added to Cart")
      }
      navigate(`/usersportal/cart`)
    } catch (error) {
      toast.error("Failed to Add Product")
    } finally {
      setAdding(false)
    }
  }

  // Admin Delete Functionality

  let handleDelete = async () =>{

    let confirmDelete = window.confirm('Do you want to delete this Product')

    if (confirmDelete){
      await axios.delete(`http://localhost:4000/products/${productId}`)
      toast.info(`Product is Deleted`)
      navigate(`/adminportal/products`)
    }
    else {
      toast.warn(`Product is not Deleted`)
    }
  }


  let {title, price, description, category, image, rating} = singleCard

  return (
    <>
      <div className="viewmore">

        <div className="card">

          <button className="close" onClick={() => navigate(-1)}>
            &times;
          </button>

          <div className="left">

            <div className="category">{category}</div>

            <div className="image">
              <img src={image} alt={title} />
            </div>

          </div>

          <div className="right">

            <div className="title">{title}</div>

            <div className="desc">{description}</div>

            <div className="box">

              <div className="rating">
                <div className="rate">{rating?.rate} ★</div>
                <div className="count">{rating?.count} Reviews</div>
              </div>

              <div className="price">
                ₹{(price * 96).toFixed(0)}
              </div>

            </div>

            <div className="btn">

              {bool ?
                <button className="delete" onClick={handleDelete}>
                  Delete
                </button>
                :
                <button
                  className="add"
                  onClick={addToCart}
                  disabled={adding || !singleCard.id}
                >
                  Add to Cart
                </button>
              }

            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default ViewMore