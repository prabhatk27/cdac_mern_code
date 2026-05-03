const express = require('express');
const app=express();

const cors=require('cors');
app.use(cors())
app.use(express.json())
const db=require('./database')

// app.get('/',(req,res)=>{
//     res.send("hi i am from browser side..")
// })

const createexp="insert into expenses (amount,category,description) values(?,?,?)"
const getallexp="select * from expenses"
const getexpbyid="select * from expenses where id=?"
const updateexp="update expenses set amount=?,category=?,description=? where id =?"
const deletebyid="delete  from expenses where id=?"
app.post('/exp',(req,res)=>{
    const {amount,category,description} =req.body
    db.query(createexp,[amount,category,description],(err,result)=>{
        if (err) {
            res.json({error:err.message})
            console.log(err.message)
        } else {
            res.json({message:"exp has been added"})
        }
    })}
    )

    app.get('/getexp',(req,res)=>{
        db.query(getallexp,(err,result)=>{
            if (err) {
                res.json({error:err})
                
            } else {
                res.json(result)
            }
        })
    })

    app.get('/getbyid/:id',(req,res)=>{
        const { id }=req.params
        db.query(getexpbyid,[id],(err,result)=>{
            if (err) {
                res.json({error:err.message})
            } else {
                res.json(result)
            }
        })
    })

    app.put('/updateexp/:id',(req,res)=>{
        const {id}=req.params
        const {amount,category,description}=req.body
        db.query(updateexp,[amount,category,description,id],(err,result)=>{
            if (err) {
               res.json({error:err}) 
            } else {
                res.json({message:`exp id ${id} has been updated`})
                
            }
        })
    })

    app.delete('/expdelete/:id',(req,res)=>{
        const {id}=req.params
        db.query(deletebyid,[id],(err,result)=>{
            if (err) {
                res.json({error:err.message})
                
            } else {
                res.json({message:`exp id ${id} deleted `})
            }
        })
    })






app.listen(5500,()=>{
    console.log(`server is started on http://localhost:5500`)

})


// {
  
//   "amount":75.28,
//   "category":"qwertykeyboard",
//   "description":"asdf",
//   "expense_date":"2025-08-08"
// }