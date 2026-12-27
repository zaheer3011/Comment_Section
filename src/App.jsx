import { Children, useState } from "react"
import json from "./data.json"
import "./App.css"

const DisplayComment = ( { data, handleAddBtn, handleDeleteBtn } ) => {

  const [isExpand, setIsExpand] = useState({});

  const handleExpandBtn = (node) => {
    setIsExpand((prev) => ({...prev, [node.comment] : !prev[node.comment]}))
  }

  return (
    <div className="flex justify-center items-center">
    <div >
      {
        data.map((node, index) => {
          return <div 
          key={node.id} 
          className="mt-3 text-sm text-left pl-5">
           <div 
            > <span 
            onClick={() => handleExpandBtn(node)} className="font-bold cursor-pointer">{isExpand?.[node.comment] ? " - " : " + "}</span> 
            {node.comment} <span>
              <button 
              className="border-1 mx-2 text-[10px] rounded-lg px-4 cursor-pointer" 
              onClick={() => handleAddBtn(node.id)}>Add</button>
              <button 
              className="border-1 rounded-lg text-[10px] cursor-pointer px-4"
              onClick={() => handleDeleteBtn(node.id)}>Delete</button>
            </span>
            {isExpand?.[node.comment] && node.children && <DisplayComment data={node.children} handleAddBtn={handleAddBtn} handleDeleteBtn={handleDeleteBtn} />}
            </div>
          </div>
        })
      }
      
    </div>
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

  const handleAddBtn = (parentId) => {
    
    const newComment = prompt("Type your comment");
    if(newComment === null || newComment.trim() === "") {
      return;
    }

    const updateTree = (list) => {

      return list.map((node, index) => {
        if(node.id === parentId) {
          return {
            ...node,
            children : [
              ...node.children,
              {id : Date.now(), comment : newComment, children : []}
            ]
          }
        }

        if(node.children) {
          return {...node, children : updateTree(node.children)}
        }

        return node;
      })
    }

    setData((prev) => updateTree(prev))
  }

  const handleDeleteBtn = (parentId) => {

    const updateTree = (list) => {
      return list.filter((node, index) => node.id !== parentId).map((node) => {
        if(node.children) {
          return {...node, children : updateTree(node.children)}
        }

        return node;
      })
    }

    setData((prev) => updateTree(prev))
  }

  return (
    <div className="text-center">
      <h1 className="mt-4 text-3xl">Comment Section</h1>

      <div className="w-full">

        <input type="text" 
        placeholder="leave your comment..." 
        className="w-90 mt-10 border-1 p-1 rounded-lg outline-none"
        value={commentMessage}
        onChange={(e) => setCommentMessage(e.target.value)}/>

        <button 
        className="ml-2 border-1 p-1 rounded-lg cursor-pointer"
        onClick={() => handleOnClick()} >send</button>

        <DisplayComment data={data} handleAddBtn={handleAddBtn} handleDeleteBtn={handleDeleteBtn} />

      </div>
    </div>
  )
}

export default App
