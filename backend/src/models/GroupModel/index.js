const MysqlConnection = require("../../utils/dbconnection");

class GroupModel{
    constructor(){
        this.db = new MysqlConnection();
    }   

    async getGroupAll(){
        await this.db.connect();
        const sql = 'select * from hdn_group where is_active = 1';

        try {
            console.log("ini semua group");
            const result = await this.db.query(sql);
            await this.db.close();
            return result;
        } catch (error) {
            console.log("gagal execute query group all");
            await this.db.close();
            throw error;
        }
    }

    async createGroup(inputParams){
        await this.db.connect();
        const sql = 'INSERT INTO hdn_group(name, menu, is_active) VALUES (?,?,?)';
        const params = [
            inputParams.name,
            inputParams.menu,
            inputParams.is_active
        ];

        try {
            console.log("add group");
            const result = await this.db.query(sql,params);
            await this.db.close();
        } catch (error) {
            console.log("gagal query add group");
            await this.db.close();
            throw error;
        }
    }    


}
module.exports = GroupModel;