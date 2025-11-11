import React from 'react'

const Title = ({text1,text2}) => {
  return (
    <div className="flex text-ceter sm:flex-row gap-2 text-base">
        <div className="text-gray-700">{text1}</div>
        <div className="text-black">{text2}</div>
    </div>
  )
}

export default Title;