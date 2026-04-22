import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

export default function Testimonials() {
  return (
    <>
      <div className="row my-5">
        <div className="col-lg-10 offset-lg-1 text-center">

          <Swiper loop={true} slidesPerView={1}>

            <SwiperSlide>
              <div className="single-testimonial-slider">
                <div className="client-avater">
                  <img src="/assets/img/avaters/avatar1.png" alt="" />
                </div>
                <div className="client-meta">
                  <h3>Saira Hakim <span>Local shop owner</span></h3>
                  <p className="testimonial-body">" Sed ut perspiciatis unde omnis iste..."</p>
                  <div className="last-icon">
                    <i className="fas fa-quote-right"></i>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="single-testimonial-slider">
                <div className="client-avater">
                  <img src="/assets/img/avaters/avatar2.png" alt="" />
                </div>
                <div className="client-meta">
                  <h3>David Niph <span>Local shop owner</span></h3>
                  <p className="testimonial-body">" Sed ut perspiciatis unde omnis iste..."</p>
                  <div className="last-icon">
                    <i className="fas fa-quote-right"></i>
                  </div>
                </div>
              </div>
            </SwiperSlide>

            <SwiperSlide>
              <div className="single-testimonial-slider">
                <div className="client-avater">
                  <img src="/assets/img/avaters/avatar3.png" alt="" />
                </div>
                <div className="client-meta">
                  <h3>Jacob Sikim <span>Local shop owner</span></h3>
                  <p className="testimonial-body">" Sed ut perspiciatis unde omnis iste..."</p>
                  <div className="last-icon">
                    <i className="fas fa-quote-right"></i>
                  </div>
                </div>
              </div>
            </SwiperSlide>

          </Swiper>

        </div>
      </div>
    </>
  )
}