import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import { getBrand } from "../Store/ActionCreators/BrandActionCreators"
export default function BrandLogo() {
  let [brands, setBrands] = useState([])
  let dispatch = useDispatch()
  let allBrandStateData = useSelector(state => state.BrandStateData)
  function getAPIData() {
    dispatch(getBrand())
    if (allBrandStateData.length) {
      setBrands(allBrandStateData.slice(1).reverse())
    }
  }
  useEffect(() => {
    getAPIData()
  }, [allBrandStateData.length])
  return (
    <>
      <div className="logo-carousel-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div style={{ overflow: 'hidden', width: '100%' }}>
                <div style={{ display: 'flex', animation: 'marquee 10s linear infinite', width: 'fit-content' }}>
                  {[...brands, ...brands].map((item, index) => (
                    <div key={index} className="single-logo-item" style={{ flex: '0 0 130px', marginRight: 30 }}>
                      <Link to={`/shop/All/All/${item.name}`} style={{ textDecoration: "none", color: "black", fontSize: "40px", fontFamily: "Algerian" }}>
                        <img src={`/assets/brands/${item.pic}`} height="100px" width="100px" alt="" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
              <style>{`
                @keyframes marquee {
                  0% { transform: translateX(0); }
                  100% { transform: translateX(-50%); }
                }
              `}</style>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
