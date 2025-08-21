import { faker } from "@faker-js/faker";
import { useEffect, useState } from "react";

export default function Usefake() {
  const [fakedata, setFakedata] = useState([]);

  useEffect(() => {
    const generatedData = () => {
      return Array.from({ length: 10000 }, (_, i) => ({
        id: `inv_${i + 1}`,
        ctin: `33ASBP2343M1Z${i < 10 ? "0" + i : i}`,
        ddn: `DDC$${i + 100}`,
        claimMonth: "08-2025",
        category: i % 3 === 0 ? "Match" : "Partial",
        invoiceData2b: "1-08-2025",
        invoiceData2p: "1-09-2025",
        invoiceVal2b: 500000,
        invoiceVal2p: 600000,
        itcAvl2b: i % 2 === 0 ? "Yes" : "No",
        itcAvl2p: i % 2 === 0 ? "Yes" : "No",
      }));
    };
    // const generatedData = [];

    // for (let i = 0; i < 1000; i++) {
    //   generatedData.push({
    //     id: faker.string.uuid(),
    //     DDC: faker.number.int(),
    //     claimMonth: faker.date.month("August"),
    //     email: faker.internet.email(),
    //     address: {
    //       street: faker.location.streetAddress(),
    //       city: faker.location.city(),
    //       state: faker.location.state(),
    //       zipCode: faker.location.zipCode(),
    //     },
    //     phoneNumber: faker.phone.number(),
    //     bio: faker.lorem.paragraph(),
    //   });
    // }

    const fetchdata = () => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const sucess = true;
          if (sucess) {
            resolve("Data fetch sucessfuly");
            const data = generatedData() 
            setFakedata(data);
            console.log("Hello", generatedData());
          } else {
            reject("Reject karo");
          }
        }, 1000);
      });
    };

    fetchdata()
      .then((result)=>{
        //setFakedata(result)
        console.log(result);
        
      }
      )
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return fakedata;
}








