import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BookOpen, FlaskConical, GraduationCap } from "lucide-react";

export default function ChemistryTeachingSite() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto text-center py-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
          A Level Chemistry, Made Simple
        </h1>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-4">
          By <span className="font-semibold">Dr. Oluwafemi Aina</span>
        </p>
        <p className="text-md text-slate-600 max-w-3xl mx-auto mb-8">
          Clear explanations, structured lessons, practical mastery, and exam-focused guidance
          for <strong>all A-Level Chemistry boards</strong> — Cambridge, AQA, OCR, and Edexcel.
        </p>
        <Button className="text-lg px-6 py-3 rounded-2xl">
          Start Learning
        </Button>
      </motion.section>

      {/* Lessons Overview */}
      <section className="max-w-6xl mx-auto mt-12">
        <h2 className="text-3xl font-bold text-slate-800 text-center mb-8">Core A-Level Chemistry Lessons</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Physical Chemistry</h3>
              <ul className="text-slate-600 list-disc ml-5 space-y-1">
                <li>Atomic Structure</li>
                <li>Amount of Substance</li>
                <li>Energetics</li>
                <li>Kinetics</li>
                <li>Chemical Equilibrium</li>
                <li>Electrochemistry</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Organic Chemistry</h3>
              <ul className="text-slate-600 list-disc ml-5 space-y-1">
                <li>Alkanes to Aromatics</li>
                <li>Halogenoalkanes</li>
                <li>Alcohols, Aldehydes & Ketones</li>
                <li>Carboxylic Acids & Derivatives</li>
                <li>Reaction Mechanisms</li>
                <li>Spectroscopy (IR, NMR, MS)</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6">
              <h3 className="text-xl font-semibold mb-2">Inorganic Chemistry</h3>
              <ul className="text-slate-600 list-disc ml-5 space-y-1">
                <li>Periodicity</li>
                <li>Group 2, 7 & 18</li>
                <li>Transition Metals</li>
                <li>Redox Chemistry</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 mt-16">
        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6 text-center">
            <BookOpen className="mx-auto h-10 w-10 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Structured Lessons</h3>
            <p className="text-slate-600">
              Lessons aligned to all major A-Level exam boards with clear progression.
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6 text-center">
            <FlaskConical className="mx-auto h-10 w-10 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Practicals & Skills</h3>
            <p className="text-slate-600">
              Core practicals explained with safety notes and examiner expectations.
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md">
          <CardContent className="p-6 text-center">
            <GraduationCap className="mx-auto h-10 w-10 text-purple-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Exam Success</h3>
            <p className="text-slate-600">
              Worked examples, past questions, and common mistakes explained clearly.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="text-center text-slate-500 mt-20">
        © {new Date().getFullYear()} Dr. Oluwafemi Aina | A Level Chemistry (All Boards)
      </footer>
    </div>
  );
}
