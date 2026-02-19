import React, { useState } from "react";
const Const = () => {
    const [fullname, setFullname] = useState("")
    const [phoneNumber, setPhoneNumber] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmpassword, setConfirmPassword] = useState("")
    const [gender, setGender] = useState("")
    const [dateofbirth, setDateofbirth] = useState("")
    const [country, setCountry] = useState("")
    const [checkbox, setCheckbox] = useState("")
    const [signup, setSignup] = useState("")
    const [count, setCount] = useState(1)
    const [show, setShow] = useState(true)

    const [firstnameshow, setFirstnameshow] = useState(false)
    console.log(!firstnameshow, "firstnameshow")
    
    const [phonenumbershow, setPhonenumbershow] = useState(false)
    console.log(!phonenumbershow, "phonenumbershow")
    
    const [emailshow, setEmailshow] = useState(true)
    console.log(emailshow, "emailshow")

    const [passwordshow, setPasswordshow] =useState(true)
    console.log(passwordshow, "setPasswordshow")



    const handleShow = () => {
        setShow(true)
    }
    const handleclose = () => {
        setShow(false)
    }
    const handleFullname = (e) => {
        setFullname(e)
        console.log(e)
    }

    const handlePhoneNumber = (e) => {
        setFirstName(e)
        console.log(e)
    }
    const handleEmail = (e) => {
        setEmail(e)
        console.log(e)
    }
    const handlePassword = (e) => {
        setPassword(e)
        console.log(e)
    }
    const handleConfirmPassword = (e) => {
        setConfirmPassword(e)
        console.log(e)
    }
    const handleGender = (e) => {
        setGender(e)
        console.log(e)
    }
    const handleDateofbirth = (e) => {
        setDateofbirth(e)
        console.log(e)
    }
    const handleCountry = (e) => {
        setCountry(e)
        console.log(e)
    }
    const handlecheckbox = (e) => {
        setCheckbox(e)
        console.log(e)
    }
    const handleSignup = (e) => {
        setSignup(e)
        console.log(e)
    }

    // const increment = () => {
    //     setCount(count + 1)
    // }

    // const decrement = () => {
    //     setCount(count - 1)
    // }

    const handleQuantity = (type) => {
        setCount((prevCount) => {
            if (type == "increment") { return prevCount + 1; }
            if (type == "decrement" && prevCount > 1) { return prevCount - 1; }
            return prevCount;

        });
    };
    return (
        <div style={{ padding: "20px" }}>
            <div className="d-flex col-12 justify-content-center ">
                <div className="col-6 bg-dark text-light d-flex justify-content-center align-items-center" style={{ height: "10vh", borderRadius: "18px" }}>
                    <div style={{ fontSize: "27px" }}>WELCOME TO BCSS LOGIN PAGE</div>
                </div>
            </div>

            <div className="d-flex justify-content-center align-items-center mt-4">
                <div className="col-6 " style={{ borderRadius: "18px" }}>

                    {firstnameshow ? <div className="d-flex justify-content-center col-md-6 gap-3 " style={{  padding: "20px", borderRadius: "18px" }}><input className="form-control" value={fullname} placeholder="Full Name" onChange={(e) => setFullname(e?.target?.value)} />
                        <div onClick={() => setFirstnameshow(false)}> Click here to close</div>
                    </div> : <div>Full name closed <div onClick={() => setFirstnameshow(true)}> Click here to open</div></div>}
                    
                    {phonenumbershow ? <div className="d-flex justify-content-center col-md-6 gap-3 " style={{ padding: "20px", borderRadius: "18px" }}><input className='form-control' value={phoneNumber} placeholder='Phone Number' onChange={(e) => setPhonenumbershow(e?.target?.value)} />
                        <div onClick={() => setPhonenumbershow(false)}>click here to close</div>
                    </div> : <div>phonenumber closed <div onClick={() => setPhonenumbershow(true)}>click here to open</div></div>}

                    {emailshow ? <div className="d-flex justify-content-center col-md-6 " style={{ padding: "20px", borderRadius: "18px" }}><input className='form-control' value={email} placeholder="E-mail" onChange={(e) => setEmail(e?.target?.value)} />
                        <div onClick={() => setEmailshow(false)}>click here to close</div>
                    </div> : <div>email open <div onClick={() => setEmailshow(true)}>click here to open</div></div>}
                    
                    {passwordshow ? <div className=" d-flex justify-content-center col-md-6 " style={{ padding: "20px", borderRadius: "18px" }}><input className='form-control' value={password} placeholder="Password" onChange={(e) => setPassword(e?.target?.value)} />
                        <div onClick={() => setPasswordshow(false)}>click here to close</div>
                    </div>:<div onClick={() => setPasswordshow(true)}>click here to open</div>}
                    
                    {confirmpassword ? <div className=" d-flex justify-content-center col-md-6" style={{ padding: "20px", borderRadius: "18px" }}><input className='form-control' value={confirmpassword} placeholder="Confirm Password" onChange={(e) => setConfirmPassword(e?.target?.value)} />
                        <div onClick={() => setConfirmPassword(false)}> click here to close</div>
                    </div>:<div onClick={() => setConfirmPassword(true)}>click here to open</div>}
                
                    {gender ? <div className="" style={{ padding: "20px", borderRadius: "18px" }}><input className='form-control' value={gender} placeholder="Gender" onChange={(e) => setGender(e?.target?.value)} />
                        <div onClick={() => setGender(false)}>click here to close</div>
                    </div> : <div onClick={() => setGender(true)}>click here to open</div>}
                    
                    {dateofbirth ? <div className="" style={{ backgroundColor: "blue", padding: "20px", borderRadius: "18px" }}><input className='form-control' value={dateofbirth} placeholder="Date of birth" onChange={(e) => setDateofbirth(e?.target?.value)} />
                        <div ></div>
                    </div>:<div></div>}

                    <div className="" style={{ backgroundColor: "blue", padding: "20px", borderRadius: "18px" }}><input className='form-control' value={country} placeholder="Country" onChange={(e) => setCountry(e?.target?.value)} /></div>

                    <div className="" style={{ backgroundColor: "blue", padding: "20px", borderRadius: "18px" }}><input className="form-control" value={checkbox} placeholder="Terms & conditions" onChange={(e) => setCheckbox(e?.target?.value)} /></div>
                    <div>
                        <div>{fullname}</div>
                        <div>{phoneNumber}</div>
                        <div>{email}</div>
                        <div>{password}</div>
                        <div>{confirmpassword}</div>
                        <div>{gender}</div>
                        <div>{dateofbirth}</div>
                        <div>{country}</div>
                        <div>{checkbox}</div>
                        <div>{show}</div>
                    </div>
                </div>
            </div>
            <div className="d-flex justify-content-center align-items-center mt-5 col-12 "  >
                <div className="d-flex justify-content-center align-items-center col-6"> <button type="submit" style={{
                    color: "black",
                    fontFamily: "poppins",
                    backgroundColor: "green",
                    padding: "12px 30px",
                    fontSize: "18px",
                    width: "200px",
                    height: "50px",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                }}>Sign Up</button>
                </div>
            </div>
            {/* <div className="d-flex justify-content-center col-md-4 btn btn-primary mt-5" onClick={() => increment()}><div style={{fontSize:"27px"}}>-{count}+</div></div>
            <div className="d-flex justify-content-center col-md-4 btn btn-danger mt-5 " onClick={() => decrement()}><div style={{ fontSize: "27px" }}>-{count}+</div></div> */}
            {show ? <div className="d-flex justify-content-between col-md-4 mt-5" style={{ width: "", padding: "10px" }}>
                <button className="btn btn-danger" onClick={() => handleQuantity("decrement")}>
                    -
                </button>
                <span style={{ fontSize: "22px", fontWeight: "bold" }}>
                    {count}
                </span>
                <div className="btn btn-success" onClick={() => handleQuantity("increment")}>
                    +
                </div>
            </div> : <div></div>}
            {show ? <div className="bg-danger rounded col-1" style={{ textAlign: "center" }} onClick={() => handleclose()}>close</div>
                : <div className="bg-primary rounded col-1" style={{ textAlign: "center" }} onClick={() => handleShow()}>Show</div>}
        </div>

    )

}
export default Const