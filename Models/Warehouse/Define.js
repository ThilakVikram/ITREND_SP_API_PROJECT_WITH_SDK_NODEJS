import { DataTypes } from "sequelize";
import sequelize from "../index.js";

const Inventory = sequelize.define("warehousestock1", {
  entry_id: {
    type: DataTypes.BIGINT,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  updated_date: {
    type: DataTypes.DATEONLY,
    allowNull: true,
    defaultValue:DataTypes.NOW
  },
  asin: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  sku: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  fnsku: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  item_name: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  inbound_quantity: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  outbound_quantity: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  reviewing_quantity: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  damaged_quantity: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  overall_quantity: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  warehouse: {
    type: DataTypes.STRING(100),
    allowNull: true
  },
  warehouse_id: {
    type: DataTypes.STRING(150),
    allowNull: true
  },
  unstructured_name: {
    type: DataTypes.STRING(150),
    allowNull: true
  }
}, {
  tableName: "warehousestock1",   // change if your table name is different
  timestamps: false
});
// sequelize.sync({force:true});
// sequelize.close()
export default Inventory;