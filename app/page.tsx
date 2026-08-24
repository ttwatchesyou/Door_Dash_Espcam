'use client';

import { useState, useEffect } from 'react';

interface LogItem {
  id: number;
  time: string;
  direction: string;
  total: number;
  image: string;
}

const GOOGLE_APP_URL = "/api/data";
export default function Home() {
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentTotal, setCurrentTotal] = useState<number>(0);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(GOOGLE_APP_URL);
      const data = await res.json();

      // ตรวจสอบว่าเป็น Array หรือไม่ก่อนนำไปใช้
      if (Array.isArray(data)) {
        const reversedData = [...data].reverse();
        setLogs(reversedData);
        if (reversedData.length > 0) {
          setCurrentTotal(reversedData[0].total);
        }
      } else {
        console.error("Data received is not an array:", data);
        setLogs([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000); // Auto-refresh ทุกๆ 10 วินาที
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700">
          <div>
            <h1 className="text-2xl font-bold text-white">📷 Smart Door Tracker</h1>
            <p className="text-slate-400 text-sm mt-1">ระบบบันทึกคนเข้า-ออกพร้อมภาพถ่ายอัตโนมัติ</p>
          </div>
          <button
            onClick={fetchData}
            disabled={loading}
            className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white px-5 py-2.5 rounded-xl font-medium transition flex items-center gap-2"
          >
            {loading ? '🔄 กำลังอัปเดต...' : '🔄 ดึงข้อมูลใหม่'}
          </button>
        </div>

        {/* Counter Card */}
        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 p-6 rounded-2xl border border-blue-500/30 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
          <div>
            <p className="text-blue-300 font-medium">จำนวนคนอยู่ในพื้นที่ขณะนี้</p>
            <h2 className="text-5xl font-extrabold text-white mt-2">{currentTotal} <span className="text-xl font-normal text-slate-300">คน</span></h2>
          </div>
          <div className="mt-4 md:mt-0 text-xs text-slate-400 bg-slate-800/80 px-4 py-2 rounded-lg border border-slate-700">
            อัปเดตล่าสุด: {logs[0]?.time || '-'}
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-slate-800 rounded-2xl shadow-lg border border-slate-700 overflow-hidden">
          <div className="p-4 border-b border-slate-700">
            <h3 className="font-semibold text-slate-200">ประวัติการตรวจจับล่าสุด</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/50 text-slate-400 text-sm">
                  <th className="p-4">เวลา</th>
                  <th className="p-4">สถานะ</th>
                  <th className="p-4">ยอดรวม</th>
                  <th className="p-4">ภาพถ่าย</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50 text-sm">
                {logs.length === 0 && !loading ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-slate-500">ยังไม่มีข้อมูลการตรวจจับ</td>
                  </tr>
                ) : (
                  logs.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-700/30 transition">
                      <td className="p-4 whitespace-nowrap text-slate-300">{item.time}</td>
                      <td className="p-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.direction.includes('IN')
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                        }`}>
                          {item.direction}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-slate-200">{item.total}</td>
                      <td className="p-4">
                        {item.image ? (
                          <a href={item.image} target="_blank" rel="noreferrer" className="block w-24 h-16 relative rounded-lg overflow-hidden border border-slate-600 hover:scale-105 transition">
                            {/* eslint-disable-next-html-element-suppression */}
                            <img src={item.image} alt="capture" className="w-full h-full object-cover" />
                          </a>
                        ) : (
                          <span className="text-slate-500">ไม่มีรูป</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </main>
  );
}