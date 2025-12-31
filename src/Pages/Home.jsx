import { AlertCircle, BarChart3, CheckCircle, ChevronDown, DollarSign, Eye, EyeOff, Filter, MoreVertical, Package, Percent, Search, TrendingDown, TrendingUp, XCircle } from 'lucide-react';
import { useState } from "react";
import Header from "../Components/Header";
import ProductManagementSection from "../Components/ProductManagementSection";
function Home() {

   const [activeFilter, setActiveFilter] = useState(null);
   const [activeFilterTwo, setActiveFilterTwo] = useState(null);
   const [search, setSearch] = useState("")
   console.log(search);

   const filters = [
      { id: 'skuStatus', label: 'حالة ال SKU', options: ['نشط', 'غير نشط', 'قيد المراجعة'] },
      { id: 'displayIssues', label: 'مشكلات العرض', options: ['بدون صورة', 'بدون سعر', 'منتجات مكررة'] },
      { id: 'inventory', label: 'المخزون', options: ['متوفر', 'منخفض', 'نفذ'] },
      { id: 'filter', label: 'فلتر', options: ['الأحدث', 'الأكثر مبيعاً', 'السعر'] }
   ];

   const filtersTwo = [
      { id: 'showData', label: 'عرض التصفيه', options: ['نشط', 'غير نشط', 'قيد المراجعة'] },
      { id: 'export', label: 'التصدير', options: ['بدون صورة', 'بدون سعر', 'منتجات مكررة'] },
   ];

   const products = [
      {
         id: 1,
         sku: 'SKU-2024-001',
         name: 'سماعات لاسلكية بلوتوث',
         image: 'https://via.placeholder.com/40x40/3B82F6/FFFFFF?text=🎧',
         price: 299.99,
         originalPrice: 399.99,
         discount: 25,
         fees: 15.50,
         stock: 45,
         minStock: 10,
         performance: 85,
         performanceChange: 12,
         status: 'active',
         visibility: 'visible',
         lastSold: '2024-01-15'
      },
      {
         id: 2,
         sku: 'SKU-2024-002',
         name: 'ساعة ذكية رياضية',
         image: 'https://via.placeholder.com/40x40/10B981/FFFFFF?text=⌚',
         price: 599.99,
         originalPrice: 699.99,
         discount: 14,
         fees: 25.75,
         stock: 8,
         minStock: 5,
         performance: 65,
         performanceChange: -5,
         status: 'low_stock',
         visibility: 'visible',
         lastSold: '2024-01-14'
      },
      {
         id: 3,
         sku: 'SKU-2024-003',
         name: 'حقيبة كمبيوتر محمول',
         image: 'https://via.placeholder.com/40x40/8B5CF6/FFFFFF?text=💼',
         price: 149.99,
         originalPrice: 149.99,
         discount: 0,
         fees: 8.25,
         stock: 120,
         minStock: 20,
         performance: 92,
         performanceChange: 8,
         status: 'active',
         visibility: 'hidden',
         lastSold: '2024-01-15'
      },
      {
         id: 4,
         sku: 'SKU-2024-004',
         name: 'شاحن متنقل 20000mAh',
         image: 'https://via.placeholder.com/40x40/F59E0B/FFFFFF?text=🔋',
         price: 199.99,
         originalPrice: 249.99,
         discount: 20,
         fees: 12.50,
         stock: 0,
         minStock: 15,
         performance: 45,
         performanceChange: -15,
         status: 'out_of_stock',
         visibility: 'visible',
         lastSold: '2024-01-10'
      },
      {
         id: 5,
         sku: 'SKU-2024-005',
         name: 'ماوس لاسلكي للألعاب',
         image: 'https://via.placeholder.com/40x40/EF4444/FFFFFF?text=🖱️',
         price: 129.99,
         originalPrice: 129.99,
         discount: 0,
         fees: 6.75,
         stock: 25,
         minStock: 10,
         performance: 78,
         performanceChange: 3,
         status: 'pending',
         visibility: 'visible',
         lastSold: '2024-01-13'
      }
   ];

   const [currentPage, setCurrentPage] = useState(1);
   const totalItems = 200;
   const itemsPerPage = 20;
   const totalPages = Math.ceil(totalItems / itemsPerPage);

   const handlePageChange = (page) => {
      if (page >= 1 && page <= totalPages) {
         setCurrentPage(page);
      }
   };

   return (
      <main className="bg-slate-100">
         <Header />
         <main className="">
            <section className="bg-white">
               <ProductManagementSection />
            </section>

            <section className="w-[95%] mx-auto bg-white p-4 rounded-lg shadow-sm border border-gray-200 my-20">
               <div className="flex items-center justify-between">
                  <h2>جميع المنتجات</h2>
                  <div>
                     <div className="flex flex-col md:flex-row gap-4 items-center">

                        <div className="flex flex-col md:flex-row gap-4 items-center" >
                           <div className="flex-1 w-full">
                              <div className="relative">
                                 <input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    type="text"
                                    placeholder="ابحث عن المنتج..."
                                    className="w-full pr-5 pl-4 py-2 border rounded-lg"
                                 />
                                 <Search className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              </div>
                           </div>

                           <div className="flex flex-wrap gap-2">
                              {filters.map(filter => (
                                 <div key={filter.id} className="relative">
                                    <button
                                       onClick={() => setActiveFilter(activeFilter === filter.id ? null : filter.id)}
                                       className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50"
                                    >
                                       <Filter className="w-4 h-4" />
                                       {filter.label}
                                       <ChevronDown className={`w-3 h-3 transition-transform ${activeFilter === filter.id ? 'rotate-180' : ''}`} />
                                    </button>

                                    {activeFilter === filter.id && (
                                       <div className="absolute top-full mt-1 right-0 bg-white border rounded-lg shadow-lg w-48 z-10">
                                          {filter.options.map(option => (
                                             <button
                                                key={option}
                                                className="w-full text-right px-4 py-2 hover:bg-gray-100"
                                             >
                                                {option}
                                             </button>
                                          ))}
                                       </div>
                                    )}
                                 </div>
                              ))}
                           </div>

                        </div>

                        <div className="flex flex-col md:flex-row gap-2 items-center" >
                           {filtersTwo.map(filter => (
                              <div key={filter.id} className="relative">
                                 <button
                                    onClick={() => setActiveFilterTwo(activeFilterTwo === filter.id ? null : filter.id)}
                                    className="flex items-center gap-1 px-3 py-2 border rounded-lg hover:bg-gray-50"
                                 >
                                    <Filter className="w-4 h-4" />
                                    {filter.label}
                                    <ChevronDown className={`w-3 h-3 transition-transform ${activeFilterTwo === filter.id ? 'rotate-180' : ''}`} />
                                 </button>

                                 {activeFilterTwo === filter.id && (
                                    <div className="absolute top-full mt-1 right-0 bg-white border rounded-lg shadow-lg w-44 z-10">
                                       {filter.options.map(option => (
                                          <button
                                             key={option}
                                             className="w-full text-right px-4 py-2 hover:bg-gray-100"
                                          >
                                             {option}
                                          </button>
                                       ))}
                                    </div>
                                 )}
                              </div>
                           ))}
                        </div>

                     </div>
                  </div>
               </div>

               <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mt-4">
                  <div className="overflow-x-auto">
                     <table className="w-full">
                        <thead>
                           <tr className="bg-gray-50 border-b border-gray-200">
                              {/* SKU التفاصيل */}
                              <th className="py-4 px-6 text-right">
                                 <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                       <Package className="w-4 h-4 text-gray-500" />
                                       <span className="font-semibold text-gray-700">التفاصيل SKU</span>
                                    </div>
                                    <span className="text-xs text-gray-500">المنتج والمعلومات الأساسية</span>
                                 </div>
                              </th>

                              {/* السعر */}
                              <th className="py-4 px-6 text-right">
                                 <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                       <DollarSign className="w-4 h-4 text-gray-500" />
                                       <span className="font-semibold text-gray-700">السعر</span>
                                    </div>
                                    <span className="text-xs text-gray-500">السعر النهائي بعد الخصم</span>
                                 </div>
                              </th>

                              {/* الرسوم */}
                              <th className="py-4 px-6 text-right">
                                 <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                       <Percent className="w-4 h-4 text-gray-500" />
                                       <span className="font-semibold text-gray-700">الرسوم</span>
                                    </div>
                                    <span className="text-xs text-gray-500">الرسوم التقديرية لكل عملية بيع</span>
                                 </div>
                              </th>

                              {/* المخزون */}
                              <th className="py-4 px-6 text-right">
                                 <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                       <Package className="w-4 h-4 text-gray-500" />
                                       <span className="font-semibold text-gray-700">المخزون</span>
                                    </div>
                                    <span className="text-xs text-gray-500">المخزون الصافي النشط</span>
                                 </div>
                              </th>

                              {/* الأداء */}
                              <th className="py-4 px-6 text-right">
                                 <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                       <BarChart3 className="w-4 h-4 text-gray-500" />
                                       <span className="font-semibold text-gray-700">الأداء</span>
                                    </div>
                                    <span className="text-xs text-gray-500">آخر 30 يوم</span>
                                 </div>
                              </th>

                              {/* الحالة */}
                              <th className="py-4 px-6 text-right">
                                 <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                       <AlertCircle className="w-4 h-4 text-gray-500" />
                                       <span className="font-semibold text-gray-700">الحالة</span>
                                    </div>
                                    <span className="text-xs text-gray-500">نشط أو غير نشط</span>
                                 </div>
                              </th>

                              {/* الرؤية */}
                              <th className="py-4 px-6 text-right">
                                 <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                       <Eye className="w-4 h-4 text-gray-500" />
                                       <span className="font-semibold text-gray-700">الرؤية</span>
                                    </div>
                                    <span className="text-xs text-gray-500">الحالة النهائية</span>
                                 </div>
                              </th>

                              {/* الإجراءات */}
                              <th className="py-4 px-6 text-right">
                                 <span className="font-semibold text-gray-700">الإجراءات</span>
                              </th>
                           </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-200">
                           {products.filter((product) => {
                              return search.toLowerCase() == "" ? product : product.name.toLowerCase().includes(search.toLowerCase())
                           }).map((product) => (
                              <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                                 {/* تفاصيل  */}
                                 <td className="py-4 px-6">
                                    <div className="flex items-center gap-3">
                                       <img
                                          src={product.image}
                                          alt={product.name}
                                          className="w-10 h-10 rounded-lg object-cover"
                                       />
                                       <div className="text-right">
                                          <div className="flex items-center gap-2">
                                             <span className="font-semibold text-gray-900">{product.name}</span>
                                             {product.discount > 0 && (
                                                <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded-full">
                                                   {product.discount}% خصم
                                                </span>
                                             )}
                                          </div>
                                          <div className="flex items-center gap-2 mt-1">
                                             <code className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                                {product.sku}
                                             </code>
                                             <span className="text-xs text-gray-500">
                                                آخر بيع: {product.lastSold}
                                             </span>
                                          </div>
                                       </div>
                                    </div>
                                 </td>

                                 {/* السعر */}
                                 <td className="py-4 px-6">
                                    <div className="text-right">
                                       <div className="flex items-center justify-end gap-2">
                                          <span className="text-lg font-bold text-gray-900">
                                             {product.price.toFixed(2)} ر.س
                                          </span>
                                          {product.discount > 0 && (
                                             <Percent className="w-4 h-4 text-green-600" />
                                          )}
                                       </div>
                                       {product.discount > 0 ? (
                                          <div className="flex items-center justify-end gap-2 mt-1">
                                             <span className="text-sm text-gray-500 line-through">
                                                {product.originalPrice.toFixed(2)} ر.س
                                             </span>
                                             <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                                                وفر {product.discount}%
                                             </span>
                                          </div>
                                       ) : (
                                          <span className="text-sm text-gray-500 mt-1">بدون خصم</span>
                                       )}
                                    </div>
                                 </td>

                                 {/* الرسوم */}
                                 <td className="py-4 px-6">
                                    <div className="text-right">
                                       <div className="text-lg font-semibold text-gray-900">
                                          {product.fees.toFixed(2)} ر.س
                                       </div>
                                       <div className="text-sm text-gray-600 mt-1">
                                          <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                                             {(product.fees / product.price * 100).toFixed(1)}% من السعر
                                          </span>
                                       </div>
                                    </div>
                                 </td>

                                 {/* المخزون */}
                                 <td className="py-4 px-6">
                                    <div className="text-right">
                                       <div className={`text-lg font-bold ${product.stock === 0 ? 'text-red-600' : product.stock <= product.minStock ? 'text-yellow-600' : 'text-green-600'}`}>
                                          {product.stock} وحدة
                                       </div>
                                       <div className="mt-2">
                                          <div className="w-full bg-gray-200 rounded-full h-2">
                                             <div
                                                className={`h-2 rounded-full ${product.stock === 0 ? 'bg-red-500' : product.stock <= product.minStock ? 'bg-yellow-500' : 'bg-green-500'}`}
                                                style={{
                                                   width: `${Math.min((product.stock / (product.minStock * 3)) * 100, 100)}%`
                                                }}
                                             ></div>
                                          </div>
                                          <div className="flex justify-between items-center mt-1">
                                             <span className="text-xs text-gray-500">الحد الأدنى: {product.minStock}</span>
                                             {product.stock === 0 && (
                                                <span className="text-xs text-red-600">مطلوب تزويد</span>
                                             )}
                                          </div>
                                       </div>
                                    </div>
                                 </td>

                                 {/* الأداء */}
                                 <td className="py-4 px-6">
                                    <div className="text-right">
                                       <div className="flex items-center justify-end gap-2">
                                          <div className={`p-2 rounded-lg ${product.performance >= 70 ? 'bg-green-100' : 'bg-red-100'}`}>
                                             <BarChart3 className={`w-5 h-5 ${product.performance >= 70 ? 'text-green-600' : 'text-red-600'}`} />
                                          </div>
                                          <div>
                                             <span className="text-xl font-bold text-gray-900">{product.performance}%</span>
                                             <div className={`flex items-center gap-1 text-sm ${product.performanceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {product.performanceChange >= 0 ? (
                                                   <TrendingUp className="w-4 h-4" />
                                                ) : (
                                                   <TrendingDown className="w-4 h-4" />
                                                )}
                                                <span>{Math.abs(product.performanceChange)}%</span>
                                             </div>
                                          </div>
                                       </div>
                                    </div>
                                 </td>

                                 {/* الحالة */}
                                 <td className="py-4 px-6">
                                    <div className="text-right">
                                       <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full">
                                          {product.status === 'active' && (
                                             <>
                                                <CheckCircle className="w-4 h-4 text-green-600" />
                                                <span className="text-sm font-medium text-green-700 bg-green-100 px-3 py-1 rounded-full">
                                                   نشط
                                                </span>
                                             </>
                                          )}
                                          {product.status === 'low_stock' && (
                                             <>
                                                <AlertCircle className="w-4 h-4 text-yellow-600" />
                                                <span className="text-sm font-medium text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full">
                                                   مخزون منخفض
                                                </span>
                                             </>
                                          )}
                                          {product.status === 'out_of_stock' && (
                                             <>
                                                <XCircle className="w-4 h-4 text-red-600" />
                                                <span className="text-sm font-medium text-red-700 bg-red-100 px-3 py-1 rounded-full">
                                                   نفذ المخزون
                                                </span>
                                             </>
                                          )}
                                          {product.status === 'pending' && (
                                             <>
                                                <AlertCircle className="w-4 h-4 text-blue-600" />
                                                <span className="text-sm font-medium text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
                                                   قيد المراجعة
                                                </span>
                                             </>
                                          )}
                                       </div>
                                    </div>
                                 </td>

                                 {/* الرؤية */}
                                 <td className="py-4 px-6">
                                    <div className="text-right">
                                       <button className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${product.visibility === 'visible' ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                                          {product.visibility === 'visible' ? (
                                             <>
                                                <Eye className="w-4 h-4" />
                                                <span>مرئي</span>
                                             </>
                                          ) : (
                                             <>
                                                <EyeOff className="w-4 h-4" />
                                                <span>مخفي</span>
                                             </>
                                          )}
                                       </button>
                                    </div>
                                 </td>

                                 {/* الإجراءات */}
                                 <td className="py-4 px-6">
                                    <div className="flex items-center justify-end gap-2">
                                       <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                          <MoreVertical className="w-5 h-5" />
                                       </button>
                                    </div>
                                 </td>
                              </tr>
                           ))}
                        </tbody>
                     </table>
                  </div>

                  <div className="px-6 py-4 border-t border-gray-200">
                     <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="text-sm text-gray-600">
                           عرض 1 إلى 5 من 1248 منتج
                        </div>

                        <div className="px-6 py-4 border-t border-gray-200">
                           <div className="flex flex-col md:flex-row items-center justify-between gap-4">

                              <div className="flex items-center gap-2">
                                 <button
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                 >
                                    السابق
                                 </button>

                                 {[1, 2, 3, 4, 5].map(num => (
                                    <button
                                       key={num}
                                       onClick={() => handlePageChange(num)}
                                       className={`w-10 h-10 flex items-center justify-center rounded-lg ${currentPage === num ? 'bg-blue-600 text-white' : 'border border-gray-300 hover:bg-gray-50'}`}
                                    >
                                       {num}
                                    </button>
                                 ))}

                                 <button
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                                 >
                                    التالي
                                 </button>
                              </div>

                              <div className="text-sm text-gray-600">
                                 {itemsPerPage} منتج في كل صفحة
                              </div>
                           </div>
                        </div>

                        <div className="text-sm text-gray-600">
                           20 منتج في كل صفحة
                        </div>

                     </div>
                  </div>
               </div>
            </section>
         </main>
      </main>
   )
}

export default Home
