import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-red-700 rounded-full flex items-center justify-center text-white text-xs font-bold">DS</div>
              <span className="text-lg font-bold text-gray-900">Market Intelligence</span>
            </div>
            <p className="text-sm text-gray-600 max-w-md">
              A collaborative platform for FMCG analysts and interns to study market trends and field insights. 
              Built for internal research and field insight sharing.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="https://www.dsgroup.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-600 hover:text-red-700">DS Group Official</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-700">FMCG Reports</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-700">Market Analysis</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-700">Help Center</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-700">Contact Admin</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-red-700">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Market Intelligence. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <span className="text-xs text-gray-400 italic">Internal Use Only</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
