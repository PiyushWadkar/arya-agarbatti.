import { forwardRef } from 'react'

/* A real CSS 3D carton: front/back artwork from the supplied box images, painted sides in the fragrance colour. */
const Box3D = forwardRef(function Box3D({ product, height = '380px', className = '' }, innerRef) {
  return (
    <div className={`box3d ${className}`} style={{ '--h': height, '--c': product.color }}>
      <div className="box3d-inner" ref={innerRef}>
        <div className="face f-front"><img src={product.box} alt={`${product.name} incense box`} draggable="false" /></div>
        <div className="face f-back"><img src={product.back} alt="" draggable="false" /></div>
        <div className="face f-side f-right" />
        <div className="face f-side f-left" />
        <div className="face f-side f-top" />
        <div className="face f-side f-bottom" />
      </div>
      <div className="box3d-shadow" />
    </div>
  )
})

export default Box3D
