const express = require('express')
const User = require('../models/User');
const router = express.Router();

router.post('/', async (req, res) =>{
    try {
        const {name, email} = req.body;
        if (!name || !email) return res.status(400).json({error: 'name and email are required' })
            const user = new User({ name, email});
        await user.save();
        res.status(201).json(user);
    } catch (err) {
        if (err.code === 11000) return res.status(400).json({error: 'email already exists'});
        res.status(500).json({error: err.message});
    }

});
router.get('/', async (req, res) => {
    try{
        const users = (await User.find()).toSorted({createdAt: -1});
        res.json(users);
    } catch (err) {
        res.status(500).json({error: err.message});
    }
})
module.export = router;