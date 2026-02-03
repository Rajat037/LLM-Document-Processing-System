import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import type { Donation, NGO, Streak } from '../types';
import donationsData from '../data/donations.json';
import ngosData from '../data/ngos.json';
import streakData from '../data/streaks.json';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [selectedNGO, setSelectedNGO] = useState('');
  const [gratitudeMessage, setGratitudeMessage] = useState('');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const donations: Donation[] = donationsData.donations;
  const ngos: NGO[] = ngosData.ngos;
  const streak: Streak = streakData.streak;

  // Calculate donation statistics
  const totalDonations = donations.reduce((sum, donation) => sum + donation.amount, 0);
  const donationCount = donations.length;

  // Prepare chart data
  const chartData = {
    labels: donations.map(d => new Date(d.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Donation Amount ($)',
        data: donations.map(d => d.amount),
        fill: false,
        borderColor: 'rgb(219, 39, 119)',
        tension: 0.1
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Donation History'
      }
    }
  };

  const handleGratitudeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the email using EmailJS
    // For now, we'll just show an alert
    alert('Gratitude message sent!');
    setGratitudeMessage('');
    setSelectedNGO('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Welcome back, {user.email}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Donation Summary Card */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Donation Summary</h2>
          <div className="space-y-2">
            <p className="text-gray-600">Total Amount: <span className="font-bold text-pink-600">${totalDonations}</span></p>
            <p className="text-gray-600">Number of Donations: <span className="font-bold text-pink-600">{donationCount}</span></p>
          </div>
        </div>

        {/* Kindness Score Card */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Kindness Score</h2>
          <div className="space-y-2">
            <p className="text-gray-600">Current Streak: <span className="font-bold text-pink-600">{streak.current} days</span></p>
            <p className="text-gray-600">Best Streak: <span className="font-bold text-pink-600">{streak.best} days</span></p>
            <p className="text-gray-600">Total Score: <span className="font-bold text-pink-600">{streak.score} points</span></p>
          </div>
        </div>

        {/* Send Gratitude Card */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Send Gratitude</h2>
          <form onSubmit={handleGratitudeSubmit} className="space-y-4">
            <div>
              <select
                value={selectedNGO}
                onChange={(e) => setSelectedNGO(e.target.value)}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500"
                required
              >
                <option value="">Select NGO</option>
                {ngos.map(ngo => (
                  <option key={ngo.id} value={ngo.id}>{ngo.name}</option>
                ))}
              </select>
            </div>
            <div>
              <textarea
                value={gratitudeMessage}
                onChange={(e) => setGratitudeMessage(e.target.value)}
                placeholder="Write your message..."
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500"
                rows={3}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Donation Chart */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <Line options={chartOptions} data={chartData} />
      </div>
    </div>
  );
};

export default Dashboard;