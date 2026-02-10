import { useState } from "react"

function Gyumi(props){
    const [like, setLike] = useState(false)

    return(
        <div className="gyumi">
            <div className="big">{props.icon}</div>
            <h2>{props.name}</h2>
            <h3>{props.price} Ft</h3>
            <button onClick={()=>setLike(!like)}>
                { like ? "🤌" : "🤚" }
            </button>
        </div>
    )
}

export default Gyumi