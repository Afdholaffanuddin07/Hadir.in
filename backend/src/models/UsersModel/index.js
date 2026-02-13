const MysqlConnection = require("../../utils/dbconnection");


class UserModel {
    constructor(){
        this.db = new MysqlConnection();
    }

    async getAllUser(){
        await this.db.connect();
        const sql = 'SELECT * FROM users ';

        try{
            console.log('Fetching all users');
            const result = await this.db.query(sql);
            await this.db.close();
            return result;
        }catch(error){
            await this.db.close();
            console.error('Error fetching all users:', error);
            throw error;
        }
    }
}

module.exports = UserModel;