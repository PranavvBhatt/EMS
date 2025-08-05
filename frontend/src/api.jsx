/*const BASE_URL = "http://localhost:3000"

export const GetAllEmployees = async ( search= "" , page = 1 , limit = 5)=> {
    const url = `${BASE_URL}/api/employees?search=${search}&page=${page}&limit=${limit}`

    try{
       const options = {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json'
  }
}

        const result = await fetch(url,options)
        const data = await result.json();
        return data;

    }

    catch(err){
        return err;
    }



} */
import axios from 'axios';

const BASE_URL = 'http://localhost:3000';

// Replace with your actual token or make it dynamic as needed
const AUTH_TOKEN = 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4NWJiMTVkNjcxMmI5NTg3NTNhNmEyYyIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzUwODUyMDQ3LCJleHAiOjE3NTA4NTU2NDd9.PqiyeFP5OSSJ0LFZ3WSmGqvoyAos45qGbJalPoi-LzE';

export const GetAllEmployees = async (search = '', page = 1, limit = 5) => {
  try {
    const response = await axios.get(`${BASE_URL}/api/employees`, {
      params: { search, page, limit },
      headers: {
        'Authorization': AUTH_TOKEN
      }
    });
    // Only return the 'data' property of the response
    return response.data.data;
  } catch (err) {
    throw err;
  }
};

export const GetEmployeeDetailsById = async (id) => {
    const url =
        `${BASE_URL}/api/employees/${id}`;
    const options = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    };
    try {
        const result = await fetch(url, options);
        const { data } = await result.json();
        console.log(data);
        return data;
    } catch (err) {
        return err;
    }
}

export const DeleteEmployeeById = async (id) => {
    const url =
        `${BASE_URL}/api/employees/${id}`;
    const options = {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        }
    };
    try {
        const result = await fetch(url, options);
        const data = await result.json();
        console.log(data);
        return data;
    } catch (err) {
        return err;
    }
}


export const CreateEmployee = async (empObj) => {
    const url = `${BASE_URL}/api/employees`;
    console.log('url ', url);
    // Create a FormData object
    const formData = new FormData();

    // Append all fields to the FormData object
    for (const key in empObj) {
        formData.append(key, empObj[key]);
    }
    // FormData handles the headers and content type
    const options = {
        method: 'POST',
        body: formData
    };
    try {
        const result = await fetch(url, options);
        const data = await result.json();
        return data;
    } catch (err) {
        return err;
    }
};

export const UpdateEmployeeById = async (empObj, id) => {
    const url = `${BASE_URL}/api/employees/${id}`;
    console.log('url ', url);
    // Create a FormData object
    const formData = new FormData();

    // Append all fields to the FormData object
    for (const key in empObj) {
        formData.append(key, empObj[key]);
    }
    // FormData handles the headers and content type
    const options = {
        method: 'PUT',
        body: formData
    };
    try {
        const result = await fetch(url, options);
        const data = await result.json();
        console.log('<---update--> ', data);
        return data;
    } catch (err) {
        return err;
    }
};