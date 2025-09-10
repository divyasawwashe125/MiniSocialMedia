import React from 'react'

const Propss = (props) => {
  const name= props.name;
  const prise= props.prise;
  const img= props.img;
  return (
    <div className='demo'>
      
      <img src={img} alt='fan'/>
      <p>
       {name}</p>
      
      
      
    </div>
  );
}

export default Propss;
