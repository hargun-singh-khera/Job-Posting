import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import toast, { Toaster } from 'react-hot-toast';

const JobPost = () => {

    const [formData, setFormData] = useState({
        title: "",
        company: "",
        location: "",
        salary: "",
        type: "",
        description: "",
        qualifications: ""
    })

    // console.log("formData", formData)

    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: name === "salary" ? Number(value) : value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            setLoading(true)
            const { title, company, location, salary, type, description, qualifications } = formData
            if (!title || !company || !location || !salary || !type || !description || !qualifications) {
                toast.error("All fields are required")
                return
            }
            const response = await fetch("https://job-posting-backend-alpha.vercel.app/job", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData)
            })
            // console.log("response", response)
            const data = await response.json()
            // console.log("data", data)
            toast.success("Job Posted Successfully")
            setFormData({
                title: "",
                company: "",
                location: "",
                salary: "",
                type: "",
                description: "",
                qualifications: ""
            })
        } catch (error) {
            toast.error("Failed to post job")
            console.error("Error while posting the job", error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <Navbar />
            <main className="container my-2">
                <h2 className="mb-3">Post a Job</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="title" className="form-label">Job Title:</label>
                        <input type="text" name="title" onChange={handleChange} value={formData.title} className="form-control" id="title" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">Company Name:</label>
                        <input type="text" name="company" onChange={handleChange} value={formData.company} className="form-control" id="name" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="location" className="form-label">Location:</label>
                        <input type="text" name="location" onChange={handleChange} value={formData.location} className="form-control" id="location" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="salary" className="form-label">Salary:</label>
                        <input type="number" name="salary" onChange={handleChange} value={formData.salary} min={0} className="form-control" id="salary" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="type" className="form-label">Job Type:</label>
                        <select id="type" name="type" onChange={handleChange} value={formData.type} className="form-select" aria-label="Default select example">
                            <option selected>Open this select menu</option>
                            <option value="Full-time (On-site)">Full Time (On-site)</option>
                            <option value="Part-time (On-site)">Part Time (On-site)</option>
                            <option value="Full-time (Remote)">Full Time (Remote)</option>
                            <option value="Part-time (Remote)">Part Time (Remote)</option>
                        </select>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="description" className="form-label">Job Description</label>
                        <textarea name="description" onChange={handleChange} value={formData.description} className="form-control" id="description" rows="2"></textarea>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="qualifications" className="form-label">Job Qualitifications</label>
                        <textarea name="qualifications" onChange={handleChange} value={formData.qualifications} className="form-control" id="qualifications" rows="2"></textarea>
                    </div>
                    <button className="btn btn-primary" disabled={loading}>
                        {loading && <span className="spinner-border spinner-border-sm me-1" aria-hidden="true"></span>}
                        <span role="status">{loading ? "Posting..." : "Post Job"}</span>
                    </button>
                </form>
            </main>
            <Toaster />
        </>
    )
}

export default JobPost