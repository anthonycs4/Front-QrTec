import React from 'react'

const BRANDS = [
  'Apple','Samsung','Xiaomi','Honor','HP','Lenovo','Dell',
  'Asus','Acer','Motorola','Sony','JBL','Anker','Huawei','Logitech'
]

export default function BrandMarquee(){
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...BRANDS, ...BRANDS].map((b, i)=>(
          <span key={i}>• {b}</span>
        ))}
      </div>
    </div>
  )
}
