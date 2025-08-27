import React from "react";
import { Card, CardContent } from "../ui/card";
import useFetch from '../../hooks/useFetch';
import Cookies from "js-cookie";
import { useLanguage } from '../../contexts/languageContext'

export default function MyMaterials() {
  
  const id = Cookies.get('id');
  const { data, error, loading } = useFetch(`/doctorMaterials/${id}`);
  
  const { language } = useLanguage()
  return (
    <section>
      <h2 className="text-7xl font-semibold mb-4">My Materials Section</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data && data.length > 0 ? (
          data.map((material) => (
            <Card key={material.material_id}>
              <CardContent className="p-4">
                <h3 className="text-lg font-medium">{language === 'EN' ? material.material_name_en : material.material_name_ar}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {language === 'EN' ? material.lap_or_not_en : material.lap_or_not_ar}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {language === 'EN' ? 'Code:' : "الرمز"} {material.material_code} | {language === "EN" ? 'Hours:' : "ساعات"} {material.hours}
                </p>
              </CardContent>
            </Card>
          ))
        ) : (
          <p>No materials available.</p>
        )}
      </div>
    </section>
  );
}
