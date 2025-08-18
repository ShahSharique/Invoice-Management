import React from 'react'
import Team from './Team';

export default function Accordion(){
    const items = [
      {
        name: "Mohan",
        role: "Team lead",
        members: [
          { name: "Raj", role: "Frontend Dev" },
          { name: "Rakesh", role: "Backend Dev" },
        ],
      },

      {
        name: "Rohan",
        role: "Team lead",
        members: [
          { name: "Rajesh", role: "Frontend Dev" },
          { name: "Rakesh", role: "Backend Dev" },
        ],
      },
    ];
    return <Team items={items}/>
}

