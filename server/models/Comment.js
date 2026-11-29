'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Comment = sequelize.define('Comment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  task_id: { type: DataTypes.INTEGER, allowNull: false },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
}, {
  tableName: 'comments',
  indexes: [
    { name: 'idx_comments_task_id', fields: ['task_id'] },
    { name: 'idx_comments_user_id', fields: ['user_id'] },
  ],
});

module.exports = Comment;
