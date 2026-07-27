import React from 'react'
import styled from 'styled-components'
import { useState } from 'react'

export default function ScrollToTop() {
    const [scroll, setScroll] = useState(false);

  return <ToTop scroll={scroll}>

  </ToTop>
}

const ToTop = styled.div``;
