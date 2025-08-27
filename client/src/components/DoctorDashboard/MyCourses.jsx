import React from "react";
import { Card, CardContent } from "../ui/card";

export default function MyCourses() {
  return (
    <section>
      <h2 className="text-7xl font-semibold mb-4">My Courses Section</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <h3 className="text-lg font-medium">Math 101</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Algebra basics and functions</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <h3 className="text-lg font-medium">Physics 201</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Newton's Laws and Thermodynamics</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
