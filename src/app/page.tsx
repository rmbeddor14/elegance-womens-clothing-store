"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 bg-white z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold tracking-tight">ELEGANCE</h1>
            </div>

            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-900 hover:text-gray-600 transition-colors">Home</a>
              <a href="#products" className="text-gray-900 hover:text-gray-600 transition-colors">Collection</a>
              <a href="#about" className="text-gray-900 hover:text-gray-600 transition-colors">About</a>
              <a href="#contact" className="text-gray-900 hover:text-gray-600 transition-colors">Contact</a>
            </nav>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">Login</Button>
              <Button size="sm">Shop Now</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen">
        <div className="absolute inset-0">
          <img
            src="https://burst.shopifycdn.com/photos/model-with-leather-jacket-over-shoulders.jpg?width=1000&format=pjpg&exif=0&iptc=0"
            alt="Fashion Model"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-light text-white mb-6 leading-tight">
              Redefine Your
              <span className="block font-semibold">Style</span>
            </h2>
            <p className="text-xl text-white mb-8 leading-relaxed">
              Discover our curated collection of sophisticated women's fashion designed
              for the modern woman who values elegance and comfort.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Explore Collection
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black">
                Watch Lookbook
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-light text-gray-900 mb-4">Featured Collection</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Handpicked pieces that embody sophistication and modern femininity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product 1 */}
            <Card className="group cursor-pointer">
              <div className="relative overflow-hidden">
                <img
                  src="https://cdn.pixabay.com/photo/2018/06/25/17/02/fashion-3497410_1280.jpg"
                  alt="Elegant Outfit"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-black text-white">New</Badge>
              </div>
              <CardContent className="p-6">
                <CardTitle className="text-lg mb-2">Burgundy Elegance Set</CardTitle>
                <CardDescription className="mb-4">
                  Sophisticated two-piece ensemble perfect for professional and evening wear
                </CardDescription>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-semibold">$299</span>
                  <Button size="sm" variant="outline">Add to Cart</Button>
                </div>
              </CardContent>
            </Card>

            {/* Product 2 */}
            <Card className="group cursor-pointer">
              <div className="relative overflow-hidden">
                <img
                  src="https://www.shutterstock.com/image-photo/fashion-model-black-evening-dress-600nw-2290061177.jpg"
                  alt="Black Evening Dress"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-red-500 text-white">Sale</Badge>
              </div>
              <CardContent className="p-6">
                <CardTitle className="text-lg mb-2">Midnight Glamour Dress</CardTitle>
                <CardDescription className="mb-4">
                  Stunning black evening dress with elegant silhouette and premium fabric
                </CardDescription>
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-semibold">$199</span>
                    <span className="text-lg text-gray-500 line-through">$299</span>
                  </div>
                  <Button size="sm" variant="outline">Add to Cart</Button>
                </div>
              </CardContent>
            </Card>

            {/* Product 3 */}
            <Card className="group cursor-pointer">
              <div className="relative overflow-hidden">
                <img
                  src="https://www.darveys.com/blog/wp-content/uploads/2024/06/Cover-page.jpg"
                  alt="Casual Elegant Collection"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Badge className="absolute top-4 left-4 bg-green-600 text-white">Trending</Badge>
              </div>
              <CardContent className="p-6">
                <CardTitle className="text-lg mb-2">Effortless Chic Collection</CardTitle>
                <CardDescription className="mb-4">
                  Versatile pieces that transition seamlessly from day to night
                </CardDescription>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-semibold">$149</span>
                  <Button size="sm" variant="outline">Add to Cart</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg">View All Products</Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-light text-gray-900 mb-6">Our Story</h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 2018, Elegance was born from a vision to create timeless pieces
                that celebrate the modern woman's strength, grace, and individuality. We believe
                that great fashion should be accessible, sustainable, and empowering.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Each piece in our collection is carefully crafted with attention to detail,
                using only the finest materials and ethical production practices. We're committed
                to creating fashion that not only looks beautiful but feels beautiful too.
              </p>
              <div className="grid grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-gray-900">10K+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Unique Designs</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">5</div>
                  <div className="text-sm text-gray-600">Years of Excellence</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://media.istockphoto.com/id/1387359785/photo/shot-of-two-women-dressed-in-stylish-yellow-clothes-against-a-yellow-background.jpg?s=612x612&w=0&k=20&c=PnGys3vvBk6GhWyU2qC06JpMGYeui7khi8Sq0OUcvOk="
                alt="Fashion Models"
                className="w-full h-96 object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-light text-white mb-4">Stay In Style</h3>
          <p className="text-lg text-gray-300 mb-8">
            Subscribe to our newsletter for exclusive offers, style tips, and early access to new collections
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-none border border-gray-600 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:border-white"
            />
            <Button className="bg-white text-black hover:bg-gray-100">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xl font-bold mb-4">ELEGANCE</h4>
              <p className="text-gray-600 mb-4">
                Redefining women's fashion with timeless elegance and modern sophistication.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-gray-600">Instagram</a>
                <a href="#" className="text-gray-400 hover:text-gray-600">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-gray-600">Twitter</a>
              </div>
            </div>

            <div>
              <h5 className="font-semibold mb-4">Shop</h5>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 hover:text-gray-900">New Arrivals</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900">Dresses</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900">Tops</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900">Accessories</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold mb-4">Support</h5>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-600 hover:text-gray-900">Size Guide</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900">Returns</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900">Shipping</a></li>
                <li><a href="#" className="text-gray-600 hover:text-gray-900">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold mb-4">Contact</h5>
              <div className="space-y-2 text-gray-600">
                <p>hello@elegance.com</p>
                <p>+1 (555) 123-4567</p>
                <p>123 Fashion Ave<br />New York, NY 10001</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 mt-8 pt-8 text-center">
            <p className="text-gray-600">© 2024 Elegance. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
