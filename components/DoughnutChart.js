'use client';

import { useEffect, useRef } from 'react';
import { Chart, ArcElement, DoughnutController, Tooltip, Legend } from 'chart.js';
import { getTotalSaved, getTotalExpenses, formatKES } from '@/lib/utils';

Chart.register(ArcElement, DoughnutController, Tooltip, Legend);

export default function DoughnutChart({ project }) {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const saved = getTotalSaved(project);
  const expenses = getTotalExpenses(project);

  useEffect(() => {
    if (!canvasRef.current) return;

    if (chartRef.current) {
      chartRef.current.destroy();
      chartRef.current = null;
    }

    chartRef.current = new Chart(canvasRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Savings', 'Expenses'],
        datasets: [{
          data: [saved, expenses],
          backgroundColor: ['#10b981', '#f87171'],
          borderWidth: 0,
          hoverOffset: 8,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        cutout: '68%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true,
              pointStyleWidth: 10,
              font: { family: 'Inter', size: 12, weight: '500' },
              color: '#6b7280',
            },
          },
          tooltip: {
            backgroundColor: '#1f2937',
            titleFont: { family: 'Inter', size: 12 },
            bodyFont: { family: 'Inter', size: 13, weight: '600' },
            padding: 12,
            cornerRadius: 12,
            callbacks: {
              label: (ctx) => ' ' + formatKES(ctx.raw),
            },
          },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [saved, expenses]);

  if (project.transactions.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4 anim-fade-up anim-stagger-5 opacity-0">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Savings vs Expenses</h3>
      <div className="relative" style={{ maxHeight: 220 }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
