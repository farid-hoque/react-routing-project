
import React from 'react'
import Friend from '../components/Friend/Friend'
import { users } from '../data/user'

const Homepage = () => {
  return (
    <div>
      <h1>Friend-List</h1>
      <hr />
      <div className="friend_area">
        {users.map((item, index) => <Friend key={index} user={item} />)}
         
     </div>
     
    

    </div>
  )
}

export default Homepage