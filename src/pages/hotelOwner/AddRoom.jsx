import React, { useState } from 'react'
import { assets } from '../../assets/assets'
import Title from '../../components/Title'

const AddRoom = () => {
    const [images, setImages] = useState({
        1: null,
        2: null,
        3: null,
        4: null,
    })
    const [input , setInput] = useState({
        roomType: '',
        pricePerNight: 0,
        amenities : {
            'free Wifi': false,
            'free breakfast' : false,
            'room service': false,
            'mountain view': false,
            'pool access': false
        }
    })
  return (
    <form>
        <Title align='left' font='outline' title='Add Room' subTitle='fill the details carefully and accurate details pricing and amenties to enchances the user booking experience' ></Title>
         {/* upload area for image  */}
         <p className='text-gray-800 mt-10'>Images</p>
         <div className='grid grid-cols-2 sm:flex gap-4 my-2 flex-wrap'>
             {Object.keys(images).map((key)=>(
                 <label htmlFor={`roomImage${key}`} key={key}>
                     <img className='max-h-13 cursor-pointer opacity-80'
                     src={images[key] ? URL.createObjectURL(images[key]) : assets.uploadArea} alt="" />
                     <input onChange={e => setImages({...images,[key]:e.target.files[0]})}
                     type="file"  accept='image/*' id={`roomImage${key}`} hidden  />
                 </label>
             ))}
         </div>

         <div className='w-full flex max-sm:flex-col smgap-4 mt-4'>
             <div className='flex-1 max-w-48'>
                 <p className='text-gray-800 mt-4'>Room Type   </p>
                     <select value={input.roomType} onChange={e=> setInput({...input, roomType: e.target.value})}
                      className='border opacity-70 border-gray-300 mt-1 rounded p-2 w-full' >
                          <option value="">select room type</option>
                          <option value="Single Bed">Single Bed</option>
                          <option value="Double Bed">Double Bed</option>
                          <option value="Luxury Room">Luxury Room</option>
                          <option value="Family Room">Family Room</option>
                      </select>
             </div>
             <div>
                 <p className='mt-4 text-gray-800'>Price <span className='text-xs'>/night</span></p>
                 <input type="number" placeholder='0' className=' border border-gray-300 mt-1 rounded p-2 w-24'
                 value={input.pricePerNight} onChange={e=> setInput({...input, pricePerNight: e.target.value})} />
             </div>
         </div>

         <p className='text-gray-800 mt-4'>Amenities</p>
         <div className='flex flex-col flex-wrap mt-1'>
                {Object.keys(input.amenities).map((amenity, index)=>(
                    <div key={index}>
                        <input type="checkbox"  id={`amenities${index+1}`} checked={input.amenities[amenity]} 
                        onChange={()=>setInput({...input, amenities: {...input.amenities, [amenity]:  !input.amenities[amenity]}})}/>
                        <label htmlFor={`amenities${index+1}`}> {amenity}</label>
                    </div>
                ))}
         </div>
         <button className='bg-primary text-white px-8 py-2  rounded mt-8 cursor-pointer'>
             Add Room
         </button>
      
    </form>
  )
}

export default AddRoom
