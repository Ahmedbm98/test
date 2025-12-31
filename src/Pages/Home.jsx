import { useState } from "react";
import Header from "../Components/Header";
import ProductManagementSection from "../Components/ProductManagementSection";

import { ChevronDown, Filter, Search } from 'lucide-react';
import ProductsTable from "../Components/ProductsTable";
function Home() {

   const [activeFilter, setActiveFilter] = useState(null);
   const [activeFilterTwo, setActiveFilterTwo] = useState(null);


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

               <div className="">
                  <ProductsTable />
               </div>
            </section>
         </main>
      </main>
   )
}

export default Home
