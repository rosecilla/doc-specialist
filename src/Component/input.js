import React from 'react'

const input_div = {
  border: '1px solid #80808017',
borderRadius: '3px',
padding: '5px',
display: 'flex'
}
export default function Input({placeholder_text,input_type='text'}) {
  return (
    <div style={input_div}>
      <input type={input_type}  placeholder={placeholder_text} className='input2' />
    </div>
  )
}
