import {Sequelize,DataTypes} from "sequelize"

const sequelize = new Sequelize("itrend","root","admin",{
    host:"localhost",
    dialect:"mysql"
})

sequelize.authenticate().then(
    ()=>{
        console.log(`connection success with code`)
    }
).catch(
    err=>{
        console.log(`connection error with ${err}`)
    }
)
// sequelize.close()
export default sequelize;