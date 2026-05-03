const mysql=require('mysql2');
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Your_db_password',
    database:'database_name'
})
db.connect(err=>{
    if (err) {
        console.log("Db does'nt connect")
    } else {
        console.log("db connected successfully")
    }
})

module.exports=db
