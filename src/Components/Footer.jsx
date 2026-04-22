import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <>
    
	{/* <!-- footer --> */}
	<div className="footer-area">
		<div className="container">
			<div className="row">
				<div className="col-lg-2 col-md-6">
					<div className="footer-box about-widget">
						<h2 className="widget-title">About us</h2>
						<p>Ut enim ad minim veniam perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae.</p>
					</div>
				</div>
				<div className="col-lg-3 col-md-6">
					<div className="footer-box get-in-touch">
						<h2 className="widget-title">Get in Touch</h2>
						<ul>
							<li>6f/99 Meerut, UP, India</li>
							<li><a href="mailto:vinaythakur0912@gmail.com">vinaythakur0912@gmail.com</a></li>
							<li><a href="tel:+9193931525">+91 9193931525</a></li>
						</ul>
					</div>
				</div>
				<div className="col-lg-2 col-md-6">
					<div className="footer-box pages">
						<h2 className="widget-title">Menu</h2>
						<ul>
							<li><Link to="/">Home</Link></li>
							<li><Link to="/about">About</Link></li>
							<li><Link to="/shop">Shop</Link></li>
							<li><Link to="/cart">Cart</Link></li>
							<li><Link to="/contact">Contact</Link></li>
						</ul>
					</div>
				</div>
				<div className="col-lg-3 col-md-6">
					<div className="footer-box subscribe">
						<h2 className="widget-title">Subscribe</h2>
						<p>Subscribe to our mailing list to get the latest updates.</p>
						<form action="index.html">
							<input type="email" placeholder="Email"/>
							<button type="submit"><i className="fas fa-paper-plane"></i></button>
						</form>
					</div>
				</div>
			</div>
		</div>
	</div>
	{/* <!-- end footer --> */}
	
	
    </>
  )
}
