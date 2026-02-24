import Child3 from "./Child3"

export default function Child2(props){
    return (
        <>
            <Child3 value={props.value} />
        </>
    )
}