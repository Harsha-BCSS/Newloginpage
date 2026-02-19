import React, { useState } from 'react'

const Array = () => {
  const [i, setI] = useState(["apple", "banana", "blueberry", "strawberry"])
  const [employee, setEmployee] = useState(
 [{ id: 1, name: "Harsha", role: "Developer" },
  { id: 2, name: "Rohith", role: "Designer" },
  { id: 3, name: "Sara", role: "Tester" },
  { id: 4, name: "Srinu", role: "Developer" },
  { id: 5, name: "Sudha", role: "Designer" },
  { id: 6, name: "Abhi", role: "Tester" },
  { id: 7, name: "Vinay", role: "Developer" },
  { id: 8, name: "Amit", role: "Designer" },
  { id: 9, name: "Anand", role: "Tester" },
  { id: 10, name: "Arun", role: "Developer" },
  { id: 11, name: "Ashik", role: "Designer" },
  { id: 12, name: "Uday", role: "Tester" }]
)

  // console.log(employee.filter(v => v.role == "Developer"||v.role=="Designer"||v.role == "Tester"))
  console.log(employee.map(e => e.name))
  return (
    <div className='d-flex flex-wrap justsify-content-evenly align-items-center col-12'>

      {employee.filter(v=>v.role == "Tester").map(e => <div className='border col-4' style={{ height: "25vh", color: "red", backgroundColor: "black",textAlign:"center",borderRadius:"18px" }}>
        <div className='bg-white'>{e.role}</div>
        <div className='bg-white' >{e.name}</div>
        <div className='bg-white' >{e.id}</div>
      </div>)}
    </div>
  )
}

export default Array