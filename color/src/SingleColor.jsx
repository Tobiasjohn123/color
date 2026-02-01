import React, { useState, useEffect } from 'react'
// import rgbToHex from './utils'

const SingleColor = ({col}) => {
  return(
    <>
    
<div style={{backgroundColor: col, height: '100px', width: '100px'}}>
  {col}
</div>
    </>
  ) 
}

export default SingleColor
