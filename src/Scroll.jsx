import React, { useState } from 'react'

const Scroll = () => {
    const [firstName, setFirstName] = useState("")
    const [middleName, setMiddleName] = useState("")
    const [lastName, setLastName] = useState("")
    const [password, setPassword] = useState("")
    const [age, setage] = useState("")
    const [sex, setsex] = useState("")
    const [PhoneNumber, setphoneNumber] = useState("")
    const [email, setEmail] = useState("")
    const [address, setAddress] = useState("")
    const [married, setMarried] = useState("")
    const [disability,SetDisability] = useState("")

    const handleFirstname = (e) => {
        setFirstName(e)
        console.log(e)
    }
    const handleMiddlename = (e) => {
        setMiddleName(e)
        console.log(e)
    }
    
    const handleLastname = (e) => {
        setLastName(e)
        console.log(e)
    }
    
    const handlepassword = (e) => {
        setPassword(e)
        console.log(e)
    }
    
    const handleage = (e) => {
        setage(e)
        console.log(e)
    }
    
    const handlesex = (e) => {
        setsex(e)
        console.log(e)
    }
    
    const handlephonenumber = (e) => {
        setphoneNumber(e)
        console.log(e)
    }
    
    const handleEmail = (e) => {
        setEmail(e)
        console.log(e)
    }
                                                          
    const handleAddress = (e) => {
        setAddress(e)
        console.log(e)
    }

    const handleMarried = (e) => {
        setMarried(e)
        console.log(e)
    }
    const handleDisability = (e) => {
        setDisability(e)
        console.log(e)
    }
        

    return (
        <div className='d-flex gap-4'>
            <div className='col-6'>
                <input className='form-control' value={firstName} placeholder='Firs' name='firstName' onChange={(e) => setFirstName(e?.target?.value)} />
                <input className='form-control' value={middleName} placeholder='Middle name' name='middleName' onChange={(e) => handleMiddlename(e?.target?.value)} />
                <input className='form-control' value={lastName} placeholder='Last name' name='LastName' onChange={(e) => handleLastname(e?.target?.value)} />
                <input className='form-control' value={password} placeholder='Enter Password' name='Password' onChange={(e) => handlepassword(e?.target?.value)} />
                <input className='form-control' value={age} placeholder='Enter Age' name='Age' onChange={(e) => handleage(e?.target?.value)} />
                <input className='form-control' value={sex} placeholder='Enter Sex' name='Sex' onChange={(e) => handlesex(e?.target?.value)} />
                <input className='form-control' value={PhoneNumber} placeholder='Enter Phone Number' name='Phone Number' onChange={(e) => handlephonenumber(e?.target?.value)} />
                <input className='form-control' value={email} placeholder='Enter E-Mail' name='E-Mail' onChange={(e) => handleEmail(e?.target.value)} />
                <input className='form-control' value={address} placeholder='Enter Address' name='Address' onChange={(e) => handleAddress(e?.target.value)} />   
                <input className='form-control' value={married} placeholder='Enter Disability or not' name='Married' onChange={(e) =>setMarried(e?.target?.value)}/>
                <input className='form-control' value={disability} placeholder='Enter Disability or not' name='Married' onChange={(e) =>SetDisability(e?.target?.value)}/>
            </div>
            <div>
                <div>{firstName}</div>
                <div>{middleName}</div>
                <div>{lastName}</div>
                <div>{password}</div>
                <div>{age}</div>
                <div>{sex}</div>
                <div>{PhoneNumber}</div>
                <div>{email}</div>
                <div>{address}</div>
                <div>{married}</div>
                <div>{disability}</div>
            </div>
        </div>
    )
}

export default Scroll