import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="icon icon-tabler icon-tabler-arrow-right inline-block" width="14" height="14" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M5 12l14 0" />
    <path d="M13 18l6 -6" />
    <path d="M13 6l6 6" />
  </svg>
)

const heroSlides = [
  {
    bg: '/assets/images/slider/slide-1.jpg',
    badge: 'Opening Sale Discount 50%',
    title: 'SuperMarket For Fresh Grocery',
    text: 'Introduced a new model for online grocery shopping and convenient home delivery.',
  },
  {
    bg: '/assets/images/slider/slider-2.jpg',
    badge: 'Free Shipping - orders over $100',
    title: 'Free Shipping on orders over $100',
    text: 'Free Shipping to First-Time Customers Only, After promotions and discounts are applied.',
  },
]

const categories = [
  { name: 'Dairy, Bread & Eggs', img: '/assets/images/category/category-dairy-bread-eggs.jpg' },
  { name: 'Snack & Munchies', img: '/assets/images/category/category-snack-munchies.jpg' },
  { name: 'Bakery & Biscuits', img: '/assets/images/category/category-bakery-biscuits.jpg' },
  { name: 'Instant Food', img: '/assets/images/category/category-instant-food.jpg' },
  { name: 'Tea, Coffee & Drinks', img: '/assets/images/category/category-tea-coffee-drinks.jpg' },
  { name: 'Atta, Rice & Dal', img: '/assets/images/category/category-atta-rice-dal.jpg' },
]

const products = [
  { name: "Haldiram's Sev Bhujia", category: 'Snack & Munchies', price: 18, originalPrice: 24, badge: 'Sale', badgeColor: 'bg-red-600', img: '/assets/images/products/product-img-1.jpg' },
  { name: 'NutriChoice Digestive', category: 'Bakery & Biscuits', price: 20, originalPrice: 26, badge: '14%', badgeColor: 'bg-green-600', img: '/assets/images/products/product-img-2.jpg' },
  { name: 'Cadbury 5 Star Chocolate', category: 'Snack & Munchies', price: 15, originalPrice: 20, badge: null, img: '/assets/images/products/product-img-3.jpg' },
  { name: 'Onion Flavour Potato', category: 'Snack & Munchies', price: 15, originalPrice: 20, badge: null, img: '/assets/images/products/product-img-4.jpg' },
  { name: 'Salted Instant Popcorn', category: 'Snack & Munchies', price: 12, originalPrice: 18, badge: 'New', badgeColor: 'bg-green-600', img: '/assets/images/products/product-img-5.jpg' },
]

export default function Home() {
  return (
    <>
      {/* Hero Slider */}
      <section className="mt-8">
        <div className="container">
          <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{ delay: 3000 }}
          pagination={{ clickable: true, className: '!bottom-14' }}
          loop
          className="rounded-lg overflow-hidden"
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div
                className="lg:py-32 p-12 lg:pl-12 min-h-[300px] flex flex-col justify-center rounded-lg"
                style={{
                  background: `url(${slide.bg}) no-repeat`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                  <span className="inline-block p-2 text-sm align-baseline leading-none rounded-lg bg-yellow-500 text-gray-900 font-semibold w-fit">
                    {slide.badge}
                  </span>
                  <div className="my-7 flex flex-col gap-2">
                    <h1 className="text-gray-900 text-xl lg:text-5xl font-bold leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-md font-light text-gray-800">{slide.text}</p>
                  </div>
                  <a
                    href="#!"
                    className="btn inline-flex items-center gap-x-2 bg-gray-800 text-white border-gray-800 w-fit"
                  >
                    Shop Now <ArrowIcon />
                  </a>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mt-8">
        <div className="container">
          <h2 className="text-lg mb-4">Featured Categories</h2>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={2}
            breakpoints={{ 480: { slidesPerView: 2 }, 768: { slidesPerView: 3 }, 1024: { slidesPerView: 6 } }}
            navigation
            autoplay={{ delay: 3000 }}
            loop
            className="py-4"
          >
            {categories.map((cat, i) => (
              <SwiperSlide key={i}>
                <a href="#!">
                  <div className="relative rounded-lg break-words border bg-white border-gray-300 transition duration-75 hover:border-green-600 hover:shadow-md">
                    <div className="py-8 text-center">
                      <img src={cat.img} alt={cat.name} className="mb-3 m-auto h-16 w-16 object-cover rounded-full" />
                      <div className="text-base">{cat.name}</div>
                    </div>
                  </div>
                </a>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Banners */}
      <section className="mt-8">
        <div className="container">
          <div className="flex md:space-x-2 lg:space-x-6 flex-wrap md:flex-nowrap gap-4">
            <div className="w-full md:w-1/2">
              <div
                className="py-5 px-6 rounded-lg min-h-[140px] flex flex-col justify-center"
                style={{
                  background: 'url(/assets/images/banner/grocery-banner.png) no-repeat',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <div className="flex flex-col gap-2">
                  <div>
                    <h2 className="font-bold text-lg text-gray-900">Fruits & Vegetables</h2>
                    <p className="text-gray-800">Get Upto <span className="font-bold">30%</span> Off</p>
                  </div>
                  <a href="#!" className="btn bg-gray-800 text-white border-gray-800 w-fit">
                    Shop Now
                  </a>
                </div>
              </div>
            </div>
          <div className="w-full md:w-1/2">
            <div
              className="py-5 px-6 rounded-lg min-h-[140px] flex flex-col justify-center"
              style={{
                background: 'url(/assets/images/banner/grocery-banner-2.jpg) no-repeat',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="flex flex-col gap-2">
                <div>
                  <h2 className="font-bold text-lg text-gray-900">Freshly Baked Buns</h2>
                  <p className="text-gray-800">Get Upto <span className="font-bold">25%</span> Off</p>
                </div>
                <a href="#!" className="btn bg-gray-800 text-white border-gray-800 w-fit">
                  Shop Now
                </a>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="lg:my-14 my-8">
        <div className="container">
          <h2 className="text-lg mb-6">Popular Products</h2>
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:gap-4 xl:grid-cols-5">
            {products.map((product, i) => (
              <div key={i} className="relative rounded-lg break-words border bg-white border-gray-300 card-product group">
                <div className="flex-auto p-4">
                  <div className="text-center relative flex justify-center">
                    {product.badge && (
                      <div className="absolute top-0 left-0 z-10">
                        <span className={`inline-block p-1 text-center font-semibold text-sm align-baseline leading-none rounded text-white ${product.badgeColor}`}>
                          {product.badge}
                        </span>
                      </div>
                    )}
                    <a href="#!">
                      <img
                        src={product.img}
                        alt={product.name}
                        className="w-full h-48 object-cover rounded"
                        onError={(e) => { e.target.src = 'https://placehold.co/400x200?text=Product' }}
                      />
                    </a>
                  </div>
                  <div className="flex flex-col gap-3 mt-3">
                    <a href="#!" className="text-gray-500 no-underline"><small>{product.category}</small></a>
                    <h3 className="text-base truncate"><a href="#!" className="text-inherit no-underline">{product.name}</a></h3>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-gray-900 font-semibold">${product.price}</span>
                        {product.originalPrice && (
                          <span className="line-through text-gray-500 ml-1">${product.originalPrice}</span>
                        )}
                      </div>
                      <button type="button" className="btn bg-green-600 text-white border-green-600 btn-sm">
                        <span className="mr-1">+</span> Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
