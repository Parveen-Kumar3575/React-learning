
// jo behind the scene hai react ka elements ko create krne ka wo aesa hi hai 
// jab b use koi element milta hai wo usse aese hi bana deta hai "reactElement" niche hai waise 
// jisme kuch terminologies hoti hai jaise type, props, children


function customInject(reactElement,container){
    let domElement = document.createElement(reactElement.type)  
    domElement.innerHTML = reactElement.children    // ye code yaha tak to thik hai 
    
    // but baar baar setAttribute krna code ko heavy bana dega to isse loop style me likna better rahega 
    /*  domElement.setAttribute("href",reactElement.props.href)
        domElement.setAttribute("target",reactElement.props.target)     */

    for(let prop in reactElement.props){
        if(prop === 'children') continue //kayi log props me hi children de dete the pehle to behind the scene ye code safety k lie tha
        domElement.setAttribute(prop,reactElement.props[prop])
    }

    container.appendChild(domElement)
}


//behind the scene of react element creation
const reactElement = {
    type : "a",
    props : {
        href : "https://google.com",
        target : "_blank"
    },
    children : "Click here to visit google ! "
}

let root = document.querySelector("#root")

// customized function to render element 
customInject(reactElement,root)