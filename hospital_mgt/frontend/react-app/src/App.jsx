import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

function App() {
  const [hosp,setHosp]=useState([])
  const [form,setForm]=useState({patient_name:'', address:'', contact_no:'', date_of_visit:'',doctor_name:''});
  const [count, setCount] = useState(0)

  const fetchHosp=async ()=>{
    const hp=await axios.get('http://localhost:5600/get')
    setHosp(hp.data)
    console.log(hp.data)

  }

  useEffect(()=>{
    fetchHosp()

  },[])


//   const handleSubmit= async (e)=>{
//     e.preventDefault();
// try {
  
//     await axios.post('http://localhost:5600/post',form)
//     setForm({patient_name:'', address:'', contact_no:'', date_of_visit:'',doctor_name:''})
//     fetchHosp()

// } catch (err) {
//   console.error(err)
// }

//   }


const handleSubmit= async (e)=>{
  e.preventDefault();
  try {
    if(count){
      await axios.put(`http://localhost:5600/put/${count}`,form)
      alert('updated....')

    }else{
      await axios.post(`http://localhost:5600/post/`,form)
      alert('added')

    }
    setForm({patient_name:'', address:'', contact_no:'', date_of_visit:'',doctor_name:''});
    setCount('')
    fetchHosp()
    
  } catch (err) {
    console.error(err)
  }

}

  const handledelete=async (patient_id)=>{
    try {
      await axios.delete(`http://localhost:5600/delete/${patient_id}`)
      fetchHosp()
    } catch (err) {
      console.error(err)
      
    }

  }

  const handleEdit=async (nhsp)=>{
    try {
      setForm({patient_name:nhsp.patient_name, address:nhsp.address, contact_no:nhsp.contact_no, date_of_visit:nhsp.date_of_visit,doctor_name:nhsp.doctor_name})
      setCount(nhsp.patient_id)

      
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <>
      <div>
        <h1 style={{textAlign:'center'}} >
          Narayana hospital mgt
        </h1>
      </div>
      <hr />
      <br />

      <div>
        
        
        <form onSubmit={handleSubmit} >

        patient_name:<input type="text" value={form.patient_name} onChange={e=>setForm({...form,patient_name:e.target.value})} />
        address: <input type="text" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} />
        contact_no: <input type="text" value={form.contact_no} onChange={e=>setForm({...form,contact_no:e.target.value})} />
        <br />
        <br />
        date_of_visit: <input type="date" value={form.date_of_visit} onChange={e=>setForm({...form,date_of_visit:e.target.value})}/>
        doctor_name: <input type="text" value={form.doctor_name} onChange={e=>setForm({...form,doctor_name:e.target.value})} />
        <br />
        <br />

        <button type="submit" >{ count ? 'update' : 'add' }</button>

        </form>
      </div>
      <br />
      <br />



      <div>
        <table border={'2px solid black'}>
          <thead>
            <tr>
              <th>patient_id</th>
              <th>patient_name</th>
              <th>address</th>
              <th>contact_no</th>
              <th>date_of_visit</th>
              <th>doctor_name</th>
              <th>Actions</th>
              
            </tr>
          </thead>
          <tbody>
            
              { hosp.map((nhsp)=>(
                <tr>
                  <td>{nhsp.patient_id}</td>
                  <td>{nhsp.patient_name}</td>
                  <td>{nhsp.address}</td>
                  <td>{nhsp.contact_no}</td>
                  <td>{nhsp.date_of_visit}</td>
                  <td>{nhsp.doctor_name}</td>
                  <td>
                    <button type='button' onClick={()=>handledelete(nhsp.patient_id)} >Delete</button>
                    <button type='button' onClick={()=>handleEdit(nhsp) } >Edit</button>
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
