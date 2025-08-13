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
  const end = start + Page_size;

  const PageChange = (n) => {
    setCurrentpage(n);
  };

  const goToNext = () => {
    setCurrentpage((prev) => prev + 1);
  };

  const goToPrev = () => {
    setCurrentpage((prev) => prev - 1);
  };

  return (
    <div>
      <h2 className="text-2xl text-center py-4 font-bold">Dashboard</h2>

      <table className="border border-blue-300 border-collapse w-full">
        <thead>
          <tr>
            <th className="border border-blue-300 px-2 border-b-0">ID</th>
            <th className="border border-blue-300 px-2 border-b-0">CTIN</th>
            <th className="border border-blue-300 px-2 border-b-0">DDN</th>
            <th className="border border-blue-300 px-2 border-b-0">
              ClaimMonth
            </th>
            <th className="border border-blue-300 px-2" colSpan={2}>
              InvoiceDate
            </th>
            <th className="border border-blue-300 px-2 border-b-0">Category</th>
            <th colSpan={2} className="border border-blue-300 px-2">
              InvoiceVal
            </th>
            <th className="border border-blue-300 px-2" colSpan={2}>
              itcAvl
            </th>
          </tr>

          <tr>
            <th className="border-l border-r border-blue-300"></th>
            <th className="border-l border-r border-blue-300"></th>
            <th className="border-l border-r border-blue-300"></th>
            <th className="border-l border-r border-blue-300"></th>
            <th className="border border-blue-300 px-2 text-sm font-medium">
              2b
            </th>
            <th className="border border-blue-300 px-2 text-sm font-medium">
              2p
            </th>
            <th className="border-l border-r border-blue-300"></th>
            <th className="border border-blue-300 px-2 text-sm font-medium">
              V2b
            </th>
            <th className="border border-blue-300 px-2 text-sm font-medium">
              V2p
            </th>

            <th className="border border-blue-300 px-2 text-sm font-medium">
              Avl2b
            </th>
            <th className="border border-blue-300 px-2 text-sm font-medium">
              Avl2p
            </th>
          </tr>
        </thead>
        <tbody>
          {/* 
            id: `inv_${i + 1}`,
        ctin: `33ASBPZ${i < 10 ? "0" + i : i}`,
        ddn: `DDC$${i + 100}`,
        claimMonth: "07-08-25",
        category: i % 3 === 0 ? "Match" : "Partial",
        invoiceData2b: "1-08-2025",
        invoiceData2p: "1-09-2025",
        invoiceVal2b: 500000,
        invoiceVal2p: 500000,
        itcAvl2b: i % 2 === 0 ? "Yes" : "No",
        itcAvl2p: i % 2 === 0 ? "Yes" : "No", */}
          {data.slice(start, end).map((item) => (
            <tr key={item.id}>
              <td className="border border-blue-300 px-2 text-center text-sm">
                {item.id}
              </td>
              <td className="border border-blue-300 px-2 text-center text-sm">
                {item.ctin}
              </td>
              <td className="border border-blue-300 px-2 text-center text-sm">
                {item.ddn}
              </td>
              <td className="border border-blue-300 px-2 text-center text-sm">
                {item.claimMonth}
              </td>
              <td className="border border-blue-300 px-2 text-center text-sm">
                {item.invoiceData2b}
              </td>
              <td className="border border-blue-300 px-2 text-center text-sm">
                {item.invoiceData2p}
              </td>
              <td
                className={`border border-blue-300 px-2 text-center text-sm ${
                  item.category === "Match" ? " bg-green-200" : ""
                } `}
              >
                {item.category}
              </td>
              <td className="border border-blue-300 px-2 text-center text-sm">
                {item.invoiceVal2b}
              </td>
              <td className="border border-blue-300 px-2 text-center text-sm">
                {item.invoiceVal2p}
              </td>
              <td className="border border-blue-300 px-2 text-center text-sm">
                {item.itcAvl2b}
              </td>
              <td className="border border-blue-300 px-2 text-center text-sm">
                {item.itcAvl2p}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="border-1 border-blue-100 flex justify-between items-center px-3">
        <div className="text-xs text-gray-400 ">Showing {start+ 1 }-{end}  of {totalInv}</div>
        <div className="flex gap-3">
          <button
            disabled={currentpage === 0}
            className="border rounded-2xl px-2 bg-yellow-200 cursor-pointer"
            onClick={() => goToPrev()}
          >
            Prev
          </button>

          {/* {[...Array(noofpage).keys()].map((n) => (
          <button
            key={n}
            className={"pagination-no1" + (n === currentpage ? "active" : "")}
            onClick={() => PageChange(n)}
          >
            {n}
          </button>
        ))} */}
          <button
            disabled={currentpage === noofpage - 1}
            className="border rounded-2xl px-2 bg-yellow-200 cursor-pointer "
            onClick={() => goToNext()}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
