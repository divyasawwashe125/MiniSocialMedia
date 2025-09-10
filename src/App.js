// import React from 'react';
import React, { useState, useEffect } from 'react';

// import './App.css';
import './index.css';
import './ProfileForm.css';


//import './AdminDashboard.css';
 import Navbar from './navbar/Home';
  import Login from './navbar/Login';
  import { BrowserRouter, Routes, Route, } from 'react-router-dom';
import SignIn from './navbar/Signin';
import AboutUs from './navbar/Aboutus';
import ProfileForm from './navbar/ProfileForm';
import ContactUs from './navbar/ContactUs';
import AdminDashboard from './navbar/pages/AdminDashboard';
import UserDashboard from './navbar/pages/UserDashboard';
import bg4 from './image/bg4.avif';
//import Signup from './navbar/Signup';








  function App(){
    
  return (
    
  <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navbar />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/profileform" element={<ProfileForm />} />
        <Route path="/Admindashboard" element={<AdminDashboard />} />
        <Route path="/UserDashboard" element={<UserDashboard />} />
        
      </Routes>
  </BrowserRouter>
    
      
      //  <>
      // <Navbar/>
      // <ProfileForm/>
        //  <StudentTable/>
      //  </>
      
    //   <div style={{ padding: '20px' }}>
    //   <h1>React Console & Browser Output Example</h1>
    //   <p>Current count: {count}</p>
    //   <button onClick={() => setCount(count + 1)}>
    //     Increment Count
    //   </button>
    // </div>

    
    
    
    
  );
}

export default App ;

