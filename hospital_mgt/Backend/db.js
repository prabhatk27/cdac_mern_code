const sql=require('mysql2');
const db=sql.createConnection({
    host:'localhost',
    user:'root',
    password:'db_password',
    database:'narayana_hospital'
})

db.connect((err)=>{
    if(err){
        console.log('Database does not connected successfully...')
    }
    else{
        console.log('DB connected successfully...')
    }
})

module.exports=db;
