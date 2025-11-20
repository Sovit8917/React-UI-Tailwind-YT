import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

function Page1Context(props) {
  return (
    <div className='py-10 h-[90vh]   flex gap-10 items-center px-18'>
      <LeftContent/>
      <RightContent users = {props.users}/>
    </div>
  )
}

export default Page1Context
