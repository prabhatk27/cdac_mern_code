const mysql=require('mysql2')
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'db_password',
    database:'inventory'

})

db.connect(err=>{
    if(err){
        console.log('database doesnot connected...')
    }
    else{
        console.log('database connected......')
    }
})

module.exports=db;