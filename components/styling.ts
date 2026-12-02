"use client";

import styled from "styled-components";

export const Main = styled.main`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(pink, lightblue); 
  font-family: Arial, sans-serif;
`;
//card w user details
export const Card = styled.div`
  width: 30%;
  min-width: 260px;
  padding: 5%;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
`;
//profile photo
export const Avatar = styled.img`
  width: 40%;
  border-radius: 50%;
  border: 1px solid hotpink;
`;
//sign in and out button
export const Button = styled.a`
  display: inline-block;
  margin-top: 5%;
  padding: 3% 10%;
  background: hotpink;
  color: white;
  border-radius: 999px;
  text-decoration: none;
  font-weight: bold;
`;