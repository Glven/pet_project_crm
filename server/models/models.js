const sequelize = require("../db");
const {DataTypes, BOOLEAN} = require("sequelize");

const {
    INTEGER,
    UUID,
    DATE,
    STRING,
    UUIDV4,
    TEXT,
    DECIMAL,
    ENUM
} = DataTypes;

const Admin = sequelize.define("admin", {
    id: {type: UUID, primaryKey: true, defaultValue: UUIDV4},
    surname: {type: STRING, allowNull: false},
    name: {type: STRING, allowNull: false},
    patronymic: {type: STRING, allowNull: true},
    email: {type: STRING, allowNull: false, unique: true},
    password_hash: {type: STRING, allowNull: false},
    isVerified: {type: BOOLEAN, defaultValue: false},
    verificationToken: {type: STRING},
})

const Client = sequelize.define("client", {
    id: {type: UUID, primaryKey: true, defaultValue: UUIDV4},
    surname: {type: STRING, allowNull: false},
    name: {type: STRING, allowNull: false},
    patronymic: {type: STRING, allowNull: true},
    fullName: {type: STRING, allowNull: false},
    email: {type: STRING, allowNull: false, unique: true},
    phone: {type: STRING, allowNull: false, unique: true},
    details: {type: TEXT, allowNull: true},
})

const Service = sequelize.define("service", {
    id: {type: UUID, primaryKey: true, defaultValue: UUIDV4},
    title: {type: STRING, allowNull: false, unique: true},
    description: {type: STRING, allowNull: true},
    duration: {type: INTEGER, allowNull: false, validate: {min: 1, max: 1440}},
    price: {type: DECIMAL, allowNull: false, validate: {min: 0}},
})

const Lead = sequelize.define("lead", {
    id: {type: UUID, primaryKey: true, defaultValue: UUIDV4},
    comment: {type: TEXT, allowNull: true},
    total_price: {type: DECIMAL, allowNull: false, validate: {min: 0}},
    confirmation_status: {type: ENUM('pending', 'confirmed', 'rejected'), allowNull: false, defaultValue: 'pending'},
    attendance_status: {type: ENUM('unknown', 'completed', 'no_show'), allowNull: false, defaultValue: 'unknown'},
    scheduled_at: {type: DATE, allowNull: false}
});

const Lead_Service = sequelize.define("lead_service", {
    id: {type: UUID, primaryKey: true, defaultValue: UUIDV4},
    price_at_moment: {type: DECIMAL, allowNull: false, validate: {min: 0}}
})

Client.hasMany(Lead);
Lead.belongsTo(Client);


Lead.belongsToMany(Service, {
    through: Lead_Service,
    foreignKey: 'leadId',
    otherKey: 'serviceId',
    as: 'services'
});
Service.belongsToMany(Lead, {
    through: Lead_Service,
    foreignKey: 'serviceId',
    otherKey: 'leadId',
    as: 'leads'
});

module.exports = {
    Admin,
    Client,
    Service,
    Lead,
    Lead_Service
}