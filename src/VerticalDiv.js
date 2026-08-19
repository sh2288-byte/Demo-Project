import React from "react";
import './VerticalDiv.css';


const hotels=[{
    name: 'Hotel A',
    image: 'https://media.istockphoto.com/id/119926339/photo/resort-swimming-pool.jpg?s=612x612&w=0&k=20&c=9QtwJC2boq3GFHaeDsKytF4-CavYKQuy1jBD2IRfYKc=', // Replace with actual URL
    description: 'A cozy hotel with beautiful views.',
    charges: '$150 per night'
},{
    name: 'Hotel B',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb3thUa6FbN69TBDM8gg2tj8_wPFGoLY-7fw&s', // Replace with actual URL
    description: 'Luxurious hotel with modern amenities.',
    charges: '$200 per night'
  },
  {
    name: 'Hotel C',
    image: 'https://media.istockphoto.com/id/472899538/photo/downtown-cleveland-hotel-entrance-and-waiting-taxi-cab.jpg?s=612x612&w=0&k=20&c=rz-WSe_6gKfkID6EL9yxCdN_UIMkXUBsr67884j-X9o=', // Replace with actual URL
    description: 'Affordable hotel with great service.',
    charges: '$100 per night'
  }]
const VerticalDiv=()=>{
    return(
        <div className="vertical-div">
            {hotels.map((hotel,index)=>(
                <div key={index} className="hotel-section">
                    <img src={hotel.image} alt="hotel.name" className="hotel-image" />
                    <div className="hotel-info">
                <h3>{hotel.name}</h3>
                <h3>{hotel.description}</h3>
                <h3>{hotel.charges}</h3>
                         </div>
                    </div>
            ))};
        </div>
    )
}
export default VerticalDiv;