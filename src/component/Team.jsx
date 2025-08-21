import React, { useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

const MemberItem = ({ member }) => {
  const [open, setOpen] = useState(false);
  const hasMembers = member.members && member.members.length > 0;

  return (
    <div className="text-left">
      {/* Parent button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center bg-blue-100 hover:bg-blue-200 py-3 px-4 sm:py-4 sm:px-6 font-semibold text-gray-700 transition text-sm sm:text-base"
      >
        <span>
          {member.name}{" "}
          <span className="font-normal text-gray-600">- {member.role}</span>
        </span>
        {hasMembers &&
          (open ? (
            <IoIosArrowUp className="text-lg sm:text-xl" />
          ) : (
            <IoIosArrowDown className="text-lg sm:text-xl" />
          ))}
      </button>

      {/* Sub members */}
      {open && hasMembers && (
        <div className="bg-gray-50 px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm text-gray-700 animate-fadeIn">
          {member.members.map((sub, idx) => (
            <div key={idx} className="py-2 border-b last:border-none">
              {/* Recursive call */}
              <MemberItem member={sub} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Team = ({ items }) => {
  return (
    <div className="max-w-full sm:max-w-lg md:max-w-2xl lg:max-w-3xl mx-auto px-3 sm:px-6">
      <h2 className="text-2xl sm:text-3xl md:text-4xl text-center py-4 font-bold text-gray-800">
        Team
      </h2>
      <div className="rounded-lg shadow-md divide-y divide-gray-200 border border-gray-300 bg-white">
        {items?.map((member, index) => (
          <MemberItem key={index} member={member} />
        ))}
      </div>
    </div>
  );
};

export default Team;
