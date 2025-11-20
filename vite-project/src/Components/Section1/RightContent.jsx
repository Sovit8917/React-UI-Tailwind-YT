import React from 'react'
import RightCard from './RightCard'

function RightContent(props) {
  console.log(props);
  
  return (
    <div id='right' className='h-full overflow-x-auto flex flex-nowrap gap-12 w-2/3 p-6'>
    {props.users.map(function(elem,idx){
      return <RightCard key={idx} color={elem.color} id= {idx} img ={elem.img} tag = {elem.tag} />
    })}
    </div>
  )
}

export default RightContent
