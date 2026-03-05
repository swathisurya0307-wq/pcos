"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MapPin, Phone, Globe, Navigation, Star, Search, ShieldCheck } from "lucide-react"
import Link from "next/link"

const hospitals = [
    {
        name: "ELCE Hospitals - PCOS & Laparoscopic Center",
        address: "15, 3rd St, Tatabad, Coimbatore, Tamil Nadu 641012",
        area: "Tatabad",
        distance: "0.8 km",
        rating: 4.9,
        specialties: ["Laparoscopic Ovarian Drilling", "Hormonal Surgery", "PCOS Specialty"],
        phone: "0422-2495555",
        coords: "11.0183, 76.9666"
    },
    {
        name: "KMCH - Kovai Medical Center and Hospital",
        address: "Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu 641014",
        area: "Peelamedu",
        distance: "4.2 km",
        rating: 4.8,
        specialties: ["Endocrinology", "Advanced Diagnostics", "Gynaecology"],
        phone: "0422-4323800",
        coords: "11.0416, 77.0422"
    },
    {
        name: "PSG Hospitals - Peelamedu",
        address: "Avinashi Rd, Peelamedu, Coimbatore, Tamil Nadu 641004",
        area: "Peelamedu",
        distance: "3.5 km",
        rating: 4.7,
        specialties: ["Endocrine Support", "Metabolic Health", "Counseling"],
        phone: "0422-2570170",
        coords: "11.0287, 77.0019"
    },
    {
        name: "Sri Ramakrishna Hospital",
        address: "395, Sarojini Naidu Rd, Sidhapudur, Coimbatore, Tamil Nadu 641044",
        area: "Sidhapudur",
        distance: "1.5 km",
        rating: 4.8,
        specialties: ["Diabetes & Endocrine", "Hormone Therapy", "Infertility"],
        phone: "0422-4500000",
        coords: "11.0116, 76.9734"
    },
    {
        name: "Ganga Hospital - Endocrine Department",
        address: "313, Mettupalayam Rd, Saibaba Colony, Coimbatore, Tamil Nadu 641043",
        area: "Saibaba Colony",
        distance: "2.1 km",
        rating: 4.9,
        specialties: ["Metabolic Disorders", "Thyroid & PCOS", "Nutrition"],
        phone: "0422-2485000",
        coords: "11.0253, 76.9531"
    },
    {
        name: "VGM Hospital - Gastro & Endocrine",
        address: "76/A, Singanallur, Coimbatore, Tamil Nadu 641005",
        area: "Singanallur",
        distance: "5.2 km",
        rating: 4.7,
        specialties: ["Metabolic Surgery", "Endocrine Health"],
        phone: "0422-257 5670",
        coords: "10.9981900, 77.0144470"
    },
    {
        name: "SS Hospital - Comprehensive Care",
        address: "No 17, Police Quarters Rd, Ganapathy, Coimbatore 641006",
        area: "Ganapathy",
        distance: "3.2 km",
        rating: 4.5,
        specialties: ["General Medicine", "PCOS Diagnostics"],
        phone: "0422-253 1111",
        coords: "11.0476100, 77.0001150"
    },
    {
        name: "KG Hospital - Arts College Road",
        address: "No. 5, Government Arts College Road, Coimbatore 641018",
        area: " Gopalapuram",
        distance: "2.0 km",
        rating: 4.6,
        specialties: ["Multi-specialty", "Gynaecology Care"],
        phone: "0422-221 2121",
        coords: "11.0000, 76.9667"
    },
    {
        name: "Aravind Eye Hospital - Coimbatore",
        address: "Avinashi Road, Civil Aerodrome Post, Coimbatore 641014",
        area: "Peelamedu",
        distance: "4.8 km",
        rating: 4.9,
        specialties: ["Ophthalmology", "Diabetic Retinopathy"],
        phone: "0422-436 0000",
        coords: "11.0356, 77.0328"
    },
    {
        name: "Royal Care Super Speciality Hospital",
        address: "Plot No. 1, Neelambur, Coimbatore 641062",
        area: "Neelambur",
        distance: "12.5 km",
        rating: 4.8,
        specialties: ["Endocrine Oncology", "Advanced Surgery"],
        phone: "0422-222 7000",
        coords: "11.0700, 77.1000"
    },
    {
        name: "Government Coimbatore Medical College Hospital",
        address: "Trichy Road, Coimbatore 641018",
        area: "Race Course",
        distance: "1.8 km",
        rating: 4.2,
        specialties: ["General Medicine", "Public Health"],
        phone: "0422-230 1393",
        coords: "11.0000, 76.9800"
    },
    {
        name: "ESIC Hospital - Singanallur",
        address: "58, Kamarajar Road, Varadharajapuram, Singanallur 641015",
        area: "Singanallur",
        distance: "5.8 km",
        rating: 4.3,
        specialties: ["Occupational Health", "General Surgery"],
        phone: "0422-257 5670",
        coords: "11.0069560, 77.0118890"
    },
    {
        name: "Sakthi Fertility & PCOS Center",
        address: "71, Avinashi Rd, Pappanaickenpalayam, Coimbatore 641037",
        area: "Pappanaickenpalayam",
        distance: "5.5 km",
        rating: 4.7,
        specialties: ["IVF", "PCOS Management", "Fertility"],
        phone: "099444 44444",
        coords: "11.0125390, 76.9861660"
    }
]

export default function HospitalFinderPage() {
    const [searchTerm, setSearchTerm] = React.useState("")

    const filteredHospitals = hospitals.filter(h =>
        h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
    )

    return (
        <div className="min-h-screen bg-[#fafafa] pb-20">
            {/* Header Section */}
            <section className="bg-white border-b border-border/40 py-16 px-4">
                <div className="container mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center md:text-left md:flex justify-between items-end gap-8"
                    >
                        <div className="max-w-2xl mb-8 md:mb-0">
                            <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs mb-4">
                                <ShieldCheck className="h-4 w-4" /> Professional Counseling & Support
                            </div>
                            <h1 className="text-5xl font-black tracking-tight text-[#0f172a] mb-6">Clinic Locator</h1>
                            <p className="text-muted-foreground text-xl font-medium leading-relaxed">
                                Find specialized healthcare providers and diagnostic centers near you for professional PCOS management and counseling.
                            </p>
                        </div>
                        <div className="relative w-full md:w-[400px]">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search by name or specialty..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full h-14 pl-12 pr-4 rounded-2xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-primary transition-all outline-none font-medium text-lg"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Hospital List */}
            <div className="container mx-auto max-w-6xl px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {filteredHospitals.map((hospital, idx) => (
                        <motion.div
                            key={hospital.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="p-8 rounded-[2.5rem] bg-white border border-border/40 shadow-xl shadow-black/5 group relative overflow-hidden transition-all duration-300 hover:shadow-2xl"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-110 transition-transform duration-500">
                                <MapPin className="h-32 w-32" />
                            </div>

                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold ring-1 ring-emerald-500/20">
                                    <Star className="h-3 w-3 fill-emerald-600" /> {hospital.rating} Rated
                                </div>
                                <div className="text-primary font-black text-sm">{hospital.distance} away</div>
                            </div>

                            <h3 className="text-2xl font-black text-[#0f172a] mb-2 group-hover:text-primary transition-colors">{hospital.name}</h3>
                            <div className="text-primary font-bold text-xs uppercase tracking-widest mb-4">{hospital.area}</div>

                            <div className="flex items-start gap-3 mb-6 text-muted-foreground font-medium">
                                <MapPin className="h-5 w-5 text-slate-400 shrink-0 mt-1" />
                                <span>{hospital.address}</span>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-8">
                                {hospital.specialties.map(spec => (
                                    <span key={spec} className="px-4 py-1.5 bg-slate-50 rounded-xl text-xs font-bold text-slate-600 border border-slate-100">
                                        {spec}
                                    </span>
                                ))}
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-auto pt-6 border-t border-slate-50">
                                <Link
                                    href={`tel:${hospital.phone}`}
                                    className="flex items-center justify-center gap-2 h-12 rounded-xl border-2 border-slate-100 font-bold text-[#0f172a] hover:bg-slate-50 transition-all"
                                >
                                    <Phone className="h-4 w-4" /> Call
                                </Link>
                                <button
                                    onClick={() => window.open(`https://www.google.com/maps/search/${encodeURIComponent(hospital.name + " " + hospital.address)}`)}
                                    className="flex items-center justify-center gap-2 h-12 rounded-xl bg-[#0f172a] text-white font-bold hover:bg-primary transition-all shadow-lg shadow-black/10"
                                >
                                    <Navigation className="h-4 w-4" /> Directions
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredHospitals.length === 0 && (
                    <div className="text-center py-20">
                        <div className="p-6 bg-slate-100 rounded-full w-max mx-auto mb-6">
                            <Search className="h-10 w-10 text-slate-400" />
                        </div>
                        <h3 className="text-2xl font-black text-[#0f172a] mb-2">No clinics found</h3>
                        <p className="text-muted-foreground font-medium">Try searching for a different name or specialty.</p>
                    </div>
                )}
            </div>
        </div>
    )
}
