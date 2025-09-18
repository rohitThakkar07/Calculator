import React from 'react'

const Display = ({value}) => {
  return <input type="text" id="display"  placeholder="00" value={value} disabled/>
}

export default Display