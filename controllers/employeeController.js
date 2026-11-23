const Employee = require('../models/employee');

const getMockEmployees = (userId) => [
  {
    first_name: 'Alice',
    last_name: 'Johnson',
    email: 'alice.johnson@example.com',
    position: 'Senior Software Engineer',
    salary: 115000,
    date_of_joining: new Date('2023-03-15'),
    department: 'Engineering',
    profile_picture: 'https://i.pravatar.cc/150?u=alice.johnson',
    user: userId,
  },
  {
    first_name: 'Marcus',
    last_name: 'Chen',
    email: 'marcus.chen@example.com',
    position: 'Product Designer',
    salary: 95000,
    date_of_joining: new Date('2023-07-01'),
    department: 'Design',
    profile_picture: 'https://i.pravatar.cc/150?u=marcus.chen',
    user: userId,
  },
  {
    first_name: 'Sophia',
    last_name: 'Patel',
    email: 'sophia.patel@example.com',
    position: 'Marketing Manager',
    salary: 88000,
    date_of_joining: new Date('2022-11-10'),
    department: 'Marketing',
    profile_picture: 'https://i.pravatar.cc/150?u=sophia.patel',
    user: userId,
  },
  {
    first_name: 'David',
    last_name: 'Kim',
    email: 'david.kim@example.com',
    position: 'HR Specialist',
    salary: 76000,
    date_of_joining: new Date('2024-01-20'),
    department: 'Human Resources',
    profile_picture: 'https://i.pravatar.cc/150?u=david.kim',
    user: userId,
  },
  {
    first_name: 'Elena',
    last_name: 'Rodriguez',
    email: 'elena.rodriguez@example.com',
    position: 'DevOps Engineer',
    salary: 110000,
    date_of_joining: new Date('2023-05-12'),
    department: 'Engineering',
    profile_picture: 'https://i.pravatar.cc/150?u=elena.rodriguez',
    user: userId,
  },
];

exports.getAllEmployees = async (req, res) => {
  try {
    let employees = await Employee.find({ user: req.user._id });

    if (employees.length === 0) {
      employees = await Employee.insertMany(getMockEmployees(req.user._id));
    }

    res.status(200).json({
      status: 'success',
      results: employees.length,
      data: employees,
    });
  } catch (error) {
    res.status(404).json({
      status: 'fail',
      message: error.message,
    });
  }
};

exports.getEmployee = async (req, res) => {
  try {
    const employee = await Employee.findOne({
      _id: req.params.eid,
      user: req.user._id,
    });

    if (!employee) {
      return res.status(404).json({
        status: 'fail',
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        employee,
      },
    });
  } catch (error) {
    res.status(404).json({
      status: 'fail',
      message: error.message,
    });
  }
};

exports.createEmployee = async (req, res) => {
  try {
    const newEmployee = await Employee.create({
      ...req.body,
      user: req.user._id,
    });
    res.status(201).json({
      status: 'success',
      data: {
        employee: newEmployee,
      },
    });
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      message: error.message,
    });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const updatedEmployee = await Employee.findOneAndUpdate(
      { _id: req.params.eid, user: req.user._id },
      { ...req.body, updated_at: Date.now() },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedEmployee) {
      return res.status(404).json({
        status: 'fail',
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        employee: updatedEmployee,
      },
    });
  } catch (error) {
    res.status(404).json({
      status: 'fail',
      message: error.message,
    });
  }
};

exports.deletedEmployee = async (req, res) => {
  try {
    const deleted = await Employee.findOneAndDelete({
      _id: req.params.eid,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        status: 'fail',
        message: 'Employee not found',
      });
    }

    res.status(204).json({
      status: 'success',
      data: null,
    });
  } catch (error) {
    res.status(404).json({
      status: 'fail',
      message: error.message,
    });
  }
};
