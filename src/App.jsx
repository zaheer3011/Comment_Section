import { useState } from "react"
import json from "./data.json"
import "./App.css"

const DisplayComment = ( {data} ) => {

  const [isExpand, setIsExpand] = useState(false);

  return (
    <div className="w-full">
      {
        data.map((node, index) => {
          return <div key={node.id} className="mt-3 text-sm text-justify flex justify-center items-center">
           <div 
            > <span className="font-bold cursor-pointer">{isExpand ? " - " : " + "}</span> 
            {node.comment} <span>
              <button className="border-1 mx-2 text-[0.7rem]rounded-lg bg-gray-200 ">Add</button>
              <button className="border-1">Delete</button>
            </span>
            {node.children && <DisplayComment data={node.children} />}
            </div>
          </div>
        })
      }
      
    </div>
  )
}

const App = () => {

  const [data, setData] = useState(json)
  const [commentMessage, setCommentMessage] = useState('');

  const handleOnClick = () => {
    if(commentMessage === null || commentMessage.trim() === '') {
      return;
    }

    setData((prev) => [...prev, {id : Date.now(), comment : commentMessage, children : []}]);
    setCommentMessage("");
  }

  return (
    <div className="text-center">
      <h1 className="mt-4 text-3xl">Comment Section</h1>

      <div className="w-full">

        <input type="text" 
        placeholder="leave your comment..." 
        className="mt-10 border-1 p-1 rounded-lg outline-none"
        onChange={(e) => setCommentMessage(e.target.value)}/>

        <button 
        className="ml-2 border-1 p-1 rounded-lg cursor-pointer"
        onClick={() => handleOnClick()} >send</button>

        <DisplayComment data={data} />

      </div>
    </div>
  )
}

export default App
