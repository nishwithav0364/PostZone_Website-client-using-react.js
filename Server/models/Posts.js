module.exports = (sequelize, DataTypes) => {
    const Posts = sequelize.define('Posts', {
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        postText: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        username: {
            type: DataTypes.STRING,
            allowNull: false
        },
        UserId: {
            type: DataTypes.INTEGER,
            allowNull: true
        }
    });

    Posts.associate = (models) => {
        Posts.hasMany(models.Comments, {
            onDelete: "cascade"
        });
        Posts.belongsTo(models.Users, {
            foreignKey: 'UserId',
            onDelete: 'cascade'
        });
        Posts.hasMany(models.Likes, {
            foreignKey: 'PostId',
            onDelete: 'cascade'
        });
    };

    return Posts;
}; 