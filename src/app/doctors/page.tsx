"use client";

import { useState } from "react";

type Doctor = {
  id: number;
  name: string;
  specialty: string;
  qualifications: string;
  hospital: string;
  location: string;
  experience: number;
  fee: number;
  available: boolean;
  rating: number;
  reviews: number;
  image: string;
};

const doctors: Doctor[] = [
  {
    id: 1,
    name: "ডা. মোহাম্মদ রফিকুল ইসলাম",
    specialty: "মেডিসিন বিশেষজ্ঞ",
    qualifications: "MBBS, FCPS (Medicine)",
    hospital: "ঢাকা মেডিকেল কলেজ হাসপাতাল",
    location: "ঢাকা",
    experience: 15,
    fee: 800,
    available: true,
    rating: 4.8,
    reviews: 234,
    image: "রই",
  },
  {
    id: 2,
    name: "ডা. ফারহানা আক্তার",
    specialty: "শিশু বিশেষজ্ঞ",
    qualifications: "MBBS, DCH, FCPS (Paediatrics)",
    hospital: "শিশু স্বাস্থ্য ইনস্টিটিউট",
    location: "ঢাকা",
    experience: 12,
    fee: 700,
    available: true,
    rating: 4.9,
    reviews: 189,
    image: "ফআ",
  },
  {
    id: 3,
    name: "ডা. আবদুল করিম",
    specialty: "হৃদরোগ বিশেষজ্ঞ",
    qualifications: "MBBS, MD (Cardiology)",
    hospital: "ন্যাশনাল হার্ট ফাউন্ডেশন",
    location: "ঢাকা",
    experience: 20,
    fee: 1200,
    available: false,
    rating: 4.7,
    reviews: 312,
    image: "আক",
  },
  {
    id: 4,
    name: "ডা. সুমাইয়া খানম",
    specialty: "চর্মরোগ বিশেষজ্ঞ",
    qualifications: "MBBS, DDV",
    hospital: "পপুলার মেডিকেল কলেজ",
    location: "ঢাকা",
    experience: 8,
    fee: 600,
    available: true,
    rating: 4.6,
    reviews: 145,
    image: "সখ",
  },
  {
    id: 5,
    name: "ডা. মাহমুদুল হাসান",
    specialty: "অর্থোপেডিক সার্জন",
    qualifications: "MBBS, MS (Ortho)",
    hospital: "ঢাকা অর্থোপেডিক হাসপাতাল",
    location: "ঢাকা",
    experience: 17,
    fee: 1000,
    available: true,
    rating: 4.8,
    reviews: 278,
    image: "মহ",
  },
  {
    id: 6,
    name: "ডা. নাসরিন সুলতানা",
    specialty: "স্ত্রীরোগ বিশেষজ্ঞ",
    qualifications: "MBBS, FCPS (Gynae)",
    hospital: "মা ও শিশু হাসপাতাল",
    location: "চট্টগ্রাম",
    experience: 14,
    fee: 800,
    available: true,
    rating: 4.9,
    reviews: 401,
    image: "নস",
  },
  {
    id: 7,
    name: "ডা. তারেক আহমেদ",
    specialty: "নাক-কান-গলা বিশেষজ্ঞ",
    qualifications: "MBBS, DLO, MS (ENT)",
    hospital: "সিলেট এমএজি ওসমানী মেডিকেল",
    location: "সিলেট",
    experience: 11,
    fee: 600,
    available: true,
    rating: 4.5,
    reviews: 98,
    image: "তআ",
  },
  {
    id: 8,
    name: "ডা. রেহানা পারভীন",
    specialty: "ডায়াবেটিস ও হরমোন বিশেষজ্ঞ",
    qualifications: "MBBS, MD (Endocrinology)",
    hospital: "বারডেম হাসপাতাল",
    location: "ঢাকা",
    experience: 16,
    fee: 900,
    available: false,
    rating: 4.7,
    reviews: 267,
    image: "রপ",
  },
  {
    id: 9,
    name: "ডা. ইমরান হোসেন",
    specialty: "নিউরোলজি বিশেষজ্ঞ",
    qualifications: "MBBS, MD (Neurology)",
    hospital: "রাজশাহী মেডিকেল কলেজ",
    location: "রাজশাহী",
    experience: 13,
    fee: 800,
    available: true,
    rating: 4.6,
    reviews: 156,
    image: "ইহ",
  },
  {
    id: 10,
    name: "ডা. শাহনাজ বেগম",
    specialty: "চক্ষু বিশেষজ্ঞ",
    qualifications: "MBBS, DO, MS (Ophthalmology)",
    hospital: "ইসলামী ব্যাংক হাসপাতাল",
    location: "খুলনা",
    experience: 9,
    fee: 500,
    available: true,
    rating: 4.8,
    reviews: 203,
    image: "শব",
  },
  {
    id: 11,
    name: "ডা. কামরুল ইসলাম",
    specialty: "সাধারণ চিকিৎসক",
    qualifications: "MBBS, MCGP",
    hospital: "উপজেলা স্বাস্থ্য কমপ্লেক্স",
    location: "ময়মনসিংহ",
    experience: 7,
    fee: 300,
    available: true,
    rating: 4.4,
    reviews: 87,
    image: "কই",
  },
  {
    id: 12,
    name: "ডা. মনিরা ইসলাম",
    specialty: "মানসিক স্বাস্থ্য বিশেষজ্ঞ",
    qualifications: "MBBS, MD (Psychiatry)",
    hospital: "জাতীয় মানসিক স্বাস্থ্য ইনস্টিটিউট",
    location: "ঢাকা",
    experience: 10,
    fee: 700,
    available: true,
    rating: 4.7,
    reviews: 134,
    image: "মই",
  },
];

const specialties = [
  "সব বিশেষজ্ঞ",
  "মেডিসিন বিশেষজ্ঞ",
  "শিশু বিশেষজ্ঞ",
  "হৃদরোগ বিশেষজ্ঞ",
  "চর্মরোগ বিশেষজ্ঞ",
  "অর্থোপেডিক সার্জন",
  "স্ত্রীরোগ বিশেষজ্ঞ",
  "নাক-কান-গলা বিশেষজ্ঞ",
  "ডায়াবেটিস ও হরমোন বিশেষজ্ঞ",
  "নিউরোলজি বিশেষজ্ঞ",
  "চক্ষু বিশেষজ্ঞ",
  "সাধারণ চিকিৎসক",
  "মানসিক স্বাস্থ্য বিশেষজ্ঞ",
];

const locations = ["সব এলাকা", "ঢাকা", "চট্টগ্রাম", "সিলেট", "রাজশাহী", "খুলনা", "ময়মনসিংহ"];

export default function DoctorsPage() {
  const [selectedSpecialty, setSelectedSpecialty] = useState("সব বিশেষজ্ঞ");
  const [selectedLocation, setSelectedLocation] = useState("সব এলাকা");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [bookedId, setBookedId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = doctors.filter((d) => {
    const matchSpecialty = selectedSpecialty === "সব বিশেষজ্ঞ" || d.specialty === selectedSpecialty;
    const matchLocation = selectedLocation === "সব এলাকা" || d.location === selectedLocation;
    const matchAvailable = !onlyAvailable || d.available;
    const matchSearch =
      searchQuery === "" ||
      d.name.includes(searchQuery) ||
      d.specialty.includes(searchQuery) ||
      d.hospital.includes(searchQuery);
    return matchSpecialty && matchLocation && matchAvailable && matchSearch;
  });

  const handleBook = (id: number) => {
    setBookedId(id);
    setTimeout(() => setBookedId(null), 3000);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fa" }}>
      {/* Header */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e0e0e0", padding: "16px", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
            <a
              href="/"
              style={{ color: "#1a73e8", textDecoration: "none", fontSize: 14, display: "flex", alignItems: "center", gap: 4 }}
            >
              ← ফিরে যান
            </a>
            <h1 style={{ fontSize: 20, fontWeight: 600, color: "#1a1a1a" }}>ডাক্তার খুঁজুন</h1>
          </div>

          {/* Search */}
          <input
            type="text"
            placeholder="নাম, বিশেষজ্ঞতা বা হাসপাতাল লিখুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: 10,
              border: "1.5px solid #e0e0e0",
              fontSize: 14,
              outline: "none",
              marginBottom: 10,
              boxSizing: "border-box",
            }}
          />

          {/* Filters */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              style={{
                padding: "7px 10px",
                borderRadius: 8,
                border: "1.5px solid #e0e0e0",
                fontSize: 13,
                background: "#fff",
                outline: "none",
                cursor: "pointer",
              }}
            >
              {specialties.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              style={{
                padding: "7px 10px",
                borderRadius: 8,
                border: "1.5px solid #e0e0e0",
                fontSize: 13,
                background: "#fff",
                outline: "none",
                cursor: "pointer",
              }}
            >
              {locations.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>

            <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, cursor: "pointer", userSelect: "none" }}>
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
              />
              এখন উপলব্ধ
            </label>

            <span style={{ fontSize: 12, color: "#888", marginLeft: "auto" }}>
              {filtered.length} জন ডাক্তার
            </span>
          </div>
        </div>
      </div>

      {/* Doctor Cards */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "16px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#888" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <p style={{ fontSize: 16 }}>কোনো ডাক্তার পাওয়া যায়নি</p>
            <p style={{ fontSize: 13, marginTop: 6 }}>অন্য ফিল্টার চেষ্টা করুন</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {filtered.map((doctor) => (
              <div
                key={doctor.id}
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  border: "1px solid #e8e8e8",
                  padding: "16px",
                  display: "flex",
                  gap: 14,
                  alignItems: "flex-start",
                }}
              >
                {/* Avatar */}
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: "#e8f0fe",
                    color: "#1a73e8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  {doctor.image}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 6 }}>
                    <div>
                      <h2 style={{ fontSize: 16, fontWeight: 600, color: "#1a1a1a", marginBottom: 2 }}>
                        {doctor.name}
                      </h2>
                      <p style={{ fontSize: 13, color: "#1a73e8", fontWeight: 500, marginBottom: 2 }}>
                        {doctor.specialty}
                      </p>
                      <p style={{ fontSize: 12, color: "#666" }}>{doctor.qualifications}</p>
                    </div>

                    {/* Available badge */}
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 500,
                        padding: "3px 10px",
                        borderRadius: 20,
                        background: doctor.available ? "#e8f5e9" : "#fafafa",
                        color: doctor.available ? "#2e7d32" : "#999",
                        border: `1px solid ${doctor.available ? "#c8e6c9" : "#e0e0e0"}`,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {doctor.available ? "● উপলব্ধ" : "○ অনুপলব্ধ"}
                    </span>
                  </div>

                  {/* Hospital & location */}
                  <p style={{ fontSize: 12, color: "#555", marginTop: 6 }}>
                    🏥 {doctor.hospital} · 📍 {doctor.location}
                  </p>

                  {/* Stats row */}
                  <div style={{ display: "flex", gap: 16, marginTop: 8, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 12, color: "#555" }}>
                      ⭐ {doctor.rating} ({doctor.reviews} রিভিউ)
                    </span>
                    <span style={{ fontSize: 12, color: "#555" }}>
                      🩺 {doctor.experience} বছর অভিজ্ঞতা
                    </span>
                    <span style={{ fontSize: 12, color: "#555", fontWeight: 500 }}>
                      ফি: ৳{doctor.fee}
                    </span>
                  </div>

                  {/* Book button */}
                  <button
                    onClick={() => doctor.available && handleBook(doctor.id)}
                    disabled={!doctor.available}
                    style={{
                      marginTop: 12,
                      padding: "9px 20px",
                      borderRadius: 8,
                      border: "none",
                      background:
                        bookedId === doctor.id
                          ? "#4caf50"
                          : doctor.available
                          ? "#1a73e8"
                          : "#e0e0e0",
                      color: doctor.available ? "#fff" : "#999",
                      fontSize: 13,
                      fontWeight: 500,
                      cursor: doctor.available ? "pointer" : "not-allowed",
                      transition: "all 0.2s",
                    }}
                  >
                    {bookedId === doctor.id
                      ? "✓ অ্যাপয়েন্টমেন্ট নেওয়া হয়েছে!"
                      : doctor.available
                      ? "অ্যাপয়েন্টমেন্ট নিন"
                      : "এখন উপলব্ধ নেই"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}