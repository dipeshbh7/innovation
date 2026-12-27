import React from 'react'

export default function SelectedProduct({product,ClosedPopup}) {
  return (
    <div>
        <h1>{product.name}</h1>
        <img src={product.image} style={{height:"100px"}} alt={product.name} />
        <button onClick={ClosedPopup}>Close</button>
    </div>
  )
}