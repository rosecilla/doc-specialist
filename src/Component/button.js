import React from 'react'

export default function Button(props) {
  const showAlert = () => {
    alert("Redirecting to registration page...");
  }
  return (
   <button className='btn' onClick={showAlert}>{props.btnText}</button>
  )
}
