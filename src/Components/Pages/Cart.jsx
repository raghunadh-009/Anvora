import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Cart = () => {

    const navigate = useNavigate()

    let [cart, setCart] = useState([])
    let [updating, setUpdating] = useState(false)


    let fetchCartApi = async () =>{
        try{
            let cartApi = await axios.get(`https://anvora-api-snnk.onrender.com/cart`)
            setCart(cartApi.data)
        } catch (error){
            toast.error("Failed to Fetch Cart")
        }
    }

    useEffect(() =>{
        fetchCartApi()
    }, [])


    // Increase and Decrease Quantity

    let handleQuantity = async (id, quantity) =>{

        if (updating || quantity < 0){
            return
        }

        setUpdating(true)

        const previousCart = cart
        const updatedCart = quantity === 0
            ? cart.filter(elem => elem.id !== id)
            : cart.map(elem => elem.id === id ? { ...elem, quantity } : elem)
        setCart(updatedCart)

        try {

            if (quantity === 0){

                await axios.delete(`https://anvora-api-snnk.onrender.com/cart/${id}`)

                toast.info("Product Removed from Cart")

            } else {

                await axios.patch(`https://anvora-api-snnk.onrender.com/cart/${id}`,{
                    quantity: quantity
                })
            }

        } catch (error){
            setCart(previousCart)
            toast.error("Failed to Update Cart")
        } finally {
            setUpdating(false)
        }

    }


    // Grand Total

    let totalPrice = cart.reduce((acc, elem) =>{
        return acc + Math.round(elem.price * 96) * elem.quantity
    }, 0)


    return (
        <>
            <div className="cart">

                <div className="head">

                    <h1>My Shopping Cart</h1>

                    <button onClick={() => navigate(`/usersportal/products`)}>
                        Continue Shopping
                    </button>

                </div>


                {cart.length === 0 ?

                    <div className="empty-cart">

                        <h2>Your Cart is Empty</h2>

                        <p>
                            Discover your favorite products at Prime Pick.
                        </p>

                        <button onClick={() => navigate(`/usersportal/products`)}>
                            Explore Products
                        </button>

                    </div>

                    :

                    <div className="container">

                        <div className="items">

                            {cart.map((elem) => {

                                let { id, title, category, image, price, quantity } = elem

                                let singlePrice = Math.round(price * 96)

                                return (

                                    <div className="card" key={id}>

                                        <div className="image">

                                            <img src={image} alt={title} />

                                        </div>


                                        <div className="details">

                                            <span className="category">
                                                {category}
                                            </span>

                                            <h3>{title}</h3>

                                            <div className="price">
                                                Unit Price : ₹{singlePrice}
                                            </div>


                                            <div className="quantity">

                                                <button
                                                    onClick={() => handleQuantity(id, quantity - 1)}
                                                    disabled={updating}
                                                >
                                                    -
                                                </button>

                                                <span>{quantity}</span>

                                                <button
                                                    onClick={() => handleQuantity(id, quantity + 1)}
                                                    disabled={updating}
                                                >
                                                    +
                                                </button>

                                            </div>

                                        </div>


                                        <div className="amount">

                                            <p>Total Price</p>

                                            <h2>₹{singlePrice * quantity}</h2>

                                        </div>

                                    </div>

                                )
                            })}

                        </div>


                        <div className="summary">

                            <h2>Order Summary</h2>

                            <div className="row">

                                <span>Products</span>

                                <span>{cart.length}</span>

                            </div>


                            <div className="row">

                                <span>Total Quantity</span>

                                <span>
                                    {cart.reduce((acc, elem) => {
                                        return acc + elem.quantity
                                    }, 0)}
                                </span>

                            </div>


                            <div className="row">

                                <span>Subtotal</span>

                                <span>₹{totalPrice}</span>

                            </div>

                            <hr />

                            <div className="total">

                                <h3>Grand Total</h3>

                                <h2>₹{totalPrice}</h2>

                            </div>

                        </div>

                    </div>

                }

            </div>
        </>
    )
}

export default Cart