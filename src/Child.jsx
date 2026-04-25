import React, { memo } from 'react'

const Child = ({ onClick }) => {
    console.log('Child rendered')
  return (
   <button onClick={onClick}>Click me</button>
  )
}
const MemoizedChild = memo(Child);

export default MemoizedChild;