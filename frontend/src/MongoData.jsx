import {useState} from 'react'
import axios from 'axios'
import {Button} from "@mui/material";
const MongoData=()=>{
const[name,setName]=useState({name:'',email:"",pass:""})
const handleChange=(e)=>{
    setName({...name,[e.target.name]:e.target.value})
}
const addItem=()=>{
    axios.post('http://localhost:5000/add',{name})
}
return(
    <>
   name <name onChange={handleChange} name="name"/>
email <email onChange={handleChange} email="email"/>
password <password onChange={handleChange} password="password"/>
    <Button variant={"outlined"}onClick={addItem}>POST</Button>
    </>
)
}
export default MongoData