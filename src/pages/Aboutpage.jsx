
import React from 'react'
import { useSearchParams } from 'react-router-dom'

const Aboutpage = () => {
  /**How to Catch or Receive Search Params from C */
  const [searchParams] = useSearchParams()
  console.log(searchParams.get('name'))
  console.log(searchParams.get('age'))
  console.log(searchParams.get('location'))

  return (
    <div>
      <h1>About-Page</h1>
    </div>
  )
}

export default Aboutpage