import React, { useState } from "react";
import "./StudentManager.css";

function StudentManager() {

const initialStartups = [
{ id: 2400031000, name: "Rahul", course: "CSE" },
{ id: 2400031001, name: "Sneha", course: "AI&DS" },
{ id: 2400031002, name: "Arjun", course: "IT" },
{ id: 2400031003, name: "Priya", course: "ECE" },
{ id: 2400031004, name: "Kiran", course: "MECH" },
{ id: 2400031005, name: "Divya", course: "CSE" }
];

const [startups, setStartups] = useState(initialStartups);

const [newStartup, setNewStartup] = useState({
id:"",
name:"",
course:""
});

const handleChange = (e) => {
const { name, value } = e.target;
setNewStartup({ ...newStartup, [name]: value });
};

const addStartup = () => {

if(!newStartup.id || !newStartup.name || !newStartup.course) return;

setStartups([...startups, newStartup]);

setNewStartup({
id:"",
name:"",
course:""
});
};

const deleteStartup = (id) => {

const updatedStartups = startups.filter(
(startup) => startup.id !== id
);

setStartups(updatedStartups);
};

return (

<div className="container">

<h2>Startup Record Manager</h2>

<div className="form">

<input
type="text"
name="id"
placeholder="ID"
value={newStartup.id}
onChange={handleChange}
/>

<input
type="text"
name="name"
placeholder="Name"
value={newStartup.name}
onChange={handleChange}
/>

<input
type="text"
name="course"
placeholder="Course"
value={newStartup.course}
onChange={handleChange}
/>

<button onClick={addStartup}>+ Add Startup</button>

</div>

{startups.length === 0 ? (

<p className="empty">No startups available</p>

) : (

<table>

<thead>

<tr>
<th>ID</th>
<th>Name</th>
<th>Course</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{startups.map((startup) => (

<tr key={startup.id}>

<td>{startup.id}</td>
<td>{startup.name}</td>
<td>{startup.course}</td>

<td>

<button
className="delete"
onClick={() => deleteStartup(startup.id)}
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

)}

</div>

);
}

export default StudentManager;