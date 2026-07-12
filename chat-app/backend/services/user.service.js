const User = require('../models/user.model');

const createUser = async (userData) => {
  return User.create(userData);
};

const getUsers = async () => {
  return User.find().select('-__v').sort({ createdAt: -1 });
};

const getUserById = async (id) => {
  return User.findById(id).select('-__v');
};

const updateUser = async (id, updates) => {
  return User.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  }).select('-__v');
};

const deleteUser = async (id) => {
  return User.findByIdAndDelete(id);
};

const setUserOnlineStatus = async (id, isOnline) => {
  return User.findByIdAndUpdate(id, { isOnline }, { new: true });
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  setUserOnlineStatus,
};
