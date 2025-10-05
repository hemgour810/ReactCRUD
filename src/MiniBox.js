import React, { useState } from 'react'
// import { useState } from 'react';

const MiniBox = () => {

  const [color, setColor] = useState();

  return (
    <div>MiniBox {color}</div>
  )
}

export default MiniBox


