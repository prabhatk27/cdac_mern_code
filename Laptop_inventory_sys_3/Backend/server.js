const express=require('express')
const app = express()
app.use(express.json())

const cors=require('cors');
app.use(cors())

 

const getdetail='select * from laptop_inventory'
const postdetail='INSERT INTO laptop_inventory (brand_name, model_name, serial_no, peripherals) VALUES (?,?,?,?)';
const update='update laptop_inventory set brand_name=?, model_name=?, serial_no=?, peripherals=?  where id=?'
const dele='delete from laptop_inventory where id=? '

const getdetailbyid='select * from laptop_inventory where id=?'

app.get('/get',(req,res)=>{
    db.query(getdetail,(err,result)=>{
        if(err){
            res.json({error:err})
        }
        else{
            res.json(result)
        }
    })

})

// app.get('/getbyid/:id',(req,res)=>{
//     const {id}=req.params;
//     db.query(getdetailbyid,[id],(err,result)=>{
//         if(err){
//             res.json({error:err})
            
//         }
//         else{
//             res.json(result)
//         }
//     })
// })

app.post('/post',(req,res)=>{
    const {brand_name, model_name, serial_no, peripherals}=req.body;
    db.query(postdetail,[brand_name, model_name, serial_no, peripherals],(err,result)=>{
        if (err) {
            res.json({error:err})
            console.log(err)
        } else {
            res.json({message:'laptop details has been entered.....'})
            
        }
    })

})

app.put('/put/:id',(req,res)=>{
    const {id}=req.params;
    const {brand_name, model_name, serial_no, peripherals}=req.body;
    db.query(update,[brand_name, model_name, serial_no, peripherals,id],(err,result)=>{
        if (err) {
            res.json({error:err})
        } else {
            res.json({message:"laptop details edited......."})
        }
    })

})

app.delete('/delete/:id',(req,res)=>{
    const {id}=req.params
    db.query(dele,[id],(err,result)=>{
        if (err) {
            res.json({error:err})
        } else {
            res.json({message:"laptop details deleted......."})
            
        }
    })

})


const db=require('./db');

app.listen(5500,()=>{
    console.log(`server is running on http://localhost:5500`)
})

//   {
//     "id": 1,
//     "brand_name": "Dell",
//     "model_name": "Inspiron 15 3520",
//     "serial_no": "DELLX3520SN001",
//     "peripherals": "Mouse, Keyboard, Charger"
//   }