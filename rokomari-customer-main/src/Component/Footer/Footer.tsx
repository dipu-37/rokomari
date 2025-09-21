import { Facebook, Twitter, MessageCircle, Phone, Linkedin, Instagram, Youtube } from "lucide-react"
import Image from "next/image"

export default function BengaliFooter() {
    return (
        <footer className="bg-gray-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-6xl mx-auto px-2 sm:px-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-8">
                    {/* Company Info */}
                    <div className="sm:col-span-2 lg:col-span-2">
                        <div className="mb-4 sm:mb-6">
                            <h2 className="text-xl sm:text-2xl font-bold text-green-600 mb-2">BDM Bazar</h2>
                            <p className="text-xs sm:text-sm text-gray-600">Best Online Shop</p>
                        </div>

                        <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-700">
                            <div>
                                <p className="font-semibold mb-1 sm:mb-2">Customer Care</p>
                                <p className="mb-1">
                                    Contact us at <span className="text-blue-600">Live Chat</span>
                                </p>
                                <p>
                                    Send us an email: <span className="text-blue-600 break-all">care@bdmbazar.com</span>
                                </p>
                            </div>

                            <div className="flex items-start gap-2">
                                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-xs">📧</span>
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p>
                                        To be a seller Email Us <span className="text-blue-600 break-all">seller@bdmbazar.com</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2">
                                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="mb-1">
                                        Corporate Sales: <span className="font-semibold">+880 1730-718897</span> (Whatsapp Message)
                                    </p>
                                    <p className="text-blue-600 break-all mb-1">sales@bdmbazar.com</p>
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        (e.g. Pharmaceuticals, Banks, Insurance & other Corporate Houses)
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2">
                                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-xs">🏪</span>
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="mb-1">
                                        Retailer Only: <span className="font-semibold">01708146185</span> (Whatsapp Message)
                                    </p>
                                    <p className="text-blue-600 break-all">wholesale@bdmbazar.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2">
                                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-xs">📍</span>
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p>
                                        Address: <span className="font-semibold"> Demra, Jatrabari, Dhaka, Bangladesh</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-2">
                                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <span className="text-xs">✉️</span>
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="mb-1">Email Us</p>
                                    <p className="text-blue-600 break-all">admin@bdmbazar.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Home Column */}
                    <div className="col-span-1">
                        <h3 className="font-semibold text-gray-800 mb-3 sm:mb-4 text-sm sm:text-base">হোম</h3>
                        <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-600">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">বই</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">ইলেকট্রনিক্স</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">ইন্সট্রুমেন্টস</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">গিফট কার্ড</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">স্টেশনারি</a></li>
                        </ul>

                        <h3 className="font-semibold text-gray-800 mb-3 sm:mb-4 mt-6 sm:mt-8 text-sm sm:text-base">শপ করি</h3>
                        <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-600">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">বই ক্যাটাগরি</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">ইন্সট্রুমেন্টস ক্যাটাগরি</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">বই মেলা ২০২৫</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">সাহিত্য বই</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">ইসলামিক বই</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">নাটক</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">বিজ্ঞান বই</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">উপন্যাস</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">স্টেশনারি</a></li>
                        </ul>
                    </div>

                    {/* Products Column */}
                    <div className="col-span-1">
                        <h3 className="font-semibold text-gray-800 mb-3 sm:mb-4 text-sm sm:text-base">পণ্যসমূহ</h3>
                        <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-600">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">বেস্টসেলস</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">প্রি-অর্ডার</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">অফার</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">ভিডিও</a></li>
                        </ul>

                        <h3 className="font-semibold text-gray-800 mb-3 sm:mb-4 mt-6 sm:mt-8 text-sm sm:text-base">সাপোর্ট</h3>
                        <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-600">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">অর্ডার ট্র্যাক করুন</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">মোবাইল এপ</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">প্রশ্ন উত্তর</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">সাপোর্ট টিকেট</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">মেইল করুন</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">গোপনীয়তার নীতিমালা</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">রিটার্ন নীতিমালা</a></li>
                        </ul>
                    </div>

                    {/* About Column */}
                    <div className="col-span-1">
                        <h3 className="font-semibold text-gray-800 mb-3 sm:mb-4 text-sm sm:text-base">আমাদের সম্পর্কে জানুন</h3>
                        <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-600">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">আমাদের সম্পর্কে</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">সাইট ম্যাপ</a></li>
                        </ul>
                        
                        <h3 className="font-semibold text-gray-800 mt-6 sm:mt-12 mb-3 sm:mb-4 text-sm sm:text-base">পলিসি</h3>
                        <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-600">
                            <li><a href="#" className="hover:text-blue-600 transition-colors">শর্তাবলী</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">গোপনীয়তা পলিসি</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">রিটার্ন পলিসি</a></li>
                            <li><a href="#" className="hover:text-blue-600 transition-colors">বিনিময় পলিসি</a></li>
                        </ul>
                    </div>

                    {/* Social & App Column */}
                    <div className="col-span-1 sm:col-span-2 lg:col-span-1">
                        <h3 className="font-semibold text-gray-800 mb-3 sm:mb-4 text-sm sm:text-base">Stay Connected</h3>

                        {/* Social Icons */}
                        <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                            <a href="#" className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-600 text-white rounded flex items-center justify-center hover:bg-blue-700 transition-colors">
                                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
                            </a>
                            <a href="#" className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-400 text-white rounded flex items-center justify-center hover:bg-blue-500 transition-colors">
                                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
                            </a>
                            <a href="#" className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-500 text-white rounded flex items-center justify-center hover:bg-blue-600 transition-colors">
                                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                            </a>
                            <a href="#" className="w-8 h-8 sm:w-9 sm:h-9 bg-green-500 text-white rounded flex items-center justify-center hover:bg-green-600 transition-colors">
                                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                            </a>
                            <a href="#" className="w-8 h-8 sm:w-9 sm:h-9 bg-blue-700 text-white rounded flex items-center justify-center hover:bg-blue-800 transition-colors">
                                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                            </a>
                            <a href="#" className="w-8 h-8 sm:w-9 sm:h-9 bg-pink-500 text-white rounded flex items-center justify-center hover:bg-pink-600 transition-colors">
                                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
                            </a>
                            <a href="#" className="w-8 h-8 sm:w-9 sm:h-9 bg-red-600 text-white rounded flex items-center justify-center hover:bg-red-700 transition-colors">
                                <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
                            </a>
                        </div>

                        {/* Download App */}
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2 sm:mb-3 flex items-center gap-2 text-sm sm:text-base">
                                <span className="text-orange-500">📱</span>
                                Download App
                            </h4>
                            <div className="flex flex-col xs:flex-row gap-2 sm:gap-3">
                                <a href="#" className="block flex-1">
                                    <Image
                                        src="/google-play-download-button.png"
                                        alt="Get it on Google Play"
                                        width={100}
                                        height={30}
                                        className="w-full max-w-[120px] h-auto rounded-lg"
                                    />
                                </a>
                                <a href="#" className="block flex-1">
                                    <Image
                                        src="/google-play-download-button.png"
                                        alt="Get it on App Store"
                                        width={100}
                                        height={30}
                                        className="w-full max-w-[120px] h-auto rounded-lg"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-200 mt-8 sm:mt-12 pt-4 sm:pt-6">
                    <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-2">
                        <p className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">© 2012-2025 Rokomari.com</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}