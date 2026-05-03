const express=require('express');
const app=express();
app.use(express.json());

const cors=require('cors');
app.use(cors());

const db=require('./db');

const getdetails='select * from outpatient_info '
const putdetails='INSERT INTO outpatient_info (patient_name, address, contact_no, date_of_visit,doctor_name) VALUES (?,?,?,?,?)'
const putbyid='update outpatient_info set patient_name=?, address=?, contact_no=?, date_of_visit=?,doctor_name=? where patient_id =? '
const deldetails='delete from outpatient_info where patient_id=?'

const getdetailsbyid='select * from outpatient_info where patient_id=? '

app.get('/get',(req,res)=>{
   // res.send("hi prabhat");
    db.query(getdetails,(err,result)=>{
        if(err){
            res.json({error:err})
        }
        else{
            res.json(result);
        }
    })
    
})

app.post('/post',(req,res)=>{
   const {patient_name, address, contact_no, date_of_visit,doctor_name}=req.body;
    db.query(putdetails,[patient_name, address, contact_no, date_of_visit,doctor_name],(err,result)=>{if(err)
    {
        res.json({error:err})

    }else{
        res.json({Message:"Patient added Successfully..."})
    }

    })

})
app.get('/getbyid/:patient_id',(req,res)=>{
    const{patient_id}=req.params;
    db.query(getdetailsbyid,[patient_id],(err,result)=>{
        if (err) {
            res.json({error:err})
        } else {
            res.json(result)
        }

    })

})

app.put('/put/:patient_id',(req,res)=>{
const { patient_id }=req.params;
const {patient_name, address, contact_no, date_of_visit,doctor_name}=req.body;
db.query(putbyid,[patient_name, address, contact_no, date_of_visit,doctor_name,patient_id],(err,result)=>{ 
    if (err) {
        res.json({error:err})
    } else {
        res.json({message:`patient id ${patient_id} updated......`})
    }
    
})
})

app.delete('/delete/:patient_id',(req,res)=>{
    const {patient_id}=req.params;
    db.query(deldetails,[patient_id],(err,result)=>{
        if(err){
            res.json({error:err})
        }
        else{
            res.json({message:`patient id ${patient_id} has been deleted..`})
        }
    })
    

})


app.listen(5600,()=>{
    console.log("Server is available at 'http://localhost:5600' ")
})














// {
//     "patient_name": "Vikram Singh",
//     "address": "JP Nagar, Bangalore",
//     "contact_no": "9988776655",
//     "date_of_visit": "2025-03-01T18:30:00.000Z",
//     "doctor_name": "Dr. Sana Mirza"
// }