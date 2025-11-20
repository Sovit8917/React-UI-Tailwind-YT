import React from 'react'
import { MoveRight } from "lucide-react";

function RightCardContent(props) {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
            <h2
              className="bg-white 
            rounded-full
            h-10
            w-10
            flex
            justify-center
            items-center
            text-2xl
            font-semibold"
            >
              {props.id+1}
            </h2>
            <div>
              <p
                className="
              text-lg
              leading-normal
              text-white
              mb-14
              text-shadow-2xs"
              >
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. At, quos
                perferendis error ad nulla officiis.
              </p>
              <div className="flex items-center justify-between mt-4">
                <button style={{backgroundColor:props.color}}
                  className="
               
               text-white
               font-medium
               px-8
               py-3
               rounded-full
               text-base"
                >
                  {props.tag}
                </button>
                <button style={{backgroundColor:props.color}}
                  className="
               
               text-white
               font-medium
               px-5
               py-3
               rounded-full
               text-base"
                >
                  <MoveRight className=" " />
                </button>
              </div>
            </div>
          </div>
  )
}

export default RightCardContent
