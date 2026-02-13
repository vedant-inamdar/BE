import { Sequelize } from 'sequelize';
import database from './database';
import { applicationModeConstants } from '../../constants/applicationModeConstants';

const env = process.env.NODE_ENV ? process.env.NODE_ENV : applicationModeConstants.DEVELOPMENT;
const dbPort = process?.env?.DATABASE_PORT ? +process.env.DATABASE_PORT : 3306;
const dbDialect = process?.env?.DATABASE_DIALECT || 'mysql';

const sequelizeConfig: any = {
    ...database[env as keyof typeof database],
    port: dbPort,
    dialect: dbDialect,
    logging: false,
    pool: {
        max: 50,
        min: 5,
        acquire: 30000,
        idle: 30000
    }
};

if (env === applicationModeConstants.STG || env === applicationModeConstants.PRODUCTION) {
    sequelizeConfig.dialectOptions = {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    };
}

export default new Sequelize(sequelizeConfig);
