import React from 'react'
import { Link } from 'react-router-dom'
import { users } from '../data/users';

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      {
        users.map((individualUser)=>(
          <UserCard key={individualUser.id} user={individualUser}/>
        ))
      }
      <img src={user.image} alt={user.name} />
      <h3>{user.name}</h3>
      <p>{user.role}</p>
      <Link to={`/users/${user.id}`}>
        <button className="btn">View Details</button>
      </Link>
    </div>
  );
};

export default UserCard;