const User = require('../models/User');

// Get all users (admin only)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    console.log(users);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user by ID
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update user
const updateUser = async (req, res) => {
  console.log("Update user start");

  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ error: "User ID required" });
    }

    const { username,name, email, role, isActive } = req.body;

    console.log(username,name, email, role, isActive,"check" );

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Validate unique fields
    const searchConditions = [];
    if (username) searchConditions.push({ username });
    if (email) searchConditions.push({ email });

    if (searchConditions.length > 0) {
      const existingUser = await User.findOne({
        _id: { $ne: id },
        $or: searchConditions
      });

      if (existingUser) {
        return res.status(400).json({ error: "Username or email already exists" });
      }
    }

    // Update fields
    if (username) user.username = username;
    if(name) user.fullname=name;
    if (email) user.email = email;
    if (role) user.role = role;

    if (isActive !== undefined) {
      user.isActive = (isActive === true || isActive === "true");
    }

    await user.save();

    res.json({
      user: {
        id: user._id,
        username: user.username,
        name:user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        fullname:user.fullname
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Delete user
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Prevent admin from deleting themselves
    if (req.user._id.toString() === req.params.id) {
      return res.status(400).json({ error: 'Cannot delete your own account' });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Toggle user status (activate/deactivate)
const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({
      message: `User ${user.isActive ? 'activated' : 'deactivated'} successfully`,
      user: {
        id: user._id,
        username: user.username,
        isActive: user.isActive
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  toggleUserStatus
};