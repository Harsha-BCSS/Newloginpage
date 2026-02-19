import { useState } from "react";
const Import = () => {
    const [fullname, setFullname] = useState("")

    const handleFullname = (e) => {
        setFullname(e)
        console.log(e)
    }
    return (
        <div>
            <div className="d-flex justify-content-center col-md-6" style={{ backgroundColor: "red", padding: "20px", borderRadius: "18px" }}>
                <input className="form-control" value={fullname} placeholder="Full Name" onChange={(e) => handleFullname(e?.target?.value)} />
            </div>
        </div>
    )
}
export default Import