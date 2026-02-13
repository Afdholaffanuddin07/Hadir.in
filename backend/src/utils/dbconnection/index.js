require("dotenv").config();

// const {Pool, Client} = require("mysql2");
const mysql = require("mysql2");

const {
    DB_HOST,
    DB_PORT,
    DB_USER,
    DB_PASSWORD,
    DB_NAME,    

} = require("../../config/env");

class MysqlConnection {
    constructor(){
        this.config = {
            host: DB_HOST,
            port: DB_PORT,
            user: DB_USER,
            password: DB_PASSWORD,
            database: DB_NAME,
        };
        this.client = null;
        this.pool = null;
    }
    async connect(){
        try{
            this.client = await mysql.createConnection(this.config).promise();
            console.log("[info-db]: Conected to Mysql");
        }catch(error){
            console.log("[info-db]: Error connection to MySQL", error);
            throw error;
        }
    }
    async createPool(){
        try{
            this.pool = mysql.createPool({
                ...this.config,
                waitForConnections: true,
                connectionLimit: 10,
                queueLimit: 0
            }).promise();
            console.log("[info-db]: Create Pool MySQL");
        }catch(error){
            console.error("[info-db]: Error creating MySQL Pool", error);
            throw error;
        }
    }
    async close(){
        try{
            if(this.client){
                await this.client.end();
                console.log("[info-db] : MySQL connection closed");
            }
            if(this.pool){
                await this.pool.end();
                console.log("[info-db] : MySQL pool closed");
            }
        }catch(error){
            console.error("[info-db] : Error closing MySQL connection", error);
            throw error;
        }
    }

    async query(sql, params){
        const db = this.pool || this.client;

        if(!db){
            throw new Error("[info-db]: Database connection not established");
        }
        try{
            const [rows] = await db.execute(sql, params);
            console.log(`execute query : ${sql} and params : ${params ? JSON.stringify(params) : "no params"}`);
            return rows;
        }catch(error){
            console.error("[info-db]: Error executing query : ", error);
            throw error;
        }
    }
}

module.exports = MysqlConnection;