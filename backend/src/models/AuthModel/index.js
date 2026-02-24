const MysqlConnection = require("../../utils/dbconnection");


class AuthModel {
    constructor(){
        this.db = new MysqlConnection();
    }

    async Login(){
        await this.db.connect();
        const sql = 'SELECT * FROM hdn_users WHERE group_id != ?';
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

    async findUserLogin(name){
        await this.db.connect();
        const sql = 'SELECT * FROM hdn_users WHERE name = ? ';

        const params = [name] ;
        
        try {
            const result = await this.db.query(sql,params);
            await this.db.close();
            return result;
        } catch (error) {
            await this.db.close();
            throw error;
        }
    }

    async updateFailedPass(name, failedAttempt){
        await this.db.connect();
        const sql = 'UPDATE hdn_users SET failed_attempt = ? WHERE name = ?';
        const params = [failedAttempt, name];

        try {
            const result = await this.db.query(sql,params);
            await this.db.close();
            return result;
        } catch (error) {
            await this.db.close();
            throw error;
        }
    }
    async updateSuccessPass(name){
        await this.db.connect();
        const sql = 'UPDATE hdn_users SET failed_attempt = 0 WHERE name = ?';
        const params = [name];

         try {
            const result = await this.db.query(sql,params);
            await this.db.close();
            return result;
        } catch (error) {
            await this.db.close();
            throw error;
        }
    }

    async updateBlockedUser(name){
       await this.db.connect();
        const sql = 'UPDATE hdn_users SET is_active = 0 WHERE name = ?';
        const params = [name];
        
        try {
            const result = await this.db.query(sql,params);
            await this.db.close();
            return result;
        } catch (error) {
            await this.db.close();
            throw error;
        }
    }
    
    async updateLogginUser(name){
       await this.db.connect();
        const sql = 'UPDATE hdn_users SET login_status = 1 WHERE name = ?';
        const params = [name];
        
        try {
            const result = await this.db.query(sql,params);
            await this.db.close();
            return result;
        } catch (error) {
            await this.db.close();
            throw error;
        }
    }
    
    async getListMenu(name){
        await this.db.connect();
        const sql = 'select b.menu from hdn_group as b inner join hdn_users as a on a.group_id = b.id where name = ?';
        const params = [name];
        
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