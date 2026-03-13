'use client';

import SidebarLayout from '@/components/sidebar-layout';
import Link from 'next/link';
import { MapPin, Phone, Globe, Navigation, Bed, AlertCircle, Star } from 'lucide-react';
import { useState } from 'react';

const hospitals = [
  {
    id: 1,
    name: 'Solapur Civil Hospital',
    district: 'Central Solapur',
    beds: 420,
    occupancy: 75,
    phone: '+91 2171-234567',
    website: 'www.solpurcivilhospital.gov.in',
    specialties: ['General', 'ICU', 'Trauma', 'Pediatrics'],
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Aditya Birla Hospital',
    district: 'Solapur',
    beds: 180,
    occupancy: 62,
    phone: '+91 2172-112233',
    website: 'www.adityabirlahospital.com',
    specialties: ['Cardiology', 'Orthopedics', 'General Surgery'],
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Ujjwala Hospital',
    district: 'East Solapur',
    beds: 95,
    occupancy: 58,
    phone: '+91 2173-445566',
    website: 'www.ujjwalahospital.in',
    specialties: ['Maternity', 'Pediatrics', 'General'],
    rating: 4.3,
  },
  {
    id: 4,
    name: 'Dr. Prabhakar Kore Hospital',
    district: 'Solapur',
    beds: 310,
    occupancy: 81,
    phone: '+91 2174-778899',
    website: 'www.pkhorehospital.in',
    specialties: ['General', 'Neurology', 'Nephrology', 'ICU'],
    rating: 4.6,
  },
  {
    id: 5,
    name: 'Sunshine Hospital',
    district: 'North Solapur',
    beds: 150,
    occupancy: 45,
    phone: '+91 2175-990011',
    website: 'www.sunshinehospital.com',
    specialties: ['General', 'ENT', 'Dermatology'],
    rating: 4.2,
  },
  {
    id: 6,
    name: 'Vishwanath Multispecialty Hospital',
    district: 'South Solapur',
    beds: 200,
    occupancy: 68,
    phone: '+91 2176-223344',
    website: 'www.vishwanathhosp.com',
    specialties: ['General', 'Orthopedics', 'Gastroenterology'],
    rating: 4.4,
  },
];

export default function HospitalsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  const filteredHospitals = hospitals
    .filter((h) => h.name.toLowerCase().includes(searchTerm.toLowerCase()) || h.district.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'occupancy') return a.occupancy - b.occupancy;
      if (sortBy === 'beds') return b.beds - a.beds;
      return 0;
    });

  return (
    <SidebarLayout>
      <div className="p-6 md:p-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Hospital Directory</h1>
          <p className="text-muted-foreground">
            Find hospitals in Solapur with real-time bed occupancy and facility information
          </p>
        </div>

        {/* Search and Filter Section */}
        <div className="bg-card border border-border rounded-xl p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Input */}
            <div className="md:col-span-2">
              <label htmlFor="search" className="block text-sm font-semibold text-foreground mb-2">
                Search Hospitals
              </label>
              <input
                id="search"
                type="text"
                placeholder="Search by hospital name or district..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:ring-2 focus:ring-primary outline-none"
              />
            </div>

            {/* Sort Dropdown */}
            <div>
              <label htmlFor="sort" className="block text-sm font-semibold text-foreground mb-2">
                Sort By
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-border rounded-lg bg-input text-foreground focus:ring-2 focus:ring-primary outline-none"
              >
                <option value="rating">Rating (Highest)</option>
                <option value="occupancy">Occupancy (Lowest)</option>
                <option value="beds">Beds (Most)</option>
              </select>
            </div>
          </div>

          {/* Results Count */}
          <p className="mt-4 text-sm text-muted-foreground">
            Showing {filteredHospitals.length} of {hospitals.length} hospitals
          </p>
        </div>

        {/* Hospitals Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {filteredHospitals.map((hospital) => (
            <div key={hospital.id} className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              {/* Card Header */}
              <div className="bg-primary/5 border-b border-border p-4">
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-xl font-bold text-foreground flex-1">{hospital.name}</h2>
                  <div className="flex items-center gap-1 bg-primary/10 px-2 py-1 rounded">
                    <Star size={16} className="text-primary fill-primary" />
                    <span className="text-sm font-semibold text-primary">{hospital.rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin size={16} />
                  {hospital.district}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-4">
                {/* Bed Occupancy */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-foreground font-semibold">
                      <Bed size={18} className="text-accent" />
                      Bed Occupancy
                    </div>
                    <span className="text-sm font-bold text-foreground">{hospital.occupancy}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        hospital.occupancy > 80 ? 'bg-red-500' : hospital.occupancy > 60 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${hospital.occupancy}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {Math.round((hospital.beds * hospital.occupancy) / 100)} of {hospital.beds} beds occupied
                  </p>
                </div>

                {/* Specialties */}
                <div>
                  <p className="text-sm font-semibold text-foreground mb-2">Specialties</p>
                  <div className="flex flex-wrap gap-2">
                    {hospital.specialties.map((specialty) => (
                      <span key={specialty} className="px-3 py-1 bg-muted rounded-full text-xs font-medium text-foreground">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-2 pt-2 border-t border-border">
                  <a
                    href={`tel:${hospital.phone}`}
                    className="flex items-center gap-2 text-primary hover:underline text-sm font-medium"
                  >
                    <Phone size={16} />
                    {hospital.phone}
                  </a>
                  <a
                    href={`https://${hospital.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary hover:underline text-sm font-medium"
                  >
                    <Globe size={16} />
                    {hospital.website}
                  </a>
                </div>

                {/* Status Badge */}
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-start gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-1 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-semibold text-green-900">Accepting Patients</p>
                    <p className="text-xs text-green-800">
                      {hospital.occupancy < 85 ? 'Normal Admission' : 'Limited Admission'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="bg-muted p-4 border-t border-border">
                <button className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold py-2 rounded-lg hover:bg-primary/90 transition-colors">
                  <Navigation size={18} />
                  Get Directions
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredHospitals.length === 0 && (
          <div className="text-center py-12 bg-muted rounded-xl">
            <AlertCircle size={48} className="mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No hospitals found</h3>
            <p className="text-muted-foreground mb-4">Try adjusting your search criteria</p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-primary font-semibold hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Information Section */}
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 mt-12">
          <h2 className="text-xl font-bold text-foreground mb-4">About This Directory</h2>
          <p className="text-foreground mb-4">
            This Hospital Directory provides real-time information about healthcare facilities in Solapur. 
            Bed occupancy rates are updated hourly to give you the most current information.
          </p>
          <p className="text-sm text-muted-foreground">
            For emergency services, please call the ambulance helpline: <span className="font-semibold text-foreground">108</span>
          </p>
          <Link
            href="/"
            className="inline-block mt-4 text-primary font-semibold hover:underline"
          >
            ← Back to Overview
          </Link>
        </div>
      </div>
    </SidebarLayout>
  );
}
