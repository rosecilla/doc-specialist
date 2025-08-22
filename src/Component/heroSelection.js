import React from 'react'

const span_liste_style= {
  fontWeight: '300',
fontSize: 'smaller',
marginRight: '6px'
}

const h1_style = {
    fontSize: '2.7rem'
}

const span_lite_2 ={
  fontWeight: '300',
fontSize: 'smaller',
marginRight: '1px',
marginLeft: '8px'
}
export default function heroSelection(props) {
  return (
   <div className='herosec' style={{lineHeight: '18px'}}>
      <h1 className='text' style={h1_style}>
        Book <span style={span_liste_style}>your</span>
        <p>appointment</p> online
        <span style={span_lite_2}>with</span> Visito
      </h1>
    </div>
  )
}
