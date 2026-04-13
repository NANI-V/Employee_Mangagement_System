import EmployeeService from "../services/EmployeeService";
import { useState } from "react";
import { useNavigate } from "react-router-dom"

function CreateEmployee(){

    const navigate=useNavigate();

    const[employees,setEmployees]=useState({
        name:"",
        doj:"",
        dept:{
            deptName:"",
            designation:""

        }

    })

    const[errors,setErrors]=useState({
         name:"",
        doj:"",
        deptName:"",
        designation:""

        }
    )

    const handleCancel=(e)=>{
        e.preventDefault();
        navigate("/")
    }

    const dateFormat=(date)=>{
        const d = new Date(date);
        const day = String(d.getDate()).padStart(2,"0");
        const month = String(d.getMonth()+1).padStart(2,"0");
        const year = d.getFullYear();
        return `${day}-${month}-${year}`;
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
      if (validate()){
         const formattedDate = dateFormat(employees.doj);
            const employeeData=
            {
                ...employees,doj:formattedDate
            } 

            EmployeeService.addEmployee(employeeData).then(res=>{
                navigate("/");
            })


        }
    }

    const validate=(e)=>{
        const formErrors={};
        let isValid=true;

        if(!employees.name){
          formErrors.name="name is mandatory";
          isValid=false;
        }
        if(!employees.doj){
            formErrors.doj="date is mandatory";
            isValid=false;
        }
        if(!employees.dept.deptName){
            formErrors.deptName="depatatment is mandatory";
            isValid=false;
        }
        if(!employees.dept.designation){
            formErrors.designation="designation is mandatory";
            isValid=false;
        }
        setErrors(formErrors);
            return isValid;
        
    }


    const handleChange=(e)=>{
       // e.preventDefault();
        const{name,value}=e.target;

        if(name=="name" || name=="doj"){
            setEmployees({...employees,[name]:value});
        }
        else{
            setEmployees({...employees,dept:{...employees.dept,[name]:value}});
        }

        setErrors({...errors,[name]:""});
    }

    


    return(
        <div className="mt-5">
            <div className="container pt-3">
                <div className="card w-50 offset-3 p-3">
                    <h2 className="text-center py-3">Add Employees</h2>

                <form>
                    <label>Name:</label>
                    <input type="text" name="name" className="form-control" value={employees.name} autoComplete="off" onChange={handleChange}/>
                    {errors.name && <small className="text-danger"> {errors.name}</small>}

                    <label>DOJ:</label>
                    <input type="date" name="doj" className="form-control" value={employees.doj} onChange={handleChange}/>
                    {errors.doj && <small className="text-danger"> {errors.doj}</small>}

                    <label>Department:</label>
                    <input type="text" name="deptName" className="form-control" value={employees.dept.deptName} autoComplete="off" onChange={handleChange}/>
                    {errors.deptName && <small className="text-danger"> {errors.deptName}</small>}

                    <label>Designation:</label>
                    <input type="text" name="designation" className="form-control" value={employees.dept.designation} autoComplete="off" onChange={handleChange}/>
                    {errors.designation && <small className="text-danger"> {errors.designation}</small>}


                    <button className="btn btn-danger mt-3 me-5 " onClick={handleCancel}>Cancel</button>
                    <button className="btn btn-success mt-3 " onClick={handleSubmit}>Submit</button>
                </form>

            </div>
            </div>
        </div>
    )

}

export default CreateEmployee;