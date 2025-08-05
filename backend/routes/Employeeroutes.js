const express = require('express');

const router = express.Router(); 
const { createEmployee, getAllEmployees, getEmployeeById,deleteEmployeeById,updateEmployeeById} = require('../controllers/EmployeeControllers');

router.get('/', getAllEmployees);

router.post('/', createEmployee);

router.get('/:id', getEmployeeById);

router.delete('/:id', deleteEmployeeById);

router.put('/:id', updateEmployeeById);
 
router.get('/test', (req, res) => res.send('Test route works!'));


module.exports = router;

