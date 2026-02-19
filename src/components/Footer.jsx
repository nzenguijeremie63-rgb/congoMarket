const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-brand-facebook" width="16" height="16" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M7 10v4h3v7h4v-7h3l1 -4h-4v-2a1 1 0 0 1 1 -1h3v-4h-3a5 5 0 0 0 -5 5v2h-3" />
  </svg>
)

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-brand-x" width="16" height="16" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
)

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-brand-instagram" width="16" height="16" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M4 4m0 4a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" />
    <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
    <path d="M16.5 7.5l0 .01" />
  </svg>
)

const categories1 = [
  "Vegetables & Fruits", "Breakfast & instant food", "Bakery & Biscuits", "Atta, rice & dal",
  "Sauces & spreads", "Organic & gourmet", "Baby care", "Cleaning essentials", "Personal care"
]
const categories2 = [
  "Dairy, bread & eggs", "Cold drinks & juices", "Tea, coffee & drinks", "Masala, oil & more",
  "Chicken, meat & fish", "Paan corner", "Pharma & wellness", "Home & office", "Pet care"
]

export default function Footer() {
  return (
    <footer className="bg-gray-200 py-8">
      <div className="container">
        <div className="flex flex-wrap md:gap-4 lg:gap-0 py-4 mb-6">
          <div className="w-full md:w-full lg:w-1/3 flex flex-col gap-4 mb-6">
            <h6>Categories</h6>
            <div className="flex flex-wrap">
              <div className="w-1/2">
                <ul className="flex flex-col gap-2 list-none p-0 m-0">
                  {categories1.map(item => (
                    <li key={item}><a href="#!" className="inline-block hover:text-green-600">{item}</a></li>
                  ))}
                </ul>
              </div>
              <div className="w-1/2">
                <ul className="flex flex-col gap-2 list-none p-0 m-0">
                  {categories2.map(item => (
                    <li key={item}><a href="#!" className="inline-block hover:text-green-600">{item}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="w-full md:w-full lg:w-2/3">
            <div className="flex flex-wrap">
              <div className="w-1/2 sm:w-1/2 md:w-1/4 flex flex-col gap-4 mb-6">
                <h6>Get to know us</h6>
                <ul className="flex flex-col gap-2 list-none p-0 m-0">
                  <li><a href="#!" className="inline-block hover:text-green-600">Company</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">About</a></li>
                  <li><a href="#!" className="inline-block">Blog</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">Help Center</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">Our Value</a></li>
                </ul>
              </div>
              <div className="w-1/2 sm:w-1/2 md:w-1/4 flex flex-col gap-4 mb-6">
                <h6>For Consumers</h6>
                <ul className="flex flex-col gap-2 list-none p-0 m-0">
                  <li><a href="#!" className="inline-block hover:text-green-600">Payments</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">Shipping</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">Product Returns</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">FAQ</a></li>
                  <li><a href="#!" className="inline-block">Shop Checkout</a></li>
                </ul>
              </div>
              <div className="w-1/2 sm:w-1/2 md:w-1/4 flex flex-col gap-4">
                <h6>Become a Shopper</h6>
                <ul className="flex flex-col gap-2 list-none p-0 m-0">
                  <li><a href="#!" className="inline-block hover:text-green-600">Shopper Opportunities</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">Become a Shopper</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">Earnings</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">Ideas & Guides</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">New Retailers</a></li>
                </ul>
              </div>
              <div className="w-1/2 sm:w-1/2 md:w-1/4 flex flex-col gap-4">
                <h6>Freshcart programs</h6>
                <ul className="flex flex-col gap-2 list-none p-0 m-0">
                  <li><a href="#!" className="inline-block hover:text-green-600">Freshcart programs</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">Gift Cards</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">Promos & Coupons</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">Freshcart Ads</a></li>
                  <li><a href="#!" className="inline-block hover:text-green-600">Careers</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t py-4 border-gray-300">
          <div className="gap-y-4 flex flex-wrap items-center justify-center lg:justify-start">
            <div className="lg:w-2/5 lg:text-left text-center">
              <div className="flex md:flex-row flex-col gap-3 md:gap-6 items-center">
                <div className="text-gray-900">Payment Partners</div>
                <ul className="flex items-center flex-row gap-4 list-none p-0 m-0">
                  <li><a href="#!"><img src="/assets/images/payment/amazonpay.svg" alt="amazon pay" /></a></li>
                  <li><a href="#!"><img src="/assets/images/payment/american-express.svg" alt="american express" /></a></li>
                  <li><a href="#!"><img src="/assets/images/payment/mastercard.svg" alt="mastercard" /></a></li>
                  <li><a href="#!"><img src="/assets/images/payment/paypal.svg" alt="paypal" /></a></li>
                  <li><a href="#!"><img src="/assets/images/payment/visa.svg" alt="visa" /></a></li>
                </ul>
              </div>
            </div>
            <div className="lg:w-3/5 flex justify-end">
              <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6">
                <div className="text-gray-900">Get deliveries with FreshCart</div>
                <ul className="flex flex-row gap-2 list-none p-0 m-0">
                  <li><a href="#!"><img src="/assets/images/appbutton/appstore-btn.svg" alt="" style={{ width: '140px' }} /></a></li>
                  <li><a href="#!"><img src="/assets/images/appbutton/googleplay-btn.svg" alt="" style={{ width: '140px' }} /></a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t py-4 border-gray-300">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="w-full">
              <span className="text-sm text-gray-500">
                © {new Date().getFullYear()} FreshCart React Ecommerce Template. Powered by
                <a href="https://codescandy.com/" target="_blank" rel="noreferrer" className="text-green-600"> Codescandy</a>
                <span className="whitespace-nowrap"> ~ Distributed by
                  <a href="https://ThemeWagon.com/" target="_blank" rel="noreferrer" className="text-green-600"> ThemeWagon</a>
                </span>
              </span>
            </div>
            <div className="md:w-1/2 flex md:justify-end items-center">
              <div className="flex flex-row gap-5 items-center">
                <div className="text-gray-500">Follow us on</div>
                <ul className="flex items-center justify-end text-sm gap-1 list-none p-0 m-0">
                  <li>
                    <a href="#!" className="inline-flex justify-center items-center align-middle text-center select-none border font-normal whitespace-nowrap rounded leading-normal no-underline h-8 w-8 border-gray-300 hover:border-green-600 hover:text-green-600 transition ease-in-out">
                      <FacebookIcon />
                    </a>
                  </li>
                  <li>
                    <a href="#!" className="inline-flex justify-center items-center align-middle text-center select-none border font-normal whitespace-nowrap rounded leading-normal no-underline h-8 w-8 border-gray-300 hover:border-green-600 hover:text-green-600 transition ease-in-out">
                      <TwitterIcon />
                    </a>
                  </li>
                  <li>
                    <a href="#!" className="inline-flex justify-center items-center align-middle text-center select-none border font-normal whitespace-nowrap rounded leading-normal no-underline h-8 w-8 border-gray-300 hover:border-green-600 hover:text-green-600 transition ease-in-out">
                      <InstagramIcon />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
