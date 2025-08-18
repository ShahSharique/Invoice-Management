import React, { useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const Team = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  function toggle(index) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <div className="max-w-lg mx-auto ">
      <h2 className="text-3xl text-center py-4 font-bold text-gray-800">
        Team
      </h2>
      <div className="rounded-lg shadow-md divide-y divide-gray-200 border border-gray-300 bg-white">
        {items?.map((member, index) => {
          return (
            <div key={index} className="text-left">
              {/* Parent button */}
              <button
                className="w-full flex justify-between items-center bg-blue-100 hover:bg-blue-200 py-3 px-4 font-semibold text-gray-700 transition"
                onClick={() => toggle(index)}
              >
                <span>
                  {member.name} -{" "}
                  <span className="font-normal">{member.role}</span>
                </span>
                {openIndex === index ? (
                  <IoIosArrowUp className="text-xl" />
                ) : (
                  <IoIosArrowDown className="text-xl" />
                )}
              </button>

              {/* Sub members */}
              {openIndex === index && (
                <div className="bg-gray-50 px-6 py-3 text-sm text-gray-700 animate-fadeIn">
                  {member.members?.map((submember, subindex) => (
                    <div
                      key={subindex}
                      className="py-2 border-b last:border-none flex justify-between"
                    >
                      <span className="font-medium">{submember.name}</span>
                      <span className="text-gray-500">{submember.role}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Team;
