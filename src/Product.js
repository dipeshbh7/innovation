import React from 'react'
import { Link } from 'react-router-dom'

export default function Product() {

    let products = [
        {
            name: "Water Stand",
            price: 800,
            image: "https://thelinenhouse.pk/cdn/shop/files/metal-bottle-water-dispenser-stand-for-kitchen-black-2-compartment-3809052_1024x1024.jpg?v=1770309610"
        },
        {
            name: "Mobile Holder",
            price: 336,
            image: "https://i5.walmartimages.com/seo/Desk-Cell-Phone-Stand-Portable-Metal-Mobile-Phone-Stand-Holder-Office-Travel-Phone-Holder_5a84be7c-52e4-4d1f-be8c-5b5d19c119bd.4900d62f77fd643bfecabe96bf66fb64.jpeg"
        },
        {
            name: "Smart Watch Strap",
            price: 67,
            image: "https://thumb.pccomponentes.com/w-530-530/articles/1018/10181394/1133-cool-correa-universal-goma-marino-20mm-para-amazfit-bip-gts-bip-lite-huawei-samsung-cool-oslo-especificaciones.jpg"
        },
        {
            name: "Hot Water Bag",
            price: 350,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKev4Zt_BPglkNJJyV-dJNqN5PdJUJDR-UrvX6ifIjmA&s=10"
        },
        {
            name: "Winter Set",
            price: 2100,
            image: "https://workman.jp/img/goods/15/68253_c1.jpg"
        },
        {
            name: "Hand Grip",
            price: 145,
            image: "https://static.wixstatic.com/media/fcd74e_a7b0d0e77fbd47408814a3c5797ca4f9~mv2.png/v1/fill/w_480%2Ch_480%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/fcd74e_a7b0d0e77fbd47408814a3c5797ca4f9~mv2.png"
        }
    ]

     return (
    // <div style={{height:"100px", width:"100px", border:"2px solid black"}}>
    //     <img src={products.image} style={{heigth:"50%", width:"100%"}} alt="Beauty"></img>
    //     <h1>{products.name}</h1>
    //     <h1>{products.price}</h1>
    //     <h1>{products.description}</h1>
    // </div>
    <div style={{display:"flex", justifyContent:"space-evenly"}}>
        {products.map((product) => (
            <div
            style={{height:"400px", width:"300px", border:"2px solid black"}}
            >
                <img src={product.image} style={{height:"60%", width:"100%"}} />
                <h1>{product.name}</h1>
                <h3>{product.price}</h3>
                <p>{product.description}</p>
                <Link to='/detail-page' state={product} >View Detial</Link>
            </div>
        ))}
    </div>
  );
}