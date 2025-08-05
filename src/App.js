import React from "react"
import Body from "./components/Body"
import { createRoot } from "react-dom/client"
const App =() =>{
    return(
        <Body />
    )
}

const root=createRoot(document.getElementById("root"))

root.render(<App />)

export default App
