import React, { useEffect, useState, useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'

import { getProduct } from "../Store/ActionCreators/ProductActionCreators"
import { createCart, getCart } from "../Store/ActionCreators/CartActionCreators"
import { createWishlist, getWishlist } from "../Store/ActionCreators/WishlistActionCreators"

export default function SingleProduct() {
    let [product, setProduct] = useState(null)
    let [qty, setQty] = useState(1)
    let [loading, setLoading] = useState(true)
    let [relatedProducts, setRelatedProducts] = useState([])

    let navigate = useNavigate()
    let dispatch = useDispatch()
    let { id } = useParams()

    let allProductStateData = useSelector(state => state.ProductStateData)
    let allCartStateData = useSelector(state => state.CartStateData)
    let allWishlistStateData = useSelector(state => state.WishlistStateData)

    const productId = useMemo(() => {
        if (!id) return null
        const parsed = Number(id)
        return isNaN(parsed) ? null : parsed
    }, [id])

    useEffect(() => {
        dispatch(getProduct())
        dispatch(getCart())
        dispatch(getWishlist())
    }, [])

    useEffect(() => {
        if (!productId) {
            setLoading(false)
            return
        }

        if (!allProductStateData.length) {
            dispatch(getProduct())
            dispatch(getCart())
            dispatch(getWishlist())
            return
        }

        const products = allProductStateData.slice(1).reverse()
        const foundProduct = products.find((x) => Number(x.id) === productId)

        if (foundProduct) {
            setProduct(foundProduct)
            setRelatedProducts(
                products.filter((p) =>
                    p.maincategory === foundProduct.maincategory &&
                    p.subcategory === foundProduct.subcategory &&
                    p.brand === foundProduct.brand &&
                    p.id !== foundProduct.id
                )
            )
        }
        setLoading(false)
    }, [allProductStateData.length, productId, dispatch])

    function addToCart() {
        if (!localStorage.getItem("login")) {
            navigate("/login")
            return
        }

        if (!product) return

        const item = allCartStateData.slice(1).find((x) =>
            x.productid === product.id &&
            x.userid === localStorage.getItem("userid")
        )

        if (!item) {
            const newItem = {
                userid: localStorage.getItem("userid"),
                productid: product.id,
                name: product.name,
                brand: product.brand,
                color: product.color,
                size: product.size,
                pic: product.pic1,
                price: product.finalprice,
                qty: parseInt(qty),
                total: product.finalprice * qty
            }
            dispatch(createCart(newItem))
        }
        navigate("/cart")
    }

    function addToWishlist() {
        if (!localStorage.getItem("login")) {
            navigate("/login")
            return
        }

        if (!product) return

        const item = allWishlistStateData.slice(1).find((x) =>
            x.productid === product.id &&
            x.userid === localStorage.getItem("userid")
        )

        if (!item) {
            const newItem = {
                userid: localStorage.getItem("userid"),
                productid: product.id,
                name: product.name,
                brand: product.brand,
                color: product.color,
                size: product.size,
                pic: product.pic1,
                price: product.finalprice
            }
            dispatch(createWishlist(newItem))
        }
        navigate("/profile")
    }

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "50vh" }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="sr-only">Loading...</span>
                </div>
            </div>
        )
    }

    if (!product) {
        return (
            <div className="container my-5 text-center">
                <h3>Product not found</h3>
                <Link to="/" className="btn btn-primary mt-3">Go to Home</Link>
            </div>
        )
    }

    return (
        <>
            {/* breadcrumb-section */}
            <div className="breadcrumb-section breadcrumb-bg">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-8 offset-lg-2 text-center">
                            <div className="breadcrumb-text">
                                <h5 className='text-light'>
                                    <Link to="/" className='text-light'>Home</Link>
                                    <i className='fa fa-arrow-right mx-3'></i>
                                    Single Product
                                </h5>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* single product */}
            <div className="single-product my-4">
                <div className="container-fluid">
                    <div className="row">

                        {/* image carousel (UNCHANGED bootstrap) */}
                        <div className="col-md-5">
                            <div id="carouselExampleIndicators" className="carousel slide" data-ride="carousel">
                                <ol className="carousel-indicators">
                                    <li data-target="#carouselExampleIndicators" data-slide-to="0" className="active"></li>
                                    <li data-target="#carouselExampleIndicators" data-slide-to="1"></li>
                                    <li data-target="#carouselExampleIndicators" data-slide-to="2"></li>
                                    <li data-target="#carouselExampleIndicators" data-slide-to="3"></li>
                                </ol>

                                <div className="carousel-inner">
                                    <div className="carousel-item active">
                                        <img src={product?.pic1 ? `/assets/images/${product.pic1}` : "/assets/images/no-image.png"} height="500px" className="d-block w-100" alt="" />
                                    </div>
                                    <div className="carousel-item">
                                        <img src={product?.pic2 ? `/assets/images/${product.pic2}` : "/assets/images/no-image.png"} height="500px" className="d-block w-100" alt="" />
                                    </div>
                                    <div className="carousel-item">
                                        <img src={product?.pic3 ? `/assets/images/${product.pic3}` : "/assets/images/no-image.png"} height="500px" className="d-block w-100" alt="" />
                                    </div>
                                    <div className="carousel-item">
                                        <img src={product?.pic4 ? `/assets/images/${product.pic4}` : "/assets/images/no-image.png"} height="500px" className="d-block w-100" alt="" />
                                    </div>
                                </div>

                                <a className="carousel-control-prev" href="#carouselExampleIndicators" role="button" data-slide="prev">
                                    <span className="carousel-control-prev-icon"></span>
                                </a>

                                <a className="carousel-control-next" href="#carouselExampleIndicators" role="button" data-slide="next">
                                    <span className="carousel-control-next-icon"></span>
                                </a>
                            </div>
                        </div>

                        {/* single-product */}

                        <div className="col-md-7">
                            <div className="single-product-content">
                                <h3>{product?.name || "Loading..."}</h3>
                                <p className="single-product-pricing">
                                    <span>{product?.maincategory}/{product?.subcategory}/{product?.brand}</span>
                                </p>

                                <p className="single-product-pricing">
                                    <span>
                                        {product?.color || "-"} /
                                        {product?.size || "-"}
                                    </span>
                                </p>

                                <p className="single-product-pricing">
                                    <span>
                                        <del className='text-danger'>&#8377;{product?.baseprice}</del>
                                        {' '}&#8377;{product?.finalprice}
                                        <sup className='text-success'>{product?.discount}% Off</sup>
                                    </span>
                                </p>

                                <p>{product?.description || "Loading..."}</p>

                                <div className="single-product-form">
                                    <form action="index.html">
                                        <input
                                            type="number"
                                            name='qty'
                                            onChange={(e) => setQty(e.target.value)}
                                            value={qty}
                                            min={1}
                                        />
                                    </form>

                                    <div className="btn-group">
                                        <button className="btn text-light p-3 bg-danger" onClick={addToCart}>
                                            <i className="fas fa-shopping-cart"></i> Add to Cart
                                        </button>

                                        <button className="btn text-light p-3 bg-success" onClick={addToWishlist}>
                                            <i className="fas fa-heart"></i> Add to Wishlist
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* RELATED PRODUCTS (Swiper) */}
            {
                relatedProducts.length ?
                    <div className="more-products mb-3">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8 offset-lg-2 text-center">
                                    <div className="section-title mb-1">
                                        <h3><span className="orange-text">Related</span> Products</h3>
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <Swiper
                                    modules={[Navigation]}
                                    spaceBetween={10}
                                    slidesPerView={3}
                                    loop={true}
                                    navigation
                                >
                                    {
                                        relatedProducts.map((item, index) => (
                                            <SwiperSlide key={index}>
                                                <div className="text-center">
                                                    <div className="single-product-item">
                                                        <div className="product-image">
                                                            <Link to={"/single-product/" + item.id}>
                                                                <img src={`/assets/images/${item.pic1}`} height="200px" alt="" />
                                                            </Link>
                                                        </div>
                                                        <h3>{item.name}</h3>
                                                        <h3>
                                                            <del className='text-danger'>&#8377;{item.baseprice}</del>
                                                            {' '}&#8377;{item.finalprice}
                                                        </h3>
                                                        <h3 className="text-success">{item.discount}% Off</h3>
                                                        <Link to={"/single-product/" + item.id} className="cart-btn">
                                                            <i className="fas fa-shopping-cart"></i> Add to Cart
                                                        </Link>
                                                    </div>
                                                </div>
                                            </SwiperSlide>
                                        ))
                                    }
                                </Swiper>
                            </div>
                        </div>
                    </div>
                    : ""
            }
        </>
    )
}