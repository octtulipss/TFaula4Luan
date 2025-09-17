import bcrypt from 'bcrypt';

import UserModel from '../../app/Models/UserModel.js';

export default {

    up: async () => {
        const senha = "123456";

        await UserModel.bulkCreate([
            { name: 'User1', email: 'user1@example.com', password: await bcrypt.hash(senha, 10) },
            { name: 'User2', email: 'user2@example.com', password: await bcrypt.hash(senha, 10) },
            { name: 'User3', email: 'user3@example.com', password: await bcrypt.hash(senha, 10) },
            { name: 'User4', email: 'user4@example.com', password: await bcrypt.hash(senha, 10) },
            { name: 'User5', email: 'user5@example.com', password: await bcrypt.hash(senha, 10) },
            { name: 'User6', email: 'user6@example.com', password: await bcrypt.hash(senha, 10) },
            { name: 'User7', email: 'user7@example.com', password: await bcrypt.hash(senha, 10) },
            { name: 'User8', email: 'user8@example.com', password: await bcrypt.hash(senha, 10) },
            { name: 'User9', email: 'user9@example.com', password: await bcrypt.hash(senha, 10) },
            { name: 'User10', email: 'user10@example.com', password: await bcrypt.hash(senha, 10) },
            { name: 'User11', email: 'user11@example.com', password: await bcrypt.hash(senha, 10) },
            { name: 'User12', email: 'user12@example.com', password: await bcrypt.hash(senha, 10) }
        ])
    },

    down: async () => {
        await UserModel.destroy({
            where: {
                email: [
                    'user1@example.com',
                    'user2@example.com',
                    'user3@example.com',
                    'user4@example.com',
                    'user5@example.com',
                    'user6@example.com',
                    'user7@example.com',
                    'user8@example.com',
                    'user9@example.com',
                    'user10@example.com',
                    'user11@example.com',
                    'user12@example.com'
                ]
            }
        });
    }
};
