import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Modal, Offcanvas, Dropdown } from 'react-bootstrap'

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-search" width="16" height="16" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
    <path d="M21 21l-6 -6" />
  </svg>
)

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-map-pin" width="16" height="16" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
    <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
  </svg>
)

const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-heart" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />
  </svg>
)

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-user" width="22" height="22" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
    <path d="M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
  </svg>
)

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-shopping-bag" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M6.331 8h11.339a2 2 0 0 1 1.977 2.304l-1.255 8.152a3 3 0 0 1 -2.966 2.544h-6.852a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304z" />
    <path d="M9 11v-5a3 3 0 0 1 6 0v5" />
  </svg>
)

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-menu-2 text-gray-800" width="24" height="24" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M4 6l16 0" />
    <path d="M4 12l16 0" />
    <path d="M4 18l16 0" />
  </svg>
)

const GridIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-layout-grid" width="16" height="16" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M4 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
    <path d="M14 4m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
    <path d="M4 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
    <path d="M14 14m0 1a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z" />
  </svg>
)

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-x text-gray-700" width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M18 6l-12 12" />
    <path d="M6 6l12 12" />
  </svg>
)

const cartItems = [
  { name: "Haldiram's Sev Bhujia", price: 5, unit: ".98 / lb", img: "/assets/images/products/product-img-1.jpg" },
  { name: "NutriChoice Digestive", price: 20, originalPrice: 26, unit: "250g", img: "/assets/images/products/product-img-2.jpg" },
  { name: "Cadbury 5 Star Chocolate", price: 15, originalPrice: 20, unit: "1 kg", img: "/assets/images/products/product-img-3.jpg" },
]

const departments = [
  "Dairy, Bread & Eggs", "Snacks & Munchies", "Fruits & Vegetables",
  "Cold Drinks & Juices", "Breakfast & Instant Food", "Bakery & Biscuits", "Chicken, Meat & Fish"
]

export default function Navbar() {
  const [showUserModal, setShowUserModal] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [showLocation, setShowLocation] = useState(false)
  const [showMobileNav, setShowMobileNav] = useState(false)
  const [language, setLanguage] = useState('English')

  return (
    <header>
      <div className="border-b">
        <div className="bg-gray-100 py-1">
          <div className="container">
            <div className="flex flex-wrap">
              <div className="md:w-1/2 w-full text-center md:text-left">
                <span>Super Value Deals - Save more with coupons</span>
              </div>
              <div className="w-1/2 text-right hidden lg:block">
                <Dropdown>
                  <Dropdown.Toggle variant="link" className="text-inherit flex items-center border-0 p-0 no-underline">
                    <span className="mr-2">🌐</span>
                    <span>{language}</span>
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item onClick={() => setLanguage('English')}>English</Dropdown.Item>
                    <Dropdown.Item onClick={() => setLanguage('Deutsch')}>Deutsch</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-5">
          <div className="container">
            <div className="flex flex-wrap w-full items-center justify-between">
              <div className="lg:w-1/6 md:w-1/2 w-2/5">
                <Link className="navbar-brand" to="/">
                  <img src="/assets/images/logo/freshcart-logo.svg" alt="Freshcart" />
                </Link>
              </div>
              <div className="lg:w-2/5 hidden lg:block">
                <form>
                  <div className="relative">
                    <input
                      className="border border-gray-300 text-gray-900 rounded-lg focus:shadow-[0_0_0_.25rem_rgba(10,173,10,.25)] focus:ring-green-600 focus:ring-0 focus:border-green-600 block p-2 px-3 w-full text-base"
                      type="search"
                      placeholder="Search for products"
                    />
                    <button className="absolute right-0 top-0 p-3" type="button">
                      <SearchIcon />
                    </button>
                  </div>
                </form>
              </div>
              <div className="lg:w-1/5 hidden lg:block">
                <button
                  type="button"
                  className="btn inline-flex items-center gap-x-2 bg-transparent text-gray-600 border-gray-300"
                  onClick={() => setShowLocation(true)}
                >
                  <MapPinIcon />
                  <span>Location</span>
                </button>
              </div>
              <div className="lg:w-1/5 text-end md:w-1/2 w-3/5">
                <div className="flex gap-7 items-center justify-end">
                  <Link to="#!" className="relative">
                    <HeartIcon />
                    <span className="absolute top-0 -mt-1 left-full rounded-full h-5 w-5 -ml-2 bg-green-600 text-white text-center font-semibold text-sm">5</span>
                  </Link>
                  <button className="text-gray-600 bg-transparent border-0" onClick={() => setShowUserModal(true)}>
                    <UserIcon />
                  </button>
                  <button className="text-gray-600 relative bg-transparent border-0" onClick={() => setShowCart(true)}>
                    <CartIcon />
                    <span className="absolute top-0 -mt-1 left-full rounded-full h-5 w-5 -ml-3 bg-green-600 text-white text-center font-semibold text-sm">{cartItems.length}</span>
                  </button>
                  <div className="lg:hidden leading-none">
                    <button className="bg-transparent border-0" onClick={() => setShowMobileNav(true)}>
                      <MenuIcon />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <nav className="navbar relative navbar-expand-lg">
          <div className="container max-w-7xl mx-auto w-full xl:px-4 lg:px-0">
            <div className="hidden lg:flex items-center gap-3">
              <Dropdown>
                <Dropdown.Toggle className="btn inline-flex items-center gap-x-2 bg-green-600 text-white border-green-600">
                  <GridIcon />
                  All Departments
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  {departments.map(d => (
                    <Dropdown.Item key={d} href="#!">{d}</Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
              <Link to="/" className="nav-link">Home</Link>
              <Dropdown>
                <Dropdown.Toggle className="nav-link dropdown-toggle">Dropdown Menu</Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item href="#!">Dropdown Link</Dropdown.Item>
                  <Dropdown.Item href="#!">Dropdown Link</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
              <Link to="#!" className="nav-link">Mega menu</Link>
              <Link to="#!" className="nav-link">Dashboard</Link>
            </div>
          </div>
        </nav>
      </div>

      {/* User Sign Up Modal */}
      <Modal show={showUserModal} onHide={() => setShowUserModal(false)} centered>
        <Modal.Body className="p-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800">Sign Up</h3>
            <button type="button" className="btn-close" onClick={() => setShowUserModal(false)} aria-label="Close" />
          </div>
          <form>
            <div className="mb-3">
              <label htmlFor="fullName" className="mb-2 block text-gray-800">Name</label>
              <input type="text" className="form-control border border-gray-300 rounded-lg p-2 px-3 w-full" id="fullName" placeholder="Enter Your Name" />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="mb-2 block text-gray-800">Email address</label>
              <input type="email" className="form-control border border-gray-300 rounded-lg p-2 px-3 w-full" id="email" placeholder="Enter Email address" />
            </div>
            <div className="mb-5">
              <label htmlFor="password" className="mb-2 block text-gray-800">Password</label>
              <input type="password" className="form-control border border-gray-300 rounded-lg p-2 px-3 w-full" id="password" placeholder="Enter Password" />
              <span className="block mt-1 text-sm text-gray-500">
                By Signup, you agree to our <a href="#!" className="text-green-600">Terms of Service</a> & <a href="#!" className="text-green-600">Privacy Policy</a>
              </span>
            </div>
            <button type="submit" className="btn bg-green-600 text-white border-green-600">Sign Up</button>
          </form>
          <div className="flex border-0 justify-center mt-3">
            Already have an account? <a href="#" className="text-green-600 ml-1">Sign in</a>
          </div>
        </Modal.Body>
      </Modal>

      {/* Cart Offcanvas */}
      <Offcanvas show={showCart} onHide={() => setShowCart(false)} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Shop Cart</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div className="bg-red-500 bg-opacity-25 text-red-800 mb-3 rounded-lg p-4">
            You've got FREE delivery. Start <a href="#!" className="alert-link">checkout now!</a>
          </div>
          <ul className="list-none p-0">
            {cartItems.map((item, i) => (
              <li key={i} className="py-3 border-t flex items-center gap-4">
                <img src={item.img} alt={item.name} className="w-16 h-16 object-cover rounded" onError={(e) => e.target.src = 'https://placehold.co/64x64?text=Product'} />
                <div className="flex-1">
                  <h6 className="mb-0">{item.name}</h6>
                  <small className="text-gray-500">{item.unit}</small>
                </div>
                <span className="font-bold text-gray-800">${item.price}.00</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between mt-4 gap-2">
            <Link to="#!" className="btn bg-green-600 text-white border-green-600">Continue Shopping</Link>
            <Link to="#!" className="btn bg-gray-800 text-white border-gray-800">Update Cart</Link>
          </div>
        </Offcanvas.Body>
      </Offcanvas>

      {/* Location Modal */}
      <Modal show={showLocation} onHide={() => setShowLocation(false)} centered>
        <Modal.Body className="p-6">
          <div className="flex justify-between items-start mb-5">
            <div>
              <h5 className="mb-1">Choose your Delivery Location</h5>
              <p className="text-sm">Enter your address and we will specify the offer you area.</p>
            </div>
            <button type="button" className="btn-close" onClick={() => setShowLocation(false)} aria-label="Close" />
          </div>
          <input type="search" className="border border-gray-300 rounded-lg p-2 px-3 w-full mb-4" placeholder="Search for products" />
          <h6>Select Location</h6>
          <div className="mt-2 max-h-[300px] overflow-y-auto">
            {['Alabama', 'Alaska', 'Arizona', 'California', 'Colorado', 'Florida'].map(loc => (
              <a key={loc} href="#" className="border-b hover:bg-gray-100 flex justify-between items-center px-2 py-3 block">
                <span>{loc}</span>
                <span>Min:$20</span>
              </a>
            ))}
          </div>
        </Modal.Body>
      </Modal>

      {/* Mobile Nav Offcanvas */}
      <Offcanvas show={showMobileNav} onHide={() => setShowMobileNav(false)} placement="start">
        <Offcanvas.Header closeButton>
          <Link to="/" onClick={() => setShowMobileNav(false)}>
            <img src="/assets/images/logo/freshcart-logo.svg" alt="Freshcart" />
          </Link>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <form className="mb-4">
            <input type="search" className="border border-gray-300 rounded-lg p-2 px-3 w-full" placeholder="Search for products" />
          </form>
          <Dropdown className="mb-4">
            <Dropdown.Toggle className="btn w-100 bg-green-600 text-white border-green-600">
              <GridIcon /> All Departments
            </Dropdown.Toggle>
            <Dropdown.Menu className="w-100">
              {departments.map(d => (
                <Dropdown.Item key={d} href="#!">{d}</Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>
          <Link to="/" className="d-block py-2" onClick={() => setShowMobileNav(false)}>Home</Link>
          <Link to="#!" className="d-block py-2">Dashboard</Link>
        </Offcanvas.Body>
      </Offcanvas>
    </header>
  )
}
