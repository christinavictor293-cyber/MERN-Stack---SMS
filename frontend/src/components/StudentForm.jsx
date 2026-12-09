import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import studentSchema from '@/lib/studentSchema'

const StudentForm = ({addOn}) => {
    const{
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({resolver : zodResolver(studentSchema)
    })
    const submit = (data)=>{
        addOn(data);
        reset();
    }
  return (
    <div className='text-arial-white bg-gray-200 border-2 border-blue-900 p-4 m-4'>
        <form onSubmit={handleSubmit(submit)}>
            <input {...register("name")} placeholder="Enter Name" />
            <p>{errors.name?.message}</p>
            <input {...register("email")} placeholder="Enter Email" />
            <p>{errors.email?.message}</p>
            <input {...register("age")} placeholder="Enter Age" />
            <p>{errors.age?.message}</p>
            <select {...register("course")}>
                <option>Select a Course</option>
                <option>CSE</option>
                <option>IT</option>
                <option>ECE</option>
                <option>MECH</option>
            </select>
            <p>{errors.course?.message}</p>
            <button type="submit" className="bg-blue-800 text-white px-4 rounded">add Student</button>
        </form>
    </div>
  )
}

export default StudentForm