import { useState,useEffect } from 'react'

import './App.css'
import axios from 'axios'

function App() {
 
  const [exp,setexp]=useState([])
  const [editingId, setEditingId] = useState(null)
  const[formexp,setformexp]=useState({amount:'',category:'',description:''})

  const fetchExp= async ()=>{
    const ed= await axios.get('http://localhost:5500/getexp')
    setexp(ed.data)
    console.log(ed.data)
  }

  useEffect(()=>{
    fetchExp()
  },[])


  const handleSubmit=async (e)=>{
    e.preventDefault()
    try {

      if (editingId) {
        await axios.put(`http://localhost:5500/updateexp/${editingId}`,formexp)
        alert("Expenses updated")
      } else {
        await axios.post(`http://localhost:5500/exp`,formexp)
        alert('expenses added')
      }

      setformexp({amount:'',category:'',description:''})
      setEditingId(null)
      fetchExp()
      
    } catch (err) {
      console.error(err)
    }

  }
  const handleDelete=async (id)=>{
    try {
      await axios.delete(`http://localhost:5500/expdelete/${id}`)
      fetchExp()
    } catch (err) {
      console.error("Delete error")
    }
  }


  const handleEdit=(expe)=>{
    setformexp({amount:expe.amount,category:expe.category,description:expe.description});
    setEditingId(expe.id);
  }


  return (
    <>
      <div>
       
        <h1>Expense Management System</h1>
      </div>

       <div >

        <form onSubmit={handleSubmit}>
          Amount: 
           <input type="text" placeholder="Enter expense amount" value={formexp.amount} onChange={e=> setformexp({...formexp,amount:e.target.value})} />
           Category: 
           <input type="text" placeholder="Enter category" value={formexp.category} onChange={e=>setformexp({...formexp,category:e.target.value})}  />
           description:
           <input type="text" placeholder="enter description" value={formexp.description} onChange={e=>setformexp({...formexp,description:e.target.value})} />
           {/* expense date:
           <input type="date" /> */}
<br />
<br />
           <button type="submit"  >{editingId ? 'Update' : 'Add'}</button>
           
           
        </form>
        <br />
        <br />

        </div>


        <div>
          <table border={'2px solid blue'}>
            <thead>
              <tr>
                <th>Id</th>
                <th>Amount</th>
                <th>Category</th>
                <th>description</th>
                <th>Actions</th>
              </tr>            
            </thead>
            <tbody >
              {exp.map((expe)=>(
               <tr>
                <td>{expe.id} </td>
                <td>{expe.amount}</td>
                <td>{expe.category}</td>
                <td>{expe.description}</td>
                <td>
                  <button type="button" style={{backgroundColor:'blue',color:'white'}} onClick={()=>handleEdit(expe)}>Edit Expense</button>&nbsp; 

                  <button type="button" style={{color:'red'}} onClick={()=>handleDelete(expe.id)}>Delete Expense</button>
                </td>
                </tr>
                )
               
              )}
              {/* <tr>
                <td>prabht</td>
                <td>dzc</td>
                <td>asdfghk</td>
              </tr> */}

            </tbody>
          </table>
        </div>
       

      
    </>
  )
}

export default App
