import { useState,usEffect, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
  const [count, setCount] = useState(0)
  const [lapt,setLapt]=useState([])
  const [form,setForm]=useState({brand_name:'', model_name:'', serial_no:'', peripherals:''})

  const fetchlapt=async ()=>{
    const lp=await axios.get('http://localhost:5500/get')
    setLapt(lp.data)
    console.log(lp.data)
  }

  useEffect(()=>{
    fetchlapt()
  },[])

// const handleSubmit =async (e)=>{
//     e.preventDefault();
//     try {
//       await axios.post('http://localhost:5500/post',form)
//       alert('data added.....')
//       setForm({brand_name:'', model_name:'', serial_no:'', peripherals:''})
//       fetchlapt()

//     } catch (err) {
//       console.error(err)
      
//     }

//   }

const handleSubmit=async(e)=>{
e.preventDefault()
try {
  if(count){
    await axios.put(`http://localhost:5500/put/${count}`,form)
    alert('Details updated....')
  }else{
    await axios.post(`http://localhost:5500/post`,form)
    alert('added successfully...')

  }
  setForm({brand_name:'', model_name:'', serial_no:'', peripherals:''})
  setCount('')
  fetchlapt()
  
} catch (err) {
  console.error(err)
}
}


  const handleDelete= async (id)=> {
    try {
      await axios.delete(`http://localhost:5500/delete/${id}`)
    fetchlapt()
    } catch (err) {
      console.error(err)
    }
    
  }

  const handleEdit=async (laptop)=>{
    try {
     setForm({brand_name:laptop.brand_name, model_name:laptop.model_name, serial_no:laptop.serial_no, peripherals:laptop.peripherals}) 
     setCount(laptop.id)

      
    } catch (err) {
      console.log()
    }
  }



  

  return (
    <>
      <div>
        <h1>Laptop inventory Management</h1>
      </div>
      
      <hr />
      <br />

        <div>
        <form onSubmit={handleSubmit}  >
        <b>Brand Name:</b> <input type="text" value={form.brand_name} onChange={e=>setForm({...form,brand_name:e.target.value})}  style={{padding:'6px',width:'250px',border:'3px solid purple'}}/>
        <br />
        <br />
        <b>Model name: </b> <input type="text" value={form.model_name} onChange={e=>setForm({...form,model_name:e.target.value})}    style={{padding:'6px',width:'250px',border:'2px solid purple'}}/> 
        <br />
        <br />
        
       <b>Serial no: </b> <input type="text" value={form.serial_no} onChange={e=>setForm({...form,serial_no:e.target.value})}   style={{padding:'6px',width:'250px',border:'2px solid purple'}} />

        

        <br />
        <br />
        <b>
        Peripherals:</b> <input type="text" value={form.peripherals} onChange={e=>setForm({...form,peripherals:e.target.value})} style={{padding:'6px',width:'250px',border:'2px solid purple'}} />
        <br />
        <br />
        
        <button type='submit' >{count ? 'update' : 'Add' } </button>
        </form>
      </div>
      <hr />
      <br />


      <div>
        <h3>Laptop Details</h3>
        <table border={'2px solid black'}  style={{ borderCollapse: 'collapse', borderColor: 'black'}}> 
          
          <thead>
            <tr>
              <th>id</th>
              <th>brand_name</th>
              <th>model_name</th>
              <th>serial_no</th>
              <th>peripherals</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
            lapt.map((laptop)=>(
              <tr key = {laptop.id}>
                <td>{laptop.id}</td>
                <td>{laptop.brand_name}</td>
                <td>{laptop.model_name}</td>
                <td>{laptop.serial_no}</td>
                <td>{laptop.peripherals}</td>
                 <td>
                  &nbsp;
                  <button type='button' onClick={()=>{handleDelete(laptop.id)}}  style={{backgroundColor:'aqua'}}> Delete</button> &nbsp; 
                
                
                  <button type='button' onClick={()=>{handleEdit(laptop)}} style={{backgroundColor:'yellow',color:'blue'}} >Edit</button>  &nbsp;
                </td>

              </tr>

            ))}
          </tbody>
        </table>

      </div>
    </>
  )
}

export default App
