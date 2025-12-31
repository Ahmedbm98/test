import { Bell, ChevronDown, Headset, Mail, Menu, Search } from "lucide-react";
import LanguageDropdown from "./LanguageDropdown";

const Header = () => {

   return (
      <header className="bg-white shadow-md py-4 px-6">
         <div className="container mx-auto">
            <div className="flex items-center justify-between mb-4">
               <div className="flex items-center space-x-4 space-x-reverse">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                     <Menu className="w-6 h-6 text-gray-700" />
                  </button>
                  <div className="flex items-center space-x-2 space-x-reverse">
                     <h1 className="text-2xl font-bold text-gray-800">Vendor</h1>
                  </div>
               </div>


               <div className="flex-1 max-w-md mx-8">
                  <form className="relative">
                     <input
                        type="text"
                        name="search"
                        id="search"
                        placeholder="ابحث هنا..."
                        className="w-full pr-12 pl-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 bg-gray-50"
                        dir="rtl"
                     />
                     <button
                        type="submit"
                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600"
                     >
                        <Search className="w-5 h-5" />
                     </button>
                  </form>
               </div>


               <div className="flex items-center space-x-4 space-x-reverse">
                  <LanguageDropdown />


                  <div className="flex items-center space-x-3 space-x-reverse border-r border-gray-200 pr-4">
                     <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors group">
                        <Headset className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
                        <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                     </button>

                     <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors group">
                        <Bell className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
                     </button>

                     <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors group">
                        <Mail className="w-6 h-6 text-gray-600 group-hover:text-blue-600" />
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 text-white text-xs rounded-full flex items-center justify-center">5</span>
                     </button>
                  </div>


                  <div className="flex items-center space-x-3 space-x-reverse">
                     <div className="relative">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-sm">
                           AA
                        </div>
                     </div>
                     <div className="hidden md:block">
                        <p className="text-sm font-semibold text-gray-800">أحمد</p>
                        <p className="text-xs text-gray-500">مدير النظام</p>
                     </div>
                     <button className="text-gray-500 hover:text-gray-700">
                        <ChevronDown className="w-5 h-5" />
                     </button>
                  </div>
               </div>
            </div>


         </div>
      </header>
   );
};

export default Header;