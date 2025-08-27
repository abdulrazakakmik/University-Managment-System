import React, { useState } from "react";
import { Button } from "../ui/button";
import axios from 'axios';
import useFetch from '../../hooks/useFetch';
import Cookies from "js-cookie";

export default function AddHomework() {
  const [homeworkTitle, setHomeworkTitle] = useState("");
  const [homeworkDesc, setHomeworkDesc] = useState("");
  const [selectedMaterialId, setSelectedMaterialId] = useState(""); // <-- New state for selected material
  const id = Cookies.get('id');
  const { data, error, loading } = useFetch('/homework/' + id);

  const handleAddHomework = async (e) => {
    e.preventDefault();
    if (!selectedMaterialId) {
      alert("Please select a material.");
      return;
    }

    const payload = {
      homeworkTitle,
      homeworkDesc,
      id_available_material: selectedMaterialId
    };

    try {
      const response = await axios.post('http://localhost:4000/university/addHomework', payload);
      console.log('Homework added:', response.data);
      // Reset form
      setHomeworkTitle("");
      setHomeworkDesc("");
      setSelectedMaterialId("");
    } catch (error) {
      console.error('Error adding homework:', error);
    }
  };

  if (loading) { return <div>Loading...</div>; }
  if (error) { return <div className="text-red-500">Error loading materials</div>; }
  if (!data || data.length < 1) { return <div>There is no information</div>; }

  return (
    <section>
      <h2 className="text-7xl font-semibold mb-4">Add Homework Section</h2>
      <form onSubmit={handleAddHomework} className="space-y-4">
        <input
          type="text"
          placeholder="Homework Title"
          value={homeworkTitle}
          onChange={(e) => setHomeworkTitle(e.target.value)}
          className="w-full p-2 border rounded dark:bg-gray-800 dark:text-white"
          required
        />
        <input
          type="text"
          placeholder="Homework Description"
          value={homeworkDesc}
          onChange={(e) => setHomeworkDesc(e.target.value)}
          className="w-full p-2 border rounded dark:bg-gray-800 dark:text-white"
          required
        />

        <select
          value={selectedMaterialId}
          onChange={(e) => setSelectedMaterialId(e.target.value)}
          className="w-full p-2 border rounded dark:bg-gray-800 dark:text-white"
          required
        >
          <option value="">Select Material</option>
          {data.map((material) => (
            <option key={material.id_available_material} value={material.id_available_material}>
              {material.description_en}
            </option>
          ))}
        </select>

        <Button type="submit">Add Homework</Button>
      </form>
    </section>
  );
}
