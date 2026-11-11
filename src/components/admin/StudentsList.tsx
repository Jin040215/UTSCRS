import React, { useEffect, useState, useMemo } from 'react';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { Search } from 'lucide-react';

export default function StudentsList() {
  const [assessments, setAssessments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchAssessments = async () => {
      try {
        const q = query(collection(db, 'assessments'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setAssessments(data);
      } catch (error) {
        console.error("Error fetching assessments:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAssessments();
  }, []);

  const filteredAssessments = useMemo(() => {
    if (!searchTerm) return assessments;
    const lowerSearch = searchTerm.toLowerCase();
    return assessments.filter(a => 
      (a.displayName?.toLowerCase() || '').includes(lowerSearch) ||
      (a.demographics?.name?.toLowerCase() || '').includes(lowerSearch)
    );
  }, [assessments, searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#001e40] font-headline">Students' Results</h2>
          <p className="text-slate-500 font-body text-sm mt-1">Monitor all completed personality assessments.</p>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search by student name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-[#001e40]/20 focus:border-[#001e40]"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left font-semibold text-slate-700 uppercase tracking-wider">Student Name</th>
                <th scope="col" className="px-6 py-4 text-left font-semibold text-slate-700 uppercase tracking-wider">Demographics</th>
                <th scope="col" className="px-6 py-4 text-left font-semibold text-slate-700 uppercase tracking-wider">Vector (O,C,E,A,N)</th>
                <th scope="col" className="px-6 py-4 text-left font-semibold text-slate-700 uppercase tracking-wider">Top Recommended Courses</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex justify-center mb-2">
                      <div className="w-6 h-6 border-2 border-blue-200 border-t-[#001e40] rounded-full animate-spin" />
                    </div>
                    Loading records...
                  </td>
                </tr>
              ) : filteredAssessments.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                    No matching assessment records found.
                  </td>
                </tr>
              ) : (
                filteredAssessments.map((record) => {
                  const genderDisplay = record.demographics?.gender === 'None' ? 'Prefer not to say' : (record.demographics?.gender || 'Unknown');
                  return (
                    <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-[#001e40]">
                        {record.displayName || record.demographics?.name || 'Unknown Student'}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {record.demographics?.age} yrs &bull; {genderDisplay} &bull; {record.demographics?.qualification}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-slate-600 font-mono text-xs">
                        O:{record.oceanScores?.O} C:{record.oceanScores?.C} E:{record.oceanScores?.E} A:{record.oceanScores?.A} N:{record.oceanScores?.N}
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        <ul className="list-disc pl-4 space-y-1">
                          {record.top3Matches?.map((match: any, idx: number) => (
                            <li key={idx} className={idx === 0 ? "font-bold text-[#001e40]" : ""}>
                              {match.course} <span className="text-xs text-emerald-600 font-semibold ml-1">({match.matchPercentage}%)</span>
                            </li>
                          )) || (
                            <li className="font-bold text-[#001e40]">
                              {record.topMatch?.course} <span className="text-xs text-emerald-600 font-semibold ml-1">({record.suitabilityPercentage}%)</span>
                            </li>
                          )}
                        </ul>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
