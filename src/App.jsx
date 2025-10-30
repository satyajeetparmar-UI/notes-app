import React, { useState } from 'react'


const App = () => {
  
  const [title, setTitle] = useState('')

  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task];

    copyTask.push({ title, details })
    
    setTask(copyTask);
    

    setTitle('') // Heading input ki value blank ho jayegi after form submit
    setDetails('') // Details input ki value blank ho jayegi after form submit
  }

  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    
    setTask(copyTask)
    
  }
  
  return (
    <>
      <div className='min-h-screen w-full bg-black text-white lg:flex gap-5'>
        <form
          onSubmit={(e) => {
            submitHandler(e)
          }}
          className='flex flex-col lg:w-1/2 gap-5 p-5'>
          <h2 className='text-3xl font-bold'>Add Notes</h2>
          <input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            className='border-2 border-white rounded p-3 text-lg outline-0'
            type="text"
            placeholder="Enter heading"
          />
          <textarea
            value={details}
            onChange={(e) => {
              setDetails(e.target.value)
            }}
            className='border-2 border-white rounded p-3 text-lg outline-0'
            id="addTask"
            placeholder="Enter your task">
            
          </textarea>
          <button
            className='bg-white active:scale-95 text-black p-3 rounded text-lg'>
            Add Task
          </button>
        </form>

        <div className='lg:w-1/2 p-5 lg:border-l-2 border-l-white'>
          <h2 className='text-3xl font-bold'>Recent Notes</h2>
          <div className='gap-5 flex flex-wrap mt-5'>

            {task.map(
              function (elem, idx) {
                return <div key={idx} className="rounded overflow-hidden h-52 w-48 text-black py-6 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover bg-top flex flex-col justify-between">
                  
                  <div>
                    <h3 className='text-lg font-bold leading-normal'>{elem.title}</h3>
                    <p className='text-gray-700 text-sm'>{elem.details}</p>
                  </div>
                  <button onClick={()=>{deleteNote(idx)}} className='bg-red-400 rounded text-sm p-1 hover:bg-red-500 active:scale-95 text-white cursor-pointer'>Delete</button>
                </div>
              })
            }
          </div>
        </div>
      </div>
    </>
  )
}

export default App
