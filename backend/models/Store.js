import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Store = sequelize.define("Store", {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    validate: { isEmail: true }
  },
  address: {
    type: DataTypes.STRING,
    validate: { len: [0, 400] }
  }
});

// Relation: Store belongs to an Owner (User)
Store.belongsTo(User, { as: "owner", foreignKey: "ownerId" });

export default Store;
