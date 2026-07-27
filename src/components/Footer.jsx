import React from 'react'
import styled from 'styled-components'
import { BsLinkedin, BsFacebook } from 'react-icons/bs'
import { AiFillInstagram } from 'react-icons/ai'

export default function Footer() {
  return <>
    <FooterContainer>
        <span>Copyright &copy: 2025. Todos los derechos reservados</span>
        <ul className='social__links'>
            <li><BsLinkedin/></li>
            <li><BsFacebook/></li>
            <li><AiFillInstagram/></li>
        </ul>
    </FooterContainer>
  </>
}

const FooterContainer = styled.footer`
    display: flex;
    justyfy-content: space-around;
    background-color: #d0d8ff;
    padding: 2.5rem;
    border-radius: 0.5rem;
    gap: 2rem;
    ul{
        display: flex;
        list-style: none;
        gap: 2rem;

        svg{
            font-size: 2rem;
            transition: all 0.3s ease-in-out;
            &:hover{
                color: #8338ec;
                transform: translateY(-5px);
            }
        }
    }
`;