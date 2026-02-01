import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const pricing = {
  PSLE: 149.99,
  JCE: 199.99,
  BGCSE: 249.0,
  IGCSE: 249.0,
  "Double Award Science": 550.0,
};

const subjects = {
  PSLE: ["Maths", "Science", "English", "Setswana", "Social Studies", "Agriculture", "RME"],
  JCE: ["Maths", "Science", "English", "Setswana", "Accounting", "Office Procedure", "PE", "Agriculture", "Moral Education", "Social Studies"],
  BGCSE: ["Maths", "Physics", "Chemistry", "Biology", "Additional Maths", "Statistics", "Geography", "Commerce", "Accounting", "Computer Studies", "Double Award Science"],
  IGCSE: ["Maths", "Physics", "Chemistry", "Biology", "Additional Maths", "Statistics", "Geography", "Commerce", "Accounting", "Computer Studies", "Double Award Science"],
  TERTIARY: ["Finance", "Accounting"],
};

export default function ODKWebsite() {
  const [level, setLevel] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState([]);

  const calculateTotal = () => {
    return selectedSubjects.reduce((sum, sub) => {
      if (sub === "Double Award Science") return sum + pricing["Double Award Science"];
      return sum + pricing[level];
    }, 0);
  };

  return (
    <div className="min-h-screen bg-blue-50 p-6 grid gap-8">
      <header className="text-center">
        <h1 className="text-4xl font-bold text-blue-800">ODK Tuition Center</h1>
        <p className="mt-2 text-lg">Quality Tutorials from PSLE to Tertiary Level</p>
      </header>

      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6 grid gap-4">
          <h2 className="text-2xl font-semibold">Payment Details</h2>
          <p><strong>Pay‑to‑Cell:</strong> 71125344 (ODK Tuition Center)</p>
          <p><strong>Orange Money:</strong> 72222648 (ODK Tuition Center)</p>
          <p><strong>Bank Transfer:</strong></p>
          <ul className="list-disc pl-6 text-sm">
            <li>Bank Name: [Your Bank]</li>
            <li>Account Name: ODK Tuition Center</li>
            <li>Account Number: [Your Account Number]</li>
            <li>Branch: [Branch Name]</li>
          </ul>
          <p className="text-sm text-gray-600">Use student name and level as payment reference.</p>
        </CardContent>
      </Card>

      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6 grid gap-4">
          <h2 className="text-2xl font-semibold">Weekly Timetable (Tutor-Managed)</h2>
          <ul className="list-disc pl-6">
            <li>Monday – Mathematics (4:00pm – 5:30pm)</li>
            <li>Tuesday – Sciences (4:00pm – 5:30pm)</li>
            <li>Wednesday – Commerce / Accounting (4:00pm – 5:30pm)</li>
            <li>Thursday – Revision & Tests (4:00pm – 5:30pm)</li>
            <li>Saturday – Online Group Classes</li>
          </ul>
          <p className="text-sm text-gray-600">The timetable is managed and updated by ODK Tuition Center only. Students and parents cannot edit it.</p>
          <div className="mt-4">
            <p className="font-semibold">Download Timetables (PDF)</p>
            <ul className="list-disc pl-6 text-sm">
              <li><a href="#" className="text-blue-700 underline">PSLE Timetable (PDF)</a></li>
              <li><a href="#" className="text-blue-700 underline">JCE Timetable (PDF)</a></li>
              <li><a href="#" className="text-blue-700 underline">BGCSE / IGCSE Timetable (PDF)</a></li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6 grid gap-4">
          <h2 className="text-2xl font-semibold">Holiday & Exam Revision Programs</h2>
          <p>ODK Tuition Center offers special revision classes during school holidays and before examinations.</p>
          <ul className="list-disc pl-6">
            <li>Intensive revision sessions</li>
            <li>Past exam question practice</li>
            <li>Exam techniques & time management</li>
            <li>Subject-focused boot camps</li>
          </ul>
          <p className="text-sm text-gray-600">Holiday and exam revision schedules are shared via email and WhatsApp after registration.</p>
        </CardContent>
      </Card>

      <footer className="text-center text-sm text-gray-600">
        <p>📞 71125344 / 72222648 | ✉️ odkoduetse@gmail.com</p>
        <p>Facebook: ODK Consultancy</p>
      </footer>
    </div>
  );
}
