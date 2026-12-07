import React from 'react'

const Card = (props) => {

    console.log(props.age,props.user)

  return (
        <div className="Card">
        <img src={props.img} alt="" />  
        <h1>{props.user}, {props.age}</h1>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Dolorum?</p>
        <button>View Profile </button>
      </div>
  )
}

export default Card
