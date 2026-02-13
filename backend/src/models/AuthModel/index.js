const MysqlConnection = require("../../utils/dbconnection");


class AuthModel {
    constructor(){
        this.db = new MysqlConnection();
    }

    async Login(){
        await this.db.connect();
        const sql = 'SELECT * FROM users WHERE group_id != $1';
        const params = ['superadmin'];

        try{
            console.log('Fetching all users');
            const result = await this.db.query(sql,params);
            await this.db.close();
            return result;
        }catch(error){
            await this.db.close();
            console.error('Error fetching all users:', error);
            throw error;
        }
    }
    async findUserLogin(name,password){
        await this.db.connect();
        const sql = 'SELECT * FROM users WHERE name = ? and password = ?';

        const params = [name, password];
        
        try {
            const result = await this.db.query(sql,params);
            await this.db.close();
            return result;
        } catch (error) {
            await this.db.close();
            throw error;
        }
    }
}

module.exports = AuthModel;