import React, { useState } from "react";
import { Button } from "../ui/button";
import { useLanguage } from '../../contexts/languageContext';
import axios from 'axios';
import useFetch from '../../hooks/useFetch';
import Cookies from "js-cookie";

export default function AddChapter() {
  const [chapterTitle, setChapterTitle] = useState("");
  const [chapterDesc, setChapterDesc] = useState("");
  const [chapterFile, setChapterFile] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const { language } = useLanguage();

  const sub_department = Cookies.get('sub_dep_id');
  const { data, error, loading } = useFetch(`/materials/${sub_department}`);

  const handleAddChapter = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title_en', chapterTitle);
    formData.append('title_ar', chapterDesc);
    formData.append('material_id', selectedMaterial);
    formData.append('chapterFile', chapterFile);

    try {
      const res = await axios.post("http://localhost:4000/university/addfile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Server Response:", res.data);

      const uploadedFileName = res.data.data.file.originalname;
      console.log("Uploaded File Name:", uploadedFileName);

      // Reset fields
      setChapterTitle("");
      setChapterDesc("");
      setChapterFile(null);
      setSelectedMaterial("");

    } catch (err) {
      console.error("Error uploading chapter:", err);
    }
  };

  if (loading) { return <div>Loading...</div>;}
  if (error) { return <div className="text-red-500">Error loading materials</div>;}
  if (!data || data.length < 1) {return <div>There is no information</div>;}

  return (
    <section>
      <h2 className="text-7xl font-semibold mb-4">{language === "EN" ? 'Add Chapter Section' : 'اضافة ملف'}</h2>
      <form onSubmit={handleAddChapter} className="space-y-4">
        {
            loading ? (<p>Loading materials...</p>) 
          : error ? (<p className="text-red-500">Error loading materials</p>) 
          : (
            <select
              value={selectedMaterial}
              onChange={(e) => setSelectedMaterial(e.target.value)}
              className="w-full p-2 border rounded dark:bg-gray-800 dark:text-white"
              required
            >
              <option value="">{language === "EN" ? "Select Material" : "اختر المادة"}</option>
              {data.map((material, index) => (
                <option key={`${material.material_code}-${index}`} value={material.material_id}>
                  {language === "EN" ? material.material_name_en : material.material_name_ar}
                </option>
              ))}
            </select>
            )
        }
        <input
          type="text"
          placeholder={language === "EN" ? "English Title" : "العنوان بالانكليزي"}
          value={chapterTitle}
          onChange={(e) => setChapterTitle(e.target.value)}
          className="w-full p-2 border rounded dark:bg-gray-800 dark:text-white"
          required
        />
        <input
          type="text"
          placeholder={language === "EN" ? "Arabic Description" : "الوصف بالعربي"}
          value={chapterDesc}
          onChange={(e) => setChapterDesc(e.target.value)}
          className="w-full p-2 border rounded dark:bg-gray-800 dark:text-white"
        />
        <input
          type="file"
          onChange={(e) => setChapterFile(e.target.files[0])}
          className="block w-full text-sm text-gray-600 dark:text-gray-400"
          required
        />
        <Button type="submit">{language === "EN" ? 'Add Chapter' : 'اضافة ملف'}</Button>
      </form>
    </section>
  );
}
