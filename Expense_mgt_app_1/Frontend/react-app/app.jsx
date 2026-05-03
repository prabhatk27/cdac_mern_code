
import React, {useEffect,useState} from "react";
import axios from "axios";

function app(){
    const [expmgt,setExpmgt]=useState([])
    const [amount,setAmount]=useState('');
    const [category,SetCategory]=useState('');
    const [description,setDescription]=useState('');
    const [expensedate,setExpensedate]=useState('');

    const fetchExp=async()=>{
        const res=await axios.get('http://localhost:5500/exp');
        setExpmgt(res.data);
    };
    useEffect(()=>{
        fetchExp();
    },[]);

    const handleDelete =async()=>{
        await axios.delete('http://localhost:5500/expdelete/${id}')
    }


    return(
        <div>

        <form action="">
          Amount: 
           <input type="text" placeholder="Enter expense amount" />
           Category: 
           <input type="text" placeholder="Enter category"/>
           description:
           <input type="text" placeholder="enter description" />
           expense date:
           <input type="date" />

           <button type="submit" onSubmit={ alert("Data entered.....")}>Add expenses</button>
           <button type="button">Edit Expense</button>
           <button type="button">Delete Expense</button>
           <button type="button" >Show Expenses</button>
           
        </form>

        </div>
        
        
    )
}