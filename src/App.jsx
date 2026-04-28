import { useState,useCallback, useMemo,memo } from 'react'
import MemoizedChild from './Child'

function App() {
  const [count, setCount] = useState(0)

  const handleClick = useCallback(() => {
    setCount(prev => prev + 1)
  },[])

  return (
    <>
<MemoizedChild  onClick={handleClick} />
    <span>Count is : {count}</span>
    <AnotherChild />
    </>
  )
}


function AnotherChild () {
  console.log('Another Child rendered')

  const heavyCalculation = useMemo(() => {
    console.log('Heavy Calculation...')
    let result = 0
    for(let i = 0; i < 1e9; i++){
      result += i
    }
    console.log(result)
    return result
  }, [])

  return (
    <>
      <span>Another Child: {heavyCalculation}</span>
    </>
  )
}
// const MemoizedAnotherChild = memo(AnotherChild);  

export default App


