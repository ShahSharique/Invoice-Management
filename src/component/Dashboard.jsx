// import { useEffect, useState } from "react";
// import { useSearchParams } from "react-router-dom";
// import data from "./data.json";

// export default function Dashboard() {
//   const [jsondata, setJsondata] = useState([]);

//   useEffect(() => {
//     console.log("RAW json-", data);
//     if (data?.response?.reconciledInvoices) {
//          setJsondata(data.response.reconciledInvoices);
//     }

//   }, []);

//   return (
//     <div>
//       <h3>DASHBOARD</h3>
//       <table border="1">
//         <thead>
//           <tr>
//             <th>CTIN</th>
//             <th>Inv.</th>
//           </tr>
//         </thead>
//         <tbody>
//           {jsondata.map((item) => (
//             <tr key={item.id}>
//               <td>{item.ctin}</td>
//               <td>{item.purchaserInvoice.invoiceRef}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

import Usefake from "./Usefake";
import React, { useState } from "react";

export default function Dashboard() {
  const data = Usefake();
  const [currentpage, setCurrentpage] = useState(0);

  const Page_size = 10;
  const totalInv = data.length;
  const noofpage = Math.ceil(totalInv / Page_size);
  const start = currentpage * Page_size;
  const end = Math.min(start + Page_size, totalInv);

  const goToNext = () => setCurrentpage((prev) => prev + 1);
  const goToPrev = () => setCurrentpage((prev) => prev - 1);

  return (
    <div className="p-3">
      <h2 className="text-xl md:text-2xl text-center py-4 font-bold">
        Dashboard
      </h2>

      
      <div className="overflow-x-auto">
        <table className="border border-blue-300 border-collapse w-full text-sm min-w-[800px]">
          <thead className="bg-blue-50">
            <tr>
              <th className="border px-2">ID</th>
              <th className="border px-2">CTIN</th>
              <th className="border px-2">DDN</th>
              <th className="border px-2">ClaimMonth</th>
              <th className="border px-2" colSpan={2}>
                InvoiceDate
              </th>
              <th className="border px-2">Category</th>
              <th colSpan={2} className="border px-2">
                InvoiceVal
              </th>
              <th className="border px-2" colSpan={2}>
                itcAvl
              </th>
            </tr>
            <tr className="bg-gray-100 text-gray-600 text-xs">
              <th></th>
              <th></th>
              <th></th>
              <th></th>
              <th className="border px-2">2b</th>
              <th className="border px-2">2p</th>
              <th></th>
              <th className="border px-2">V2b</th>
              <th className="border px-2">V2p</th>
              <th className="border px-2">Avl2b</th>
              <th className="border px-2">Avl2p</th>
            </tr>
          </thead>
          <tbody>
            {data.slice(start, end).map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="border px-2 text-center">{item.id}</td>
                <td className="border px-2 text-center">{item.ctin}</td>
                <td className="border px-2 text-center">{item.ddn}</td>
                <td className="border px-2 text-center">{item.claimMonth}</td>
                <td className="border px-2 text-center">
                  {item.invoiceData2b}
                </td>
                <td className="border px-2 text-center">
                  {item.invoiceData2p}
                </td>
                <td
                  className={`border px-2 text-center ${
                    item.category === "Match" ? "bg-green-200" : "bg-red-100"
                  }`}
                >
                  {item.category}
                </td>
                <td className="border px-2 text-center">{item.invoiceVal2b}</td>
                <td className="border px-2 text-center">{item.invoiceVal2p}</td>
                <td className="border px-2 text-center">{item.itcAvl2b}</td>
                <td className="border px-2 text-center">{item.itcAvl2p}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-3 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm">
        <div className="text-gray-500">
          Showing {start + 1} - {end} of {totalInv}
        </div>
        <div className="flex gap-2">
          <button
            disabled={currentpage === 0}
            className="border rounded-md px-3 py-1 bg-yellow-200 disabled:opacity-50"
            onClick={goToPrev}
          >
            Prev
          </button>
          <button
            disabled={currentpage === noofpage - 1}
            className="border rounded-md px-3 py-1 bg-yellow-200 disabled:opacity-50"
            onClick={goToNext}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
