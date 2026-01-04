
import React from 'react'
import { Link } from 'react-router-dom'

const Friend = (props) => {
  // console.log(props.user.skill)
  return (
    <div className="friend-area">
      {/* Friend-item was one  component  */}
      <div className="friend-item">
        <img src={props.user.photo} alt="" />
        <div className="details">
          <h3><Link to={`/profile/${props.user.username}`}>{props.user.username}</Link></h3>
          <p>{props.user.skill}</p>

        </div>
      </div>

    </div>
  )
}

export default Friend
/*- UI te picture asbe then amara sei UI er freind er upor click korbo and amra shate shatei profile page a chole jabo 
- now amader kaz hobe profilejsx page a 
-link to te dynamic value new hoyse tai template literature use hoyse
*/