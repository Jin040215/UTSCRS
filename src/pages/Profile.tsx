import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db, auth } from '../services/firebase';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Calendar, GraduationCap, Trash2, ArrowLeft, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Profile() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [assessments, setAssessments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const fetchHistory = useCallback(async () => {
    if (!currentUser) return;
    setLoading(true);
    setFetchError(null);
    try {
      const q = query(
        collection(db, 'assessments'),
        where('uid', '==', currentUser.uid)
      );
      const snapshot = await getDocs(q);
      
      // Sort in JavaScript to avoid needing a Firestore Composite Index
      const fetchedData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() as any }));
      fetchedData.sort((a, b) => {
        const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : 0;
        const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : 0;
        return timeB - timeA;
      });
      
      setAssessments(fetchedData);
    } catch (err: any) {
      console.error("Error fetching history:", err);
      setFetchError('Unable to load assessment history right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const handleSignOut = async () => {
    await auth.signOut();
    navigate('/');
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this test result? This action cannot be undone.")) return;
    try {
      await deleteDoc(doc(db, 'assessments', id));
      setAssessments(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      console.error("Error deleting document:", err);
      alert("Failed to delete result.");
    }
  };

  if (!currentUser) return null;

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Navigation */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-slate-500 hover:text-[#001e40] font-bold transition-colors bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm"
          >
            <ArrowLeft size={18} />
            Back to Home
          </button>
        </motion.div>

        {/* Header Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
        >
          <div className="h-32 bg-[#001e40]"></div>
          <div className="px-8 pb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="relative -mt-12 h-24 w-24 rounded-full border-4 border-white bg-slate-100 overflow-hidden flex-shrink-0 flex items-center justify-center">
                  {currentUser.photoURL ? (
                    <img src={currentUser.photoURL} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    <User className="h-10 w-10 text-slate-400" />
                  )}
                </div>
                <div className="mt-2 sm:mt-0">
                  <h1 className="text-2xl font-bold text-[#001e40] font-headline">
                    {currentUser.displayName || 'Student Profile'}
                  </h1>
                  <p className="text-slate-500 font-body">{currentUser.email}</p>
                </div>
              </div>
              <button
                onClick={handleSignOut}
                className="mt-6 sm:mt-0 px-6 py-2.5 bg-red-50 text-red-600 font-bold rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center gap-2 h-fit"
              >
                <LogOut size={18} />
                Sign Out
              </button>
            </div>
          </div>
        </motion.div>

        {/* History List */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8"
        >
          <h2 className="text-xl font-bold text-[#001e40] font-headline mb-6 flex items-center gap-3">
            <Calendar className="text-blue-500" />
            Assessment History
          </h2>

          {loading ? (
             <div className="flex justify-center py-12">
               <div className="w-8 h-8 border-4 border-blue-200 border-t-[#001e40] rounded-full animate-spin" />
             </div>
          ) : fetchError ? (
            <div className="text-center py-12 bg-red-50 rounded-xl border border-red-200 px-6">
              <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-3" />
              <p className="text-red-700 font-medium">{fetchError}</p>
              <button onClick={fetchHistory} className="mt-4 px-6 py-2 bg-[#001e40] text-white rounded-lg font-bold">
                Retry
              </button>
            </div>
          ) : assessments.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <p className="text-slate-500">You haven't completed any assessments yet.</p>
              <button onClick={() => navigate('/')} className="mt-4 px-6 py-2 bg-[#001e40] text-white rounded-lg font-bold">
                Take Assessment
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {assessments.map((record) => (
                <div key={record.id} className="p-5 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        {record.createdAt?.toDate ? record.createdAt.toDate().toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Recent'}
                      </span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                        {record.suitabilityPercentage}% Match
                      </span>
                    </div>
                    <h3 className="font-bold text-[#001e40] flex items-center gap-2">
                      <GraduationCap className="text-blue-500" size={18} />
                      {record.topMatch?.course}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between md:justify-end gap-2 md:gap-4 mt-4 md:mt-0 w-full md:w-auto">
                    <div className="font-mono text-xs text-slate-500 bg-slate-50 border border-slate-200 px-2 py-1.5 md:px-3 md:py-2 rounded-lg flex flex-wrap gap-1 md:gap-3 flex-1 md:flex-none">
                      <span title="Openness">O:{record.oceanScores?.O}</span>
                      <span title="Conscientiousness">C:{record.oceanScores?.C}</span>
                      <span title="Extraversion">E:{record.oceanScores?.E}</span>
                      <span title="Agreeableness">A:{record.oceanScores?.A}</span>
                      <span title="Neuroticism">N:{record.oceanScores?.N}</span>
                    </div>
                    <button 
                      onClick={() => handleDelete(record.id)}
                      className="p-2 text-red-500 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors border border-transparent hover:border-red-100"
                      title="Delete Result"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
