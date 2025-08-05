const Employeemodel = require("../models/Employeemodel");

const createEmployee = async (req, res) => {
    try {
        const body = req.body;
        console.log("Request body:", body);
        const emp = new Employeemodel(body);
        await emp.save();
        res.status(201).json({
            message: 'employee created successfully',
            success: true,
        });
    } catch (err) {
        res.status(500).json({
            message: 'internal server error',
            success: false,
            error: err.message || err
        });
    }
};


const updateEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;

        const { name, phone, email, salary } = req.body;

        let updateData = {
            name,
            phone,
            email,
            salary,
            updatedAt: new Date()
        }

        const updateEmployee = await Employeemodel.findByIdAndUpdate(id ,updateData,  { new: true });


            if(!updateEmployee) {
                return res.status(404).json({
                    message: 'employee not found',
                    success: false,
                });
            }

        res.status(200).json({
            message: 'employee updated successfully',
            success: true,
            data: updateEmployee
        });
    } catch (err) {
        res.status(500).json({
            message: 'internal server error',
            success: false,
            error: err.message || err
        });
    }
};









const getAllEmployees = async (req, res) => {

   

    try {


   let { page , limit , search } = req.query;
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;

    const skip = (page - 1) * limit;

    let searchCriteria = {};
    if (search) {
        searchCriteria = {
            name: {
                $regex: search,
                $options: 'i' // case-insensitive search
            }
    
        };
    }

    const totalEmployees = await Employeemodel.countDocuments(searchCriteria);

    const emps = await Employeemodel.find(searchCriteria).skip(skip).limit(limit).sort({ updatedAt: -1 });

    const totalPages = Math.ceil(totalEmployees / limit);
    res.status(200).json({
        message: 'employees fetched successfully',
        success: true,
        data: {
            employees: emps,
            pagination: {
                totalEmployees,
                currentPage: page,
                totalPages,
                pageSize: limit 
            }
        }
    });
} catch (err) {
        res.status(500).json({
            message: 'internal server error',
            success: false,
            error: err.message || err
        });
    }
};

const getEmployeeById = async (req, res) => {
    try {
        const {id} = req.params;
        const emp = await Employeemodel.findOne({_id: id});
        res.status(200).json({
            message: 'employee fetched successfully',
            success: true,
            data: emp
        });
    } catch (err) {
        res.status(500).json({
            message: 'internal server error',
            success: false,
            error: err.message || err
        });

    }
}
 const deleteEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;
        const emp = await Employeemodel.findByIdAndDelete(id);
        res.status(200).json({
            message: 'employee deleted successfully',
            success: true,
            
        });
    } catch (err) {
        res.status(500).json({
            message: 'internal server error',
            success: false,
            error: err.message || err
        });
    }
};


module.exports = {
    createEmployee,
    getAllEmployees,
    getEmployeeById,
    deleteEmployeeById,
    updateEmployeeById
}
