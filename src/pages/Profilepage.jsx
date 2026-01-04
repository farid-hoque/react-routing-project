
import React from 'react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { users } from '../data/user'
import { useEffect } from 'react'

const Profilepage = () => {
    // const { username,location} = useParams()

    const { username } = useParams()
    // console.log(username)
    const [profilepage, setProfile] = useState({});


    const getprofileUser = () => {
        const profileUserData = users.find((data) => data.username == username);
        setProfile(profileUserData);
    }

    useEffect(() => {
        getprofileUser()
        console.log(profilepage)
    }, [username])

    return (
        <div className="user_profile">
            <div className="cover_photo">
                <img src={profilepage.amarPhoto} alt="" />
            </div>
            <div className="user_photo_info">
                <img src={profilepage.photo} alt="" />
                <h2> {profilepage.username} </h2>
                <p>{profilepage.skill}</p>
                <Link to="/">Back</Link>
            </div>
        </div>
    )
}

export default Profilepage
/** team router er pore jar user name tar profile show korabo like locahost:5173/team/username 
 * ekhane username k bola hoy params or parameter
 * ami jodi username params hisabe pathai tahole amak username ta ekhan tehke dorte hobe
 * profile er jonno amra 2ta image nite pari ekta cover-photo and tar-vitor r ekta user er photo
 */