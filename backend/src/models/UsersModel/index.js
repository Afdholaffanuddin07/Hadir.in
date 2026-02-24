const MysqlConnection = require("../../utils/dbconnection");


class UserModel {
    constructor(){
        this.db = new MysqlConnection();
    }

    async getAllUser(){
        await this.db.connect();
        const sql = 'SELECT * FROM hdn_users ';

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
    async createUser(inputParams){
        await this.db.connect();
        const sql =`
        INSERT INTO hdn_users (id, name, password, is_active) VALUES (?,?,?,?)
        `;
        const params = [
            inputParams.id,
            inputParams.name,
            inputParams.password,
            inputParams.is_active
        ]
        try {
            const result = await this.db.query(sql, params);
            await this.db.close();
            return result
        } catch (error) {
            await this.db.close();
            throw error;
        }
    }
    async deleteUser(inputParams){
        await this.db.connect();
        const sql =`
        DELETE FROM hdn_users where id = ?
        `;
        const params = [
            inputParams.id
        ]
        try {
            const result = await this.db.query(sql, params);
            await this.db.close();
            return result
        } catch (error) {
            await this.db.close();
            throw error;
        }
    }
}

module.exports = UserModel;