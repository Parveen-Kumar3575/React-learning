
import Child2 from "./Child2"

export default function Child1(props){
    return (
        <>
            <Child2 value={props.value} />
        </>
    )
}