const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Claim = sequelize.define('Claim', {
  id: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  policyNo: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  claimantName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  netValuation: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  },
  status: {
    type: DataTypes.ENUM('INTIMATED', 'PENDING_JV', 'APPROVED', 'REJECTED'),
    defaultValue: 'INTIMATED',
  },
  pipelineStage: {
    type: DataTypes.STRING,
    defaultValue: 'Step 1: Intimation',
  },
  branch: {
    type: DataTypes.STRING,
    defaultValue: 'Multan Main',
  },
  zone: {
    type: DataTypes.STRING,
    defaultValue: 'Multan',
  }
});

module.exports = Claim;