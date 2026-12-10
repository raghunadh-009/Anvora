// import axios from 'axios'
import api from '../api'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AddProducts = () => {
    const navigate = useNavigate()

    let handleClose = () => {
        navigate(`/adminportal/products`)
    }

    let [formData, setformData] = useState({
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
        rating: {
            rate: "",
            count: ""
        }
    })

    let handleInput = (e) => {
        let key = e.target.name
        let val = e.target.value

        if (key === "rate" || key === "count") {
            setformData({
                ...formData,
                rating: {
                    ...formData.rating,
                    [key]: val
                }
            })
        }
        else {
            setformData({
                ...formData,
                [key]: val
            })
        }
    }

    let handleSubmit = async (e) => {
        e.preventDefault()

        try {
            let newProduct = {
                ...formData,
                price: Number(formData.price) / 96,
                rating: {
                    rate: Number(formData.rating.rate),
                    count: Number(formData.rating.count)
                }
            }

            // console.log(newProduct);

            
            await api.post('/products', newProduct)

            toast.success(`Product is added`)

            setformData({
                title: "",
                price: "",
                description: "",
                category: "",
                image: "",
                rating: {
                    rate: "",
                    count: ""
                }
            })

            navigate(`/adminportal/products`)

        } catch (error) {
            toast.error(`Network Error`)
        } finally {
            console.log("Done")
        }
    }

    return (
        <>
            <div className="add-products">
                <div className="head">
                    <h1>Add Product</h1>
                    <div className="close">
                        <button onClick={handleClose}>
                            ❌
                        </button>
                    </div>
                </div>

                <div className="formbox">
                    <form onSubmit={handleSubmit}>
                        <label>
                            Enter Title :
                            <input
                                type="text"
                                placeholder='Enter Title'
                                onChange={handleInput}
                                name="title"
                                value={formData.title}
                                required
                            />
                        </label>

                        <label>
                            Price :
                            <input
                                type="text"
                                placeholder='Enter Price'
                                onChange={handleInput}
                                name="price"
                                value={formData.price}
                                required
                            />
                        </label>

                        <label>
                            Description :
                            <textarea
                                placeholder='Enter Description'
                                onChange={handleInput}
                                name="description"
                                value={formData.description}
                                required
                            ></textarea>
                        </label>

                        <label>
                            Category :
                            <select
                                name="category"
                                onChange={handleInput}
                                value={formData.category}
                                required
                            >
                                <option value="">-----Select Category------</option>
                                <option value="men's clothing">Men's</option>
                                <option value="jewelery">Jewellery</option>
                                <option value="electronics">Electronics</option>
                                <option value="women's clothing">Women's</option>
                            </select>
                        </label>

                        <label>
                            Image Path :
                            <input
                                type="text"
                                placeholder='Enter Image URL: '
                                onChange={handleInput}
                                name="image"
                                value={formData.image}
                                required
                            />
                        </label>

                        <label>
                            Rating :
                            <input
                                type="text"
                                placeholder='Enter Rating'
                                onChange={handleInput}
                                name="rate"
                                value={formData.rating.rate}
                                required
                            />
                        </label>

                        <label>
                            Count :
                            <input
                                type="text"
                                placeholder='Enter Count'
                                onChange={handleInput}
                                name="count"
                                value={formData.rating.count}
                                required
                            />
                        </label>

                        <button>
                            Add Product
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddProducts
