
import React from "react"

const Childbutton = React.memo((props) => {

    console.log("Child component re render")

    return (
        <>
            <button type="button" onClick={props.handleClick}>{props.btnText}</button>
        </>
    )
}
)

export default Childbutton