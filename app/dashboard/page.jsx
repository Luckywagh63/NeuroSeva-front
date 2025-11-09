"use client";
import { useState, useEffect } from 'react';
import NeuroDriftDashboard from '@/components/NeuroDriftDashboard';
import EmotionAnalysisWidget from '@/components/EmotionAnalysisWidget';
import NeuroAgeCard from '@/components/NeuroAgeCard';
import NeuroCoachChat from '@/components/NeuroCoachChat';
import NeuroRiskRadar from '@/components/NeuroRiskRadar';
import CareNetworkDashboard from '@/components/CareNetworkDashboard';
import HealthPassport from '@/components/HealthPassport';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

export default function DashboardPage() {
  const [userId, setUserId] = useState(null);
  const [baseAge, setBaseAge] = useState(30);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const auth = getAuth();
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        if (user) {
          setUserId(user.uid);
        } else {
          setUserId('demo-user-123');
        }
        setLoading(false);
      });
      return () => unsubscribe();
    } catch (error) {
      setUserId('demo-user-123');
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-4 border-teal-600 mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Cognitive Dashboard</h1>
          <p className="text-gray-600">Comprehensive view of your cognitive health</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* NeuroAge Card */}
          <div className="lg:col-span-1">
            <NeuroAgeCard userId={userId} baseAge={baseAge} region="global" />
          </div>

          {/* Emotion Analysis */}
          <div className="lg:col-span-2">
            <EmotionAnalysisWidget />
          </div>
        </div>

        {/* NeuroCoach Chat */}
        <div className="mb-6">
          <NeuroCoachChat userId={userId} />
        </div>

        {/* NeuroRisk Radar */}
        <div className="mb-6">
          <NeuroRiskRadar userId={userId} />
        </div>

        {/* NeuroDrift Dashboard */}
        <div className="mb-6">
          <NeuroDriftDashboard userId={userId} />
        </div>

        {/* CareNetwork Dashboard */}
        <div className="mb-6">
          <CareNetworkDashboard patientId={userId} userRole="patient" />
        </div>

        {/* Health Passport */}
        <div className="mb-6">
          <HealthPassport userId={userId} />
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4">
          <a
            href="/games/memory-match"
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all text-center"
          >
            <div className="text-4xl mb-3">🧠</div>
            <h3 className="font-bold text-gray-900 mb-2">Memory Match</h3>
            <p className="text-sm text-gray-600">Test your short-term recall</p>
          </a>
          <a
            href="/game"
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all text-center"
          >
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-bold text-gray-900 mb-2">Stroop Test</h3>
            <p className="text-sm text-gray-600">Cognitive speed test</p>
          </a>
          <a
            href="/speech"
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all text-center"
          >
            <div className="text-4xl mb-3">🎤</div>
            <h3 className="font-bold text-gray-900 mb-2">Speech Analysis</h3>
            <p className="text-sm text-gray-600">Voice pattern assessment</p>
          </a>
          <a
            href="/face"
            className="bg-white rounded-xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all text-center"
          >
            <div className="text-4xl mb-3">📷</div>
            <h3 className="font-bold text-gray-900 mb-2">Facial Analysis</h3>
            <p className="text-sm text-gray-600">Face recognition test</p>
          </a>
        </div>
      </div>
    </div>
  );
}

