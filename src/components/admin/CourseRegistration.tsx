import React, { useEffect, useState } from 'react';
import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { Course, Trait, TargetScores } from '../../types';
import { PlusCircle, CheckCircle, ChevronDown } from 'lucide-react';

const ALL_TRAITS: Trait[] = ['O', 'C', 'E', 'A', 'N'];
const TRAIT_LABELS: Record<Trait, string> = {
  O: 'Openness',
  C: 'Conscientiousness',
  E: 'Extraversion',
  A: 'Agreeableness',
  N: 'Neuroticism'
};

const DEFAULT_SCHOOLS = [
  'School of Engineering and Technology',
  'School of Business and Technology',
  'School of Built Environment',
  'School of Computing and Creative Media'
];

const defaultTargetScores = (): TargetScores => ({
  O: { min: 25, max: 35 },
  C: { min: 25, max: 35 },
  E: { min: 25, max: 35 },
  A: { min: 25, max: 35 },
  N: { min: 25, max: 35 }
});

export default function CourseRegistration() {
  const [schoolCategory, setSchoolCategory] = useState('');
  const [isNewSchool, setIsNewSchool] = useState(false);
  const [newSchoolName, setNewSchoolName] = useState('');
  const [courseName, setCourseName] = useState('');
  const [activeTraits, setActiveTraits] = useState<Trait[]>([]);
  const [targetScores, setTargetScores] = useState<TargetScores>(defaultTargetScores());
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [existingCourses, setExistingCourses] = useState<string[]>([]);
  const [existingCategories, setExistingCategories] = useState<string[]>([]);
  const [courseNameError, setCourseNameError] = useState('');
  const [schoolNameError, setSchoolNameError] = useState('');

  useEffect(() => {
    const fetchExisting = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'courses'));
        const names: string[] = [];
        const categories = new Set<string>();
        querySnapshot.docs.forEach(doc => {
          const data = doc.data() as Course;
          names.push(data.name.toLowerCase());
          if (data.category) categories.add(data.category);
        });
        setExistingCourses(names);
        // Merge default schools with any dynamic ones from Firestore
        const merged = new Set([...DEFAULT_SCHOOLS, ...categories]);
        setExistingCategories(Array.from(merged).sort());
      } catch (error) {
        console.error('Error fetching existing courses:', error);
      }
    };
    fetchExisting();
  }, []);

  // Validate course name uniqueness
  useEffect(() => {
    if (courseName.trim() && existingCourses.includes(courseName.trim().toLowerCase())) {
      setCourseNameError('The course name already exists.');
    } else {
      setCourseNameError('');
    }
  }, [courseName, existingCourses]);

  // Validate school name uniqueness when creating a new one
  useEffect(() => {
    if (isNewSchool && newSchoolName.trim() && existingCategories.some(c => c.toLowerCase() === newSchoolName.trim().toLowerCase())) {
      setSchoolNameError('The school category already exists.');
    } else {
      setSchoolNameError('');
    }
  }, [newSchoolName, isNewSchool, existingCategories]);

  const handleSchoolSelect = (value: string) => {
    if (value === '__new__') {
      setIsNewSchool(true);
      setSchoolCategory('');
      setNewSchoolName('');
    } else {
      setIsNewSchool(false);
      setSchoolCategory(value);
      setNewSchoolName('');
      setSchoolNameError('');
    }
    setSuccessMsg('');
  };

  const handleTraitToggle = (trait: Trait) => {
    setActiveTraits(prev =>
      prev.includes(trait) ? prev.filter(t => t !== trait) : [...prev, trait]
    );
  };

  const handleScoreChange = (trait: Trait, field: 'min' | 'max', value: number) => {
    setTargetScores(prev => ({
      ...prev,
      [trait]: { ...prev[trait], [field]: value }
    }));
  };

  const resolvedCategory = isNewSchool ? newSchoolName.trim() : schoolCategory;

  const canSave =
    resolvedCategory.length > 0 &&
    courseName.trim().length > 0 &&
    !courseNameError &&
    !schoolNameError &&
    !saving;

  const handleCreate = async () => {
    if (!canSave) return;
    setSaving(true);
    setSuccessMsg('');
    try {
      const newCourse: Course = {
        name: courseName.trim(),
        category: resolvedCategory,
        activeTraits,
        targetScores
      };
      await addDoc(collection(db, 'courses'), newCourse);
      setSuccessMsg(`"${courseName.trim()}" has been created successfully!`);
      // Update local caches
      setExistingCourses(prev => [...prev, courseName.trim().toLowerCase()]);
      if (isNewSchool) {
        setExistingCategories(prev => [...prev, resolvedCategory].sort());
      }
      // Reset form
      setCourseName('');
      setActiveTraits([]);
      setTargetScores(defaultTargetScores());
      setSchoolCategory('');
      setIsNewSchool(false);
      setNewSchoolName('');
    } catch (error) {
      console.error('Error creating course:', error);
      alert('Failed to create course. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#001e40] font-headline">Course Registration</h2>
        <p className="text-slate-500 font-body text-sm mt-1">Register a new degree course into the recommendation system.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 lg:p-8 max-w-3xl">
        {successMsg && (
          <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg text-sm flex items-center gap-2 border border-green-200">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            {successMsg}
          </div>
        )}

        <div className="space-y-6">
          {/* School Category */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">School Category <span className="text-red-400">*</span></label>
            <div className="relative">
              <select
                value={isNewSchool ? '__new__' : schoolCategory}
                onChange={e => handleSchoolSelect(e.target.value)}
                className="w-full px-4 py-3 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#001e40]/20 focus:border-[#001e40] appearance-none cursor-pointer"
              >
                <option value="">Select a school category...</option>
                {existingCategories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
                <option value="__new__">＋ Create a new school category</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* New School Name (conditional) */}
          {isNewSchool && (
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">School Name <span className="text-red-400">*</span></label>
              <input
                type="text"
                value={newSchoolName}
                onChange={e => setNewSchoolName(e.target.value)}
                placeholder="e.g. School of Business and Management"
                className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#001e40]/20 focus:border-[#001e40] ${
                  schoolNameError ? 'border-red-300 bg-red-50/50' : 'border-slate-200'
                }`}
              />
              {schoolNameError && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{schoolNameError}</p>
              )}
            </div>
          )}

          {/* Course Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Course Name <span className="text-red-400">*</span></label>
            <input
              type="text"
              value={courseName}
              onChange={e => setCourseName(e.target.value)}
              placeholder="e.g. Bachelor of Finance (Honours)"
              className={`w-full px-4 py-3 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#001e40]/20 focus:border-[#001e40] ${
                courseNameError ? 'border-red-300 bg-red-50/50' : 'border-slate-200'
              }`}
            />
            {courseNameError && (
              <p className="mt-1.5 text-xs text-red-500 font-medium">{courseNameError}</p>
            )}
          </div>

          {/* Threshold Section */}
          <div>
            <h4 className="font-bold text-slate-700 border-b pb-2 mb-2">Threshold</h4>
            <p className="text-xs text-slate-500 mb-4">Toggle traits to activate them. Only active traits will be evaluated by the recommendation engine.</p>
            <div className="space-y-4">
              {ALL_TRAITS.map(trait => {
                const isActive = activeTraits.includes(trait);
                const target = targetScores[trait];
                return (
                  <div key={trait} className={`p-4 rounded-lg border transition-all ${isActive ? 'border-blue-200 bg-blue-50/30' : 'border-slate-100 bg-slate-50 opacity-75'}`}>
                    <div className="flex items-center justify-between mb-3">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isActive}
                          onChange={() => handleTraitToggle(trait)}
                          className="w-4 h-4 text-[#001e40] rounded border-slate-300 focus:ring-[#001e40]"
                        />
                        <span className="font-bold text-slate-800">Trait {trait}</span>
                        <span className="text-xs text-slate-400">({TRAIT_LABELS[trait]})</span>
                      </label>
                      {isActive ? (
                        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Active</span>
                      ) : (
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Inactive</span>
                      )}
                    </div>

                    {isActive && (
                      <div className="flex gap-4 items-center pl-7">
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1">Target Min</label>
                          <input
                            type="number"
                            min="10"
                            max="50"
                            value={target.min}
                            onChange={e => handleScoreChange(trait, 'min', parseInt(e.target.value) || 0)}
                            className="w-24 px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-[#001e40]"
                          />
                        </div>
                        <div className="text-slate-400 font-medium">-</div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-500 mb-1">Target Max</label>
                          <input
                            type="number"
                            min="10"
                            max="50"
                            value={target.max}
                            onChange={e => handleScoreChange(trait, 'max', parseInt(e.target.value) || 0)}
                            className="w-24 px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-[#001e40]"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Create Button */}
          <div className="pt-6 mt-2 border-t flex justify-end">
            <button
              onClick={handleCreate}
              disabled={!canSave}
              className="flex items-center gap-2 px-6 py-3 bg-[#001e40] text-white font-bold rounded-lg hover:bg-[#003366] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {saving ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <PlusCircle className="w-4 h-4" />
              )}
              {saving ? 'Creating...' : 'Create New Course'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
