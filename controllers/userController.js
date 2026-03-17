const User = require('../models/User');

// Create a new user
exports.createUser = async (req, res) => {
    try {
        console.log('📝 Creating new user with data:', req.body);
        
        const user = new User(req.body);
        await user.save();
        
        console.log('✅ User created successfully:', user);
        
        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: user
        });
    } catch (error) {
        console.error('❌ Error creating user:', error.message);
        
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }
        
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Get all users
exports.getAllUsers = async (req, res) => {
    try {
        console.log('📊 Fetching all users...');
        
        const users = await User.find().sort({ createdAt: -1 });
        
        console.log(`✅ Found ${users.length} users`);
        
        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        console.error('❌ Error fetching users:', error.message);
        
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get single user by ID
exports.getUserById = async (req, res) => {
    try {
        console.log(`🔍 Fetching user with ID: ${req.params.id}`);
        
        const user = await User.findById(req.params.id);
        
        if (!user) {
            console.log('❌ User not found');
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
        console.log('✅ User found:', user);
        
        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        console.error('❌ Error fetching user:', error.message);
        
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update user
exports.updateUser = async (req, res) => {
    try {
        console.log(`📝 Updating user ${req.params.id} with data:`, req.body);
        
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );
        
        if (!user) {
            console.log('❌ User not found');
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
        console.log('✅ User updated successfully:', user);
        
        res.status(200).json({
            success: true,
            message: 'User updated successfully',
            data: user
        });
    } catch (error) {
        console.error('❌ Error updating user:', error.message);
        
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }
        
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete user
exports.deleteUser = async (req, res) => {
    try {
        console.log(`🗑️ Deleting user with ID: ${req.params.id}`);
        
        const user = await User.findByIdAndDelete(req.params.id);
        
        if (!user) {
            console.log('❌ User not found');
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
        console.log('✅ User deleted successfully:', user);
        
        res.status(200).json({
            success: true,
            message: 'User deleted successfully',
            data: user
        });
    } catch (error) {
        console.error('❌ Error deleting user:', error.message);
        
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};