import React from 'react'

const Home = () => {
  return (
    <>
        
    <nav class="navbar">
        <div class="brand">Ewebsite</div>
       <ul class="nav-links">
         <li><a href="#">Home</a></li>
         <li><a href="#">About Us</a></li>
         <li><a href="#">Contact</a></li>
         <li><a href="#">Cart</a></li>
       </ul>
    </nav>
    
     <article className="article">
              <div className='image'></div>
             {/* <h1>With private messaging and calling, you can be yourself, <br></br>speak freely and feel close to the most important people in your life no matter where they are.</h1> */}
          
     </article>
            
    </> 
  )
}

export default Home