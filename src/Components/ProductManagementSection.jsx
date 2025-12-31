import { ChevronDown, FilePlus, Grid, Layers, Package, Plus, Upload } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const ProductManagementSection = () => {
   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
   const dropdownRef = useRef(null);


   useEffect(() => {
      const handleClickOutside = (event) => {
         if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsDropdownOpen(false);
         }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => {
         document.removeEventListener('mousedown', handleClickOutside);
      };
   }, []);


   const productOptions = [
      {
         id: 1,
         title: "إنشاء منتج واحد",
         description: "إضافة منتج جديد بمعلومات مفصلة",
         icon: <Package className="w-5 h-5 text-blue-600" />,
         color: "blue",
         onClick: () => {
            console.log("فتح نموذج منتج واحد");
            setIsDropdownOpen(false);

         }
      },
      {
         id: 2,
         title: "إنشاء عدة منتجات",
         description: "رفع ملف Excel يحتوي على عدة منتجات",
         icon: <Layers className="w-5 h-5 text-green-600" />,
         color: "green",
         onClick: () => {
            console.log("فتح رفع ملف Excel");
            setIsDropdownOpen(false);
         }
      },
      {
         id: 3,
         title: "نسخ منتجات",
         description: "نسخ منتجات من قسم آخر",
         icon: <FilePlus className="w-5 h-5 text-purple-600" />,
         color: "purple",
         onClick: () => {
            console.log("فتح نافذة نسخ المنتجات");
            setIsDropdownOpen(false);
         }
      }
   ];

   return (
      <section className="py-8 bg-gradient-to-b from-blue-300 to-blue-100">
         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* العنوان والأزرار */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
               <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
                     <div className="p-2 bg-blue-100 rounded-lg">
                        <Package className="w-6 h-6 text-blue-600" />
                     </div>
                     إدارة المنتجات
                  </h2>
                  <p className="text-gray-600 mt-2 text-sm sm:text-base">
                     قم بإدارة منتجاتك، إضافتها، تعديلها أو حذفها بسهولة
                  </p>
               </div>

               {/* زر إضافة منتج جديد مع Dropdown */}
               <div className="relative" ref={dropdownRef}>
                  <button
                     onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                     className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 font-semibold"
                  >
                     <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                     إضافة منتج جديد
                     <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                     <div className="absolute top-full mt-3 left-0 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 overflow-hidden animate-fadeIn">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-50 to-gray-50 px-6 py-4 border-b border-gray-100">
                           <h3 className="font-bold text-gray-800 text-lg">اختر طريقة الإضافة</h3>
                           <p className="text-sm text-gray-600 mt-1">اختر الطريقة المناسبة لإضافة منتجاتك</p>
                        </div>

                        {/* Options */}
                        <div className="p-2">
                           {productOptions.map((option) => (
                              <button
                                 key={option.id}
                                 onClick={option.onClick}
                                 className="w-full flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors duration-200 group/option"
                              >
                                 <div className={`p-3 rounded-lg bg-${option.color}-50 group-hover/option:bg-${option.color}-100 transition-colors`}>
                                    {option.icon}
                                 </div>
                                 <div className="flex-1 text-right">
                                    <h4 className="font-semibold text-gray-800 group-hover/option:text-gray-900">
                                       {option.title}
                                    </h4>
                                    <p className="text-sm text-gray-500 mt-1">
                                       {option.description}
                                    </p>
                                 </div>
                                 <div className="flex items-center">
                                    <ChevronDown className="w-4 h-4 text-gray-400 rotate-270 group-hover/option:text-blue-600" />
                                 </div>
                              </button>
                           ))}
                        </div>

                        {/* Footer */}
                        <div className="border-t border-gray-100 p-4 bg-gray-50">
                           <button className="w-full flex items-center justify-center gap-2 text-gray-700 hover:text-blue-600 text-sm font-medium py-2 rounded-lg hover:bg-white transition-colors">
                              <Upload className="w-4 h-4" />
                              دليل إضافة المنتجات
                           </button>
                        </div>
                     </div>
                  )}
               </div>
            </div>

            {/* إحصائيات سريعة */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
               <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between">
                     <div>
                        <p className="text-sm text-gray-600">إجمالي المنتجات</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">1,248</h3>
                     </div>
                     <div className="p-3 bg-blue-50 rounded-lg">
                        <Package className="w-6 h-6 text-blue-600" />
                     </div>
                  </div>
                  <div className="mt-3">
                     <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        ↗ 12% زيادة
                     </span>
                  </div>
               </div>

               <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between">
                     <div>
                        <p className="text-sm text-gray-600">منتجات مفعلة</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">1,120</h3>
                     </div>
                     <div className="p-3 bg-green-50 rounded-lg">
                        <Grid className="w-6 h-6 text-green-600" />
                     </div>
                  </div>
                  <div className="mt-3">
                     <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        90% نشطة
                     </span>
                  </div>
               </div>

               <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between">
                     <div>
                        <p className="text-sm text-gray-600">منتجات غير مفعلة</p>
                        <h3 className="text-2xl font-bold text-gray-900 mt-1">128</h3>
                     </div>
                     <div className="p-3 bg-yellow-50 rounded-lg">
                        <Package className="w-6 h-6 text-yellow-600" />
                     </div>
                  </div>
                  <div className="mt-3">
                     <span className="text-sm text-yellow-600 bg-yellow-50 px-2 py-1 rounded-full">
                        10% غير نشطة
                     </span>
                  </div>
               </div>

               <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between">
                     <div>
                        <p className="text-sm text-gray-600">آخر إضافة</p>
                        <h3 className="text-xl font-bold text-gray-900 mt-1">منذ ساعتين</h3>
                     </div>
                     <div className="p-3 bg-purple-50 rounded-lg">
                        <Plus className="w-6 h-6 text-purple-600" />
                     </div>
                  </div>
                  <div className="mt-3">
                     <span className="text-sm text-gray-600">منتج جديد</span>
                  </div>
               </div>
            </div>

            {/* زر بديل للهواتف */}
            <div className="lg:hidden fixed bottom-6 left-6 right-6 z-40">
               <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 font-semibold"
               >
                  <Plus className="w-6 h-6" />
                  إضافة منتج جديد
               </button>
            </div>
         </div>

      </section>
   );
};

export default ProductManagementSection;