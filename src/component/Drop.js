import React,{useState} from 'react'

const Drop = () => {

    const [dropped,setDropped] = useState(false);

    const handleDragStart = (e) => {
        e.dataTransfer.setData('text/plain', 'This is a draggable item');
    }

    const handleDragOver = (e) => {
        e.preventDefault(); // Prevent default to allow drop    
    }

    const handleDrop =(e) =>{

        e.preventDefault();
        const data = e.dataTransfer.getData('text/plain');  
        console.log('Dropped data:', data);
        setDropped(true);   
    }

    // react drag and drop coponent
  return (
    <div className='continer mx-auto p-4'>
      {
        !dropped && (
            <div 
            className='bg-blue-500 text-white p-4 rounded cursor-pointer'
            draggable
            onDragStart={handleDragStart}
            >Drag me
            </div>
        )
      }
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className='border-2 border-dashed border-gray-400 p-4 h-64 flex items-center justify-center'
      >
        {dropped ? 'Dropped!' : 'Drop here'}
      </div>
    </div>
  )
}

export default Drop
