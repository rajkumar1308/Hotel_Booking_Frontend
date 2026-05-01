 import React from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Footer from './components/Footer';
import HotelReg from './components/HotelReg';
import Navbar from './components/Navbar'
import AllRooms from './pages/AllRooms';
import Home from './pages/Home';
import AddRoom from './pages/hotelOwner/AddRoom';
import Dashboard from './pages/hotelOwner/Dashboard';
import Layout from './pages/hotelOwner/Layout';
import ListRoom from './pages/hotelOwner/ListRoom';
import MyBooking from './pages/MyBooking';
import RoomDetails from './pages/RoomDetails';
 
 const App = () => {

  const isOwnerPath = useLocation().pathname.includes("Owner");


   return (
     <div>
      { !isOwnerPath && <Navbar/> }
      { false &&  <HotelReg /> }

      <div className='min-h-[70vh]'>
        <Routes>
          <Route path='/' element={<Home></Home>}/> 
          <Route path='/rooms' element={<AllRooms></AllRooms>}/> 
          <Route path='/rooms/:id' element={<RoomDetails></RoomDetails>}/> 
          <Route path='/my-booking' element={<MyBooking></MyBooking>}/>
          <Route path='/owner' element={<Layout></Layout>}> 
            <Route index element={<Dashboard></Dashboard>} ></Route>
            <Route path='add-room' element={<AddRoom></AddRoom>} ></Route>
            <Route path='list-room' element={<ListRoom></ListRoom>} ></Route>
          </Route> 
            
        </Routes>
      </div>
      <Footer></Footer>
     </div>
   )
 }
 
 export default App
 