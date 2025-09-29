import { useState } from 'react'
import './App.css'
import profilePic from "./assets/03e5e5bf-ba27-427d-b371-e905006c86ac.jpg";

function Avatar({ src, alt }) {
  return <img src={src} alt={alt} />;
}

function Header(){
  return (
  <h1>Biodata Saya</h1>
  )
}

function UserInfo({ username, age, isActive, mapel, component}){
  return (
  <div>
    <p><strong>Nama : {username}</strong></p>
    <p><strong>Usia : {age}</strong></p>
    <p><strong>Siswa Aktif : {isActive ? "Aktif" : "Nonaktif"}</strong></p>
    <p><strong>Mapel : {mapel.join(", ")}</strong></p>
    {component}
  </div>
  )
}

function App() {
 return (
  <div>
    <Header/>
    <Avatar src={profilePic} alt="Profile Picture" />
   <UserInfo
   username="Muhammad Alfarado Pradipa Putra Atalla Fajri"
   age={18}
   isActive={true}
   mapel={["Web Dev", "PKN", "IPAS"]}
   />
  </div>
 );
}

export default App
