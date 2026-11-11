import React, { useEffect, useState, useMemo } from 'react';
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db, seedCoursesToFirestore } from '../../services/firebase';
import { Course, Trait, TargetScores } from '../../types';
import { Save, AlertCircle, Trash2, Search, ChevronDown, X } from 'lucide-react';

const ALL_TRAITS: Trait[] = ['O', 'C', 'E', 'A', 'N'];

const DEFAULT_SCHOOLS = [
  'School of Engineering and Technology',
  'School of Business and Technology',
  'School of Built Environment',
  'School of Computing and Creative Media'
];

export default function CourseManager() {
  const [courses, setCourses] = useState<(Course & { id: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Course | null>(null);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Search & filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      let querySnapshot = await getDocs(collection(db, 'courses'));
      if (querySnapshot.empty) {
        await seedCoursesToFirestore();
        querySnapshot = await getDocs(collection(db, 'courses'));
      }
      const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...(doc.data() as Course) }));
      // Sort alphabetically
      data.sort((a, b) => a.name.localeCompare(b.name));
      setCourses(data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourseId) {
      const course = courses.find(c => c.id === selectedCourseId);
      if (course) {
        // Deep copy
        setEditForm(JSON.parse(JSON.stringify(course)));
      }
    } else {
      setEditForm(null);
    }
    setSuccessMsg('');
  }, [selectedCourseId, courses]);

  // Derive unique categories from current courses merged with defaults
  const allCategories = useMemo(() => {
    const cats = new Set<string>(DEFAULT_SCHOOLS);
    courses.forEach(c => { if (c.category) cats.add(c.category); });
    return Array.from(cats).sort();
  }, [courses]);

  // Filtered course list
  const filteredCourses = useMemo(() => {
    let result = courses;
    if (categoryFilter) {
      result = result.filter(c => c.category === categoryFilter);
    }
    if (searchTerm.trim()) {
      const lower = searchTerm.trim().toLowerCase();
      result = result.filter(c => c.name.toLowerCase().includes(lower));
    }
    return result;
  }, [courses, categoryFilter, searchTerm]);

  const handleTraitToggle = (trait: Trait) => {
    if (!editForm) return;
    const newActiveTraits = editForm.activeTraits.includes(trait)
      ? editForm.activeTraits.filter(t => t !== trait)
      : [...editForm.activeTraits, trait];
    setEditForm({ ...editForm, activeTraits: newActiveTraits });
  };

  const handleScoreChange = (trait: Trait, field: 'min' | 'max', value: number) => {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      targetScores: {
        ...editForm.targetScores,
        [trait]: {
          ...editForm.targetScores[trait],
          [field]: value
        }
      }
    });
  };

  const handleSave = async () => {
    if (!selectedCourseId || !editForm) return;
    setSaving(true);
    setSuccessMsg('');
    try {
      const docRef = doc(db, 'courses', selectedCourseId);
      // Remove id from payload
      const { id, ...updateData } = editForm as any;
      await updateDoc(docRef, updateData);
      setSuccessMsg('Course parameters updated successfully.');
      // Update local state
      setCourses(courses.map(c => c.id === selectedCourseId ? { id, ...updateData } : c));
    } catch (error) {
      console.error("Error updating course:", error);
      alert("Failed to save changes. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  // Delete handlers
  const handleDeleteClick = () => {
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedCourseId) return;
    setDeleting(true);
    try {
      await deleteDoc(doc(db, 'courses', selectedCourseId));
      setCourses(prev => prev.filter(c => c.id !== selectedCourseId));
      setSelectedCourseId(null);
      setEditForm(null);
      setDeleteModalOpen(false);
    } catch (error) {
      console.error("Error deleting course:", error);
      alert("Failed to delete course. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModalOpen(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-8 h-8 border-4 border-blue-200 border-t-[#001e40] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#001e40] font-headline">Course Threshold Management</h2>
        <p className="text-slate-500 font-body text-sm mt-1">Activate traits and adjust min/max target scores for the recommendation engine.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Course List */}
        <div className="w-full lg:w-1/3 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
            <h3 className="font-semibold text-slate-700 mb-3">Select a Course</h3>
            {/* Search */}
            <div className="relative mb-2">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#001e40]/20 focus:border-[#001e40]"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            {/* Category Filter */}
            <div className="relative">
              <select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#001e40]/20 focus:border-[#001e40] appearance-none cursor-pointer"
              >
                <option value="">All School Categories</option>
                {allCategories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
          <ul className="divide-y divide-slate-100 max-h-[600px] overflow-y-auto">
            {filteredCourses.length === 0 ? (
              <li className="px-4 py-6 text-center text-slate-400 text-sm">No courses found.</li>
            ) : (
              filteredCourses.map(course => (
                <li key={course.id}>
                  <button
                    onClick={() => setSelectedCourseId(course.id)}
                    className={`w-full text-left px-4 py-3 text-sm hover:bg-slate-50 transition-colors ${
                      selectedCourseId === course.id ? 'bg-blue-50 border-l-4 border-[#001e40] text-[#001e40] font-bold' : 'text-slate-600'
                    }`}
                  >
                    <span className="block">{course.name}</span>
                    <span className="block text-[10px] text-slate-400 mt-0.5 uppercase tracking-wider font-semibold">{course.category}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Editor Panel */}
        {editForm ? (
          <div className="w-full lg:w-2/3 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            {/* Header with delete button */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0 mr-4">
                <h3 className="text-xl font-bold text-[#001e40]">{editForm.name}</h3>
              </div>
              <button
                onClick={handleDeleteClick}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors flex-shrink-0"
                title="Remove this course"
              >
                <Trash2 className="w-4 h-4" />
                Remove
              </button>
            </div>
            <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full mb-6">
              {editForm.category}
            </span>

            {successMsg && (
              <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {successMsg}
              </div>
            )}

            <div className="space-y-6">
              <h4 className="font-bold text-slate-700 border-b pb-2">Active Traits & Target Ranges</h4>
              <p className="text-xs text-slate-500">Only traits that are checked will be evaluated by the recommendation engine. The student's score must fall between the Min and Max to avoid penalty points.</p>
              
              <div className="space-y-4">
                {ALL_TRAITS.map(trait => {
                  const isActive = editForm.activeTraits.includes(trait);
                  const target = editForm.targetScores[trait] || { min: 25, max: 35 };
                  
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
                        </label>
                        {isActive && <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">Active</span>}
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
                              onChange={(e) => handleScoreChange(trait, 'min', parseInt(e.target.value) || 0)}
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
                              onChange={(e) => handleScoreChange(trait, 'max', parseInt(e.target.value) || 0)}
                              className="w-24 px-3 py-2 border border-slate-200 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-[#001e40]"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-6 mt-6 border-t flex justify-end">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center gap-2 px-6 py-2.5 bg-[#001e40] text-white font-bold rounded-lg hover:bg-[#003366] transition-colors disabled:opacity-50"
                >
                  {saving ? (
                     <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : <Save className="w-4 h-4" />}
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full lg:w-2/3 bg-slate-50 rounded-xl border border-dashed border-slate-300 p-12 text-center text-slate-500 flex flex-col items-center justify-center">
            <AlertCircle className="w-12 h-12 text-slate-300 mb-4" />
            <p>Select a course from the list to view and edit its parameters.</p>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop blur */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={handleDeleteCancel}
          />
          {/* Modal */}
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-8 animate-[fadeInScale_0.2s_ease-out]">
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mb-5">
                <Trash2 className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-lg font-bold text-[#001e40] mb-2">Delete Course</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                Are you sure you want to delete this course? If you proceed, it will be permanently removed.
              </p>
              <div className="flex gap-3 w-full">
                <button
                  onClick={handleDeleteCancel}
                  className="flex-1 px-5 py-2.5 border border-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleDeleteConfirm}
                  disabled={deleting}
                  className="flex-1 px-5 py-2.5 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  {deleting ? 'Deleting...' : 'Confirm'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
