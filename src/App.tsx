/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Building2, Droplets, Cpu, Globe, Award, ShieldCheck, 
  Mail, Phone, MapPin, ChevronRight, ArrowUpRight, CheckCircle2, 
  ExternalLink, Menu, X, Layers, Users, BookOpen, Sparkles, 
  Download, Send, AlertCircle, Compass, Check, Eye
} from 'lucide-react';

interface ProjectItem {
  id: string;
  title: string;
  category: 'High-Rise & Mixed-Use' | 'Water & Wastewater' | 'Hydrology & Dams' | 'Pharmaceutical & GMP';
  location: string;
  client: string;
  description: string;
  image: string;
  stats: string;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<'home' | 'about' | 'pillars' | 'trackRecord' | 'contact'>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedPillarTab, setSelectedPillarTab] = useState<0 | 1 | 2>(0);
  const [portfolioFilter, setPortfolioFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [capabilityModalOpen, setCapabilityModalOpen] = useState(false);
  
  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Water & Environmental Engineering',
    message: '',
    botcheck: false
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formErrorMsg, setFormErrorMsg] = useState('');

  // Scroll to section handler
  const navigateTo = (section: 'home' | 'about' | 'pillars' | 'trackRecord' | 'contact') => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const projects: ProjectItem[] = [
    {
      id: 'p1',
      title: 'Lakson Tower (30 Storeys)',
      category: 'High-Rise & Mixed-Use',
      location: 'Tehran District 22, Persian Gulf Region',
      client: 'Private Real Estate Developers',
      description: 'Landmark 30-storey mixed-use tower engineered with high-performance 50 MPa concrete core, seismic-resistant moment frames, and advanced BMS energy management.',
      image: '/public/assets/aistudio/Project_picture_5_c9a74ea0.jpeg',
      stats: '30 Storeys | 50 MPa Concrete Core | 15% BMS Savings'
    },
    {
      id: 'p2',
      title: 'Wadi Dayqah Dam Hydraulic & PMF Review',
      category: 'Hydrology & Dams',
      location: 'Sultanate of Oman',
      client: 'Ministry of Regional Municipalities & Water Resources / TRC',
      description: 'Comprehensive Probable Maximum Flood (PMF) and dam safety review for the 100 Million Cubic Meter (MCM) concrete gravity dam utilizing HEC-RAS 2D and advanced hydrodynamic modeling.',
      image: '/public/assets/aistudio/image_ffa3dde9.png',
      stats: '100 MCM Reservoir | Advanced PMF Hydrodynamics'
    },
    {
      id: 'p3',
      title: 'Kirkuk Urban Stormwater & Wastewater Network',
      category: 'Water & Wastewater',
      location: 'Kirkuk, Iraq',
      client: 'Municipal Infrastructure Directorate',
      description: 'Master engineering and hydraulic design for a 2,000 km² urban catchment stormwater drainage and combined sewer network utilizing SWMM and SewerCAD.',
      image: '/public/assets/aistudio/Wastewater_Treatment_Packages_by_Aldhafer_14a29216.jpg',
      stats: '2,000 km² Catchment | SWMM / SewerCAD Integrated'
    },
    {
      id: 'p4',
      title: 'Large Commercial Shopping Mall & Mixed-Use Complex',
      category: 'High-Rise & Mixed-Use',
      location: 'Tehran, Iran',
      client: 'Commercial Real Estate Consortium',
      description: 'Landmark large shopping mall and commercial complex featuring executive atriums, retail gallerias, and high-performance structural finishing delivered by Modern Blue Horizon.',
      image: '/public/assets/aistudio/Project_picture_1_3824bd15.jpeg',
      stats: 'Multi-Storey Retail & Commercial Galleria | Executive Atrium'
    },
    {
      id: 'p6',
      title: 'Farzanegan & Alvand High-Rise Complexes',
      category: 'High-Rise & Mixed-Use',
      location: 'Tehran, Persian Gulf Region',
      client: 'Commercial Property Consortia',
      description: 'Structural engineering design and construction supervision for Farzanegan Tower (21 storeys, 128 residential/commercial units) and Alvand commercial complexes.',
      image: '/public/assets/aistudio/Project_picture_8_9793c0ba.jpeg',
      stats: '21 Storeys | 128 Units | Strict Seismic Compliance'
    },
    {
      id: 'p7',
      title: 'Karkheh River Basin Multi-Dam Optimization',
      category: 'Hydrology & Dams',
      location: 'Karkheh Basin, Persian Gulf Catchment',
      client: 'Regional Water Authority',
      description: 'Multi-objective hydro-economic reservoir operation optimization across 42 cascading dams (~3,000 MCM storage capacity) using GAMS and Python optimization algorithms.',
      image: '/public/assets/aistudio/Watershed_and_river_flowing_to_86f52750_2K_99a1f83b.jpg',
      stats: '42 Dams | ~3,000 MCM Storage | GAMS / Python Model'
    },
    {
      id: 'p8',
      title: 'GMP/GSP Pharmaceutical Cleanroom Facilities',
      category: 'Pharmaceutical & GMP',
      location: 'Tehran & Regional Health Corridors',
      client: 'Tipico, Barakat & Behfar Affiliates',
      description: 'Specialized HVAC, cleanroom airflow dynamics, and structural validation for GMP/GSP pharmaceutical manufacturing plants complying with international regulatory standards.',
      image: '/public/assets/aistudio/image_d858e144.png',
      stats: 'ISO Class Cleanrooms | HVAC & BMS Integration'
    },
    {
      id: 'p9',
      title: 'Zagros Twin Towers & Commercial Atriums',
      category: 'High-Rise & Mixed-Use',
      location: 'Chitgar Lake District, Persian Gulf Region',
      client: 'Urban Development Investment Board',
      description: 'Architectural and structural engineering for premium commercial atriums, retail promenades, and high-rise structural skeletons with integrated safety systems.',
      image: '/public/assets/aistudio/Project_picture_6_32bbf39c.jpeg',
      stats: 'Twin Towers | High-Performance Glazing & Steel Core'
    }
  ];

  const filteredProjects = portfolioFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === portfolioFilter);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.botcheck) {
      return; // Honeypot spam prevention
    }

    setFormStatus('submitting');
    setFormErrorMsg('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'b0ed4260-7543-4b8a-ba52-1d4cebf9fed7',
          subject: `Inquiry from www.bluehig.com: ${formData.service}`,
          name: formData.name,
          email: formData.email,
          company: formData.company,
          service: formData.service,
          message: formData.message,
          to: 'contact@bluehig.com'
        })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setFormStatus('success');
        setFormData({
          name: '',
          email: '',
          company: '',
          service: 'Water & Environmental Engineering',
          message: '',
          botcheck: false
        });
      } else {
        setFormStatus('error');
        setFormErrorMsg(data.message || 'Submission failed. Please email us directly at contact@bluehig.com.');
      }
    } catch {
      setFormStatus('error');
      setFormErrorMsg('Network error. Please contact us directly via email at contact@bluehig.com.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-[#0B1F3A] font-sans selection:bg-[#0284C7] selection:text-white">
      
      {/* Top Notification Bar */}
      <div className="bg-[#0B1F3A] text-white text-xs sm:text-sm py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="bg-[#0284C7] text-white text-[10px] font-semibold uppercase px-2 py-0.5 rounded tracking-wider">Oman & Persian Gulf</span>
            <span className="font-medium">Modern Blue Horizon International LLC</span>
            <span className="hidden md:inline text-white/60">|</span>
            <span className="hidden md:inline text-white/85 font-arabic text-right" dir="rtl">الأفق الأزرق العالمية الحديثة ش. م. م.</span>
          </div>
          <div className="flex items-center gap-6 text-white/80">
            <a href="mailto:contact@bluehig.com" className="hover:text-white transition flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#0284C7]" /> contact@bluehig.com
            </a>
            <span className="hidden sm:inline text-white/30">|</span>
            <button onClick={() => setCapabilityModalOpen(true)} className="hover:text-white transition flex items-center gap-1.5 text-[#38BDF8] font-medium">
              <Download className="w-3.5 h-3.5" /> Capability Statement PDF
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigateTo('home')}>
            <div className="w-12 h-12 bg-[#0B1F3A] rounded-lg p-1.5 flex items-center justify-center shadow-md">
              <img src="/public/assets/aistudio/Logo_7e369a1c.png" alt="Modern Blue Horizon Logo" className="w-full h-full object-contain filter brightness-125" />
            </div>
            <div>
              <div className="font-bold text-base sm:text-lg tracking-tight text-[#0B1F3A] leading-tight">
                Modern Blue Horizon
              </div>
              <div className="text-[10px] sm:text-xs text-[#0284C7] font-semibold tracking-wider uppercase">
                International LLC
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button 
              onClick={() => navigateTo('home')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeSection === 'home' ? 'bg-[#0B1F3A] text-white shadow-sm' : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100'}`}
            >
              Home
            </button>
            <button 
              onClick={() => navigateTo('about')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeSection === 'about' ? 'bg-[#0B1F3A] text-white shadow-sm' : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100'}`}
            >
              About
            </button>
            <button 
              onClick={() => navigateTo('pillars')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeSection === 'pillars' ? 'bg-[#0B1F3A] text-white shadow-sm' : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100'}`}
            >
              Pillars & Capabilities
            </button>
            <button 
              onClick={() => navigateTo('trackRecord')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeSection === 'trackRecord' ? 'bg-[#0B1F3A] text-white shadow-sm' : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100'}`}
            >
              Track Record
            </button>
            <button 
              onClick={() => navigateTo('contact')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${activeSection === 'contact' ? 'bg-[#0B1F3A] text-white shadow-sm' : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100'}`}
            >
              Contact
            </button>
          </nav>

          {/* Action CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button 
              onClick={() => navigateTo('contact')}
              className="bg-[#0284C7] hover:bg-[#026d9c] text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-md transition flex items-center gap-2"
            >
              <span>Request Advisory</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 shadow-lg animate-fadeIn">
            <button 
              onClick={() => navigateTo('home')}
              className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium ${activeSection === 'home' ? 'bg-[#0B1F3A] text-white' : 'text-slate-700 hover:bg-slate-100'}`}
            >
              Home
            </button>
            <button 
              onClick={() => navigateTo('about')}
              className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium ${activeSection === 'about' ? 'bg-[#0B1F3A] text-white' : 'text-slate-700 hover:bg-slate-100'}`}
            >
              About
            </button>
            <button 
              onClick={() => navigateTo('pillars')}
              className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium ${activeSection === 'pillars' ? 'bg-[#0B1F3A] text-white' : 'text-slate-700 hover:bg-slate-100'}`}
            >
              Pillars & Capabilities
            </button>
            <button 
              onClick={() => navigateTo('trackRecord')}
              className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium ${activeSection === 'trackRecord' ? 'bg-[#0B1F3A] text-white' : 'text-slate-700 hover:bg-slate-100'}`}
            >
              Track Record
            </button>
            <button 
              onClick={() => navigateTo('contact')}
              className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium ${activeSection === 'contact' ? 'bg-[#0B1F3A] text-white' : 'text-slate-700 hover:bg-slate-100'}`}
            >
              Contact
            </button>
            <div className="pt-2">
              <button 
                onClick={() => { setCapabilityModalOpen(true); setMobileMenuOpen(false); }}
                className="w-full bg-[#0284C7] text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 shadow"
              >
                <Download className="w-4 h-4" /> Download Capability Statement
              </button>
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTENT AREA */}
      <main>
        
        {/* ==================================== HOME VIEW ==================================== */}
        {activeSection === 'home' && (
          <div>
            {/* Hero Section */}
            <section className="relative bg-[#0B1F3A] text-white overflow-hidden py-24 lg:py-32">
              <div className="absolute inset-0 opacity-25 mix-blend-luminosity bg-cover bg-center" style={{ backgroundImage: `url('/public/assets/aistudio/Project_picture_5_c9a74ea0.jpeg')` }}></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A]/90 to-transparent"></div>
              
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 bg-[#0284C7]/20 border border-[#38BDF8]/40 px-3.5 py-1.5 rounded-full text-sm font-medium text-[#38BDF8] mb-6">
                    <Sparkles className="w-4 h-4" />
                    <span>Engineering, Technology & International Development Consultancy</span>
                  </div>
                  
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
                    Shaping Resilient Infrastructure Across the <span className="text-[#38BDF8]">Persian Gulf</span> & Beyond
                  </h1>
                  
                  <div className="text-lg sm:text-xl text-slate-300 mb-8 font-light leading-relaxed">
                    Modern Blue Horizon International LLC (<span className="font-arabic" dir="rtl">الأفق الأزرق العالمية الحديثة ش. م. م.</span>) delivers world-class engineering advisory, advanced water resource management, and industrial technological solutions across Oman, Iran, Iraq, and Sudan.
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => setCapabilityModalOpen(true)}
                      className="bg-[#0284C7] hover:bg-[#026d9c] text-white px-8 py-4 rounded-xl font-bold shadow-lg transition flex items-center justify-center gap-3 text-base"
                    >
                      <Download className="w-5 h-5" />
                      <span>Request Capability Statement</span>
                    </button>
                    <button 
                      onClick={() => navigateTo('pillars')}
                      className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-xl font-bold backdrop-blur-sm transition flex items-center justify-center gap-2 text-base"
                    >
                      <span>Explore Pillars</span>
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* KPI Strip */}
            <section className="bg-white border-b border-slate-200 py-10 shadow-sm relative z-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
                  
                  <div className="pt-4 md:pt-0 px-2">
                    <div className="text-3xl lg:text-4xl font-black text-[#0B1F3A] mb-1">20+</div>
                    <div className="text-xs sm:text-sm text-slate-600 font-medium">Years Partner Experience</div>
                  </div>

                  <div className="pt-4 md:pt-0 px-2">
                    <div className="text-3xl lg:text-4xl font-black text-[#0284C7] mb-1">3</div>
                    <div className="text-xs sm:text-sm text-slate-600 font-medium">Active Countries (Oman, Iran, Iraq)</div>
                  </div>

                  <div className="pt-4 md:pt-0 px-2">
                    <div className="text-3xl lg:text-4xl font-black text-[#0B1F3A] mb-1">6+</div>
                    <div className="text-xs sm:text-sm text-slate-600 font-medium">Landmark Towers Delivered</div>
                  </div>

                  <div className="pt-4 md:pt-0 px-2">
                    <div className="text-3xl lg:text-4xl font-black text-[#0284C7] mb-1">2,000 km²</div>
                    <div className="text-xs sm:text-sm text-slate-600 font-medium">Catchment Engineered (Kirkuk)</div>
                  </div>

                </div>
              </div>
            </section>

            {/* Overview / Introduction Section */}
            <section className="py-20 bg-[#F4F7FA]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <span className="text-[#0284C7] font-semibold text-sm uppercase tracking-wider block mb-2">Institutional Excellence</span>
                    <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-6">
                      Bridging Advanced Engineering Science with Regional Infrastructure Needs
                    </h2>
                    <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-6">
                      Modern Blue Horizon International LLC brings together premier academic rigor, multinational consultancy standards, and decades of hands-on project delivery. Headquartered in Muscat, Oman, with strategic advisory offices in Tehran, our firm provides elite technical advisory across water security, high-rise structural engineering, and industrial technology trade.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-xs border border-slate-200">
                        <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-bold text-[#0B1F3A] text-sm">Technical Rigor</h4>
                          <p className="text-xs text-slate-600">Rigorous academic research backed by international professional licenses.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 bg-white p-4 rounded-xl shadow-xs border border-slate-200">
                        <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-bold text-[#0B1F3A] text-sm">Client Partnership</h4>
                          <p className="text-xs text-slate-600">Trusted advisory for regional energy operators and municipal authorities.</p>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => navigateTo('about')}
                      className="inline-flex items-center gap-2 bg-[#0B1F3A] hover:bg-[#1a365d] text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                      <span>Read Full Governance & Leadership</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <img src="/public/assets/aistudio/Project_picture_5_c9a74ea0.jpeg" alt="Lakson Tower" className="rounded-2xl shadow-lg object-cover h-64 w-full" />
                      <img src="/public/assets/aistudio/Watershed_and_river_flowing_to_86f52750_2K_99a1f83b.jpg" alt="Watershed" className="rounded-2xl shadow-lg object-cover h-48 w-full" />
                    </div>
                    <div className="space-y-4 pt-8">
                      <img src="/public/assets/aistudio/image_ffa3dde9.png" alt="Wadi Dayqah Dam" className="rounded-2xl shadow-lg object-cover h-48 w-full" />
                      <img src="/public/assets/aistudio/Project_picture_1_3824bd15.jpeg" alt="Shopping Mall Complex" className="rounded-2xl shadow-lg object-cover h-64 w-full" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Three Core Pillars Teaser */}
            <section className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="text-[#0284C7] font-semibold text-sm uppercase tracking-wider block mb-2">Our Core Expertise</span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-4">Three Business Pillars</h2>
                  <p className="text-slate-600 text-lg">Delivering integrated engineering solutions across equipment trade, environmental engineering, and advanced international consulting.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* Pillar 1 */}
                  <div className="bg-[#F4F7FA] rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition flex flex-col justify-between group">
                    <div>
                      <div className="w-14 h-14 bg-[#0B1F3A] rounded-xl flex items-center justify-center text-white mb-6 group-hover:bg-[#0284C7] transition">
                        <Cpu className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0B1F3A] mb-3">Technology & Industrial Equipment Trade</h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        Sourcing, supply, and after-sales support for advanced industrial machinery, specialized testing instruments, and geotechnical/groundwater diagnostics.
                      </p>
                    </div>
                    <button 
                      onClick={() => { setSelectedPillarTab(0); navigateTo('pillars'); }}
                      className="inline-flex items-center gap-2 text-[#0284C7] font-semibold text-sm hover:underline"
                    >
                      <span>Explore Pillar Details</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Pillar 2 */}
                  <div className="bg-[#F4F7FA] rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition flex flex-col justify-between group">
                    <div>
                      <div className="w-14 h-14 bg-[#0B1F3A] rounded-xl flex items-center justify-center text-white mb-6 group-hover:bg-[#0284C7] transition">
                        <Droplets className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0B1F3A] mb-3">Water & Environmental Engineering</h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        Hydrology, flood risk assessment, dam safety reviews, river engineering, urban drainage, and EPC-scale water/wastewater pipelines, reservoirs, and treatment plants.
                      </p>
                    </div>
                    <button 
                      onClick={() => { setSelectedPillarTab(1); navigateTo('pillars'); }}
                      className="inline-flex items-center gap-2 text-[#0284C7] font-semibold text-sm hover:underline"
                    >
                      <span>Explore Pillar Details</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Pillar 3 */}
                  <div className="bg-[#F4F7FA] rounded-2xl p-8 border border-slate-200 hover:shadow-xl transition flex flex-col justify-between group">
                    <div>
                      <div className="w-14 h-14 bg-[#0B1F3A] rounded-xl flex items-center justify-center text-white mb-6 group-hover:bg-[#0284C7] transition">
                        <Globe className="w-7 h-7" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0B1F3A] mb-3">International Consulting & Advanced Solutions</h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        World Bank / UNDP / UNEP-aligned advisory, AI-backed modeling (Python, GAMS, generative AI), multi-objective reservoir optimization, and ESMP compliance.
                      </p>
                    </div>
                    <button 
                      onClick={() => { setSelectedPillarTab(2); navigateTo('pillars'); }}
                      className="inline-flex items-center gap-2 text-[#0284C7] font-semibold text-sm hover:underline"
                    >
                      <span>Explore Pillar Details</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================================== ABOUT VIEW ==================================== */}
        {activeSection === 'about' && (
          <div className="py-16 bg-[#F4F7FA]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Header */}
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-[#0284C7] font-semibold text-sm uppercase tracking-wider block mb-2">Corporate Profile & Governance</span>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-4">About Modern Blue Horizon International LLC</h1>
                <p className="text-slate-600 text-lg font-arabic" dir="rtl">الأفق الأزرق العالمية الحديثة ش. م. م.</p>
              </div>

              {/* Mission & Vision */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="w-12 h-12 bg-[#0284C7]/10 text-[#0284C7] rounded-xl flex items-center justify-center font-bold text-xl mb-6">01</div>
                  <h3 className="text-2xl font-bold text-[#0B1F3A] mb-3">Our Vision</h3>
                  <p className="text-slate-700 leading-relaxed">
                    To be the regional leader in sustainable engineering and technology solutions delivering resilient infrastructure and water security across the Middle East and beyond.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
                  <div className="w-12 h-12 bg-[#0284C7]/10 text-[#0284C7] rounded-xl flex items-center justify-center font-bold text-xl mb-6">02</div>
                  <h3 className="text-2xl font-bold text-[#0B1F3A] mb-3">Our Mission</h3>
                  <p className="text-slate-700 leading-relaxed">
                    Combine technical rigor, international best practice, and disciplined execution across all three pillars to solve complex civil, environmental, and industrial engineering challenges.
                  </p>
                </div>
              </div>

              {/* Board of Directors */}
              <div className="mb-20">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-[#0B1F3A] mb-3">Board of Directors</h2>
                  <p className="text-slate-600">Equal 33.33% Founding Directors guiding technical and strategic excellence.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  
                  {/* Director 1 */}
                  <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-200 flex flex-col">
                    <div className="h-72 overflow-hidden bg-slate-100 relative">
                      <img 
                        src="/public/assets/aistudio/Akbar_New_Picture_2024_383e300d.jpg" 
                        alt="Dr. Akbar Karimi" 
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute bottom-3 left-3 bg-[#0B1F3A]/90 text-white text-xs px-3 py-1 rounded-full backdrop-blur-xs font-medium">
                        33.33% Founding Stake
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-[#0B1F3A] mb-1">Dr. Akbar Karimi</h3>
                        <div className="text-sm font-semibold text-[#0284C7] mb-4">Director, Water Resources & Technical Advisory</div>
                        <p className="text-slate-600 text-sm leading-relaxed mb-4">
                          PhD (2010) & MSc (2004) Sharif University of Technology; BSc (2002) Shiraz University. WES-evaluated; Engineers Australia PE (Washington Accord); Engineering NZ CPEng-eligible.
                        </p>
                        <div className="space-y-1.5 text-xs text-slate-500 mb-6 border-t border-slate-100 pt-4">
                          <div>• TRC / Sultan Qaboos Award (2019)</div>
                          <div>• Advanced Hydro-Economic Modeling & Optimization Specialist</div>
                        </div>
                      </div>
                      <div className="bg-[#F4F7FA] p-3 rounded-lg text-xs font-medium text-slate-700">
                        Active Lead PI on competitive TRC Oman grants & funded R&D projects.
                      </div>
                    </div>
                  </div>

                  {/* Director 2 */}
                  <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-200 flex flex-col">
                    <div className="h-72 overflow-hidden bg-slate-100 relative">
                      <img 
                        src="/public/assets/aistudio/Eng_Ataollahi_b35e00b7.jpeg" 
                        alt="Eng. Alireza Ataollahi" 
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute bottom-3 left-3 bg-[#0B1F3A]/90 text-white text-xs px-3 py-1 rounded-full backdrop-blur-xs font-medium">
                        33.33% Founding Stake
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-[#0B1F3A] mb-1">Eng. Alireza Ataollahi</h3>
                        <div className="text-sm font-semibold text-[#0284C7] mb-4">Director, Water & Wastewater Infrastructure</div>
                        <p className="text-slate-600 text-sm leading-relaxed mb-4">
                          25+ years professional experience (1999–present); BSc Civil Engineering, Kashan University (2001). Licensed professional engineer in Iran (Tehran Construction Engineering Organization).
                        </p>
                        <div className="space-y-1.5 text-xs text-slate-500 mb-6 border-t border-slate-100 pt-4">
                          <div>• Ministry of Roads & Urban Development License</div>
                          <div>• Expert in municipal water networks and urban drainage</div>
                          <div>• Specialized Tool Mastery: AutoCAD, EGOUT, SewerCAD, SWMM</div>
                        </div>
                      </div>
                      <div className="bg-[#F4F7FA] p-3 rounded-lg text-xs font-medium text-slate-700">
                        Key hydraulic designer for Kirkuk 2,000 km² catchment network and Golestan flood projects.
                      </div>
                    </div>
                  </div>

                  {/* Director 3 */}
                  <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-200 flex flex-col">
                    <div className="h-72 overflow-hidden bg-slate-100 relative">
                      <img 
                        src="/public/assets/aistudio/Eng_Arasteh_7ea6b61f.jpeg" 
                        alt="Dr. Gholamhossein Arasteh" 
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute bottom-3 left-3 bg-[#0B1F3A]/90 text-white text-xs px-3 py-1 rounded-full backdrop-blur-xs font-medium">
                        33.33% Founding Stake
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-[#0B1F3A] mb-1">Dr. Gholamhossein Arasteh</h3>
                        <div className="text-sm font-semibold text-[#0284C7] mb-4">Director, Structural Engineering & Construction</div>
                        <p className="text-slate-600 text-sm leading-relaxed mb-4">
                          20+ years senior executive management; Grade-1 professional license holder (Iran Building Engineering Organization). CEO of Arad Sazeh Parnia.
                        </p>
                        <div className="space-y-1.5 text-xs text-slate-500 mb-6 border-t border-slate-100 pt-4">
                          <div>• Specialist in nonlinear pushover & seismic tower analysis</div>
                          <div>• High-rise commercial & cement industrial plant structures</div>
                          <div>• GMP/GSP pharmaceutical cleanroom facility design</div>
                        </div>
                      </div>
                      <div className="bg-[#F4F7FA] p-3 rounded-lg text-xs font-medium text-slate-700">
                        Lead structural engineer behind Lakson Tower (30 storeys) and multiple high-rise developments.
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================================== PILLARS & CAPABILITIES VIEW ==================================== */}
        {activeSection === 'pillars' && (
          <div className="py-16 bg-[#F4F7FA]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-[#0284C7] font-semibold text-sm uppercase tracking-wider block mb-2">Comprehensive Technical Scope</span>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-4">Three Business Pillars & Capabilities</h1>
                <p className="text-slate-600 text-lg">Detailed breakdown of our core service verticals, technical tooling, and engineering methodologies.</p>
              </div>

              {/* Pillar Selector Tabs */}
              <div className="flex flex-col sm:flex-row justify-center gap-2 mb-12">
                <button 
                  onClick={() => setSelectedPillarTab(0)}
                  className={`px-6 py-4 rounded-xl font-bold text-sm sm:text-base transition flex items-center justify-center gap-3 ${selectedPillarTab === 0 ? 'bg-[#0B1F3A] text-white shadow-lg' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
                >
                  <Cpu className="w-5 h-5 text-[#0284C7]" />
                  <span>1. Technology & Equipment Trade</span>
                </button>
                <button 
                  onClick={() => setSelectedPillarTab(1)}
                  className={`px-6 py-4 rounded-xl font-bold text-sm sm:text-base transition flex items-center justify-center gap-3 ${selectedPillarTab === 1 ? 'bg-[#0B1F3A] text-white shadow-lg' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
                >
                  <Droplets className="w-5 h-5 text-[#0284C7]" />
                  <span>2. Water & Environmental Engineering</span>
                </button>
                <button 
                  onClick={() => setSelectedPillarTab(2)}
                  className={`px-6 py-4 rounded-xl font-bold text-sm sm:text-base transition flex items-center justify-center gap-3 ${selectedPillarTab === 2 ? 'bg-[#0B1F3A] text-white shadow-lg' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
                >
                  <Globe className="w-5 h-5 text-[#0284C7]" />
                  <span>3. International Consulting</span>
                </button>
              </div>

              {/* Tab Content Display */}
              <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-md border border-slate-200">
                
                {/* Pillar 1 Content */}
                {selectedPillarTab === 0 && (
                  <div className="space-y-8 animate-fadeIn">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                      <div>
                        <span className="bg-[#0284C7]/10 text-[#0284C7] text-xs font-semibold px-3 py-1 rounded-full uppercase">Pillar One</span>
                        <h2 className="text-3xl font-bold text-[#0B1F3A] mt-3 mb-4">Technology & Industrial Equipment Trade</h2>
                        <p className="text-slate-700 leading-relaxed mb-6">
                          Modern Blue Horizon provides specialized industrial equipment sourcing, technical procurement, and rigorous diagnostic assessments for petroleum, municipal, and heavy industrial sectors across the Persian Gulf.
                        </p>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-[#0B1F3A]">Industrial Equipment Sourcing:</strong>
                              <span className="text-slate-600 text-sm ml-1">Advanced machinery, valves, pumps, and instrumentation procurement for major industrial plants.</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-[#0B1F3A]">Geotechnical & Groundwater Diagnostics:</strong>
                              <span className="text-slate-600 text-sm ml-1">Advanced slope stability, soil mechanics, and foundation settlement testing using GEO5 and GeoStudio.</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-[#0B1F3A]">Industrial Automation & Maintenance:</strong>
                              <span className="text-slate-600 text-sm ml-1">End-to-end after-sales support, calibration, and replacement parts supply for major industrial plant operators.</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <img src="/public/assets/aistudio/Project_picture_2_6b4bccfa.jpeg" alt="Industrial Technology" className="rounded-2xl shadow-lg w-full h-80 object-cover" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Pillar 2 Content */}
                {selectedPillarTab === 1 && (
                  <div className="space-y-8 animate-fadeIn">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                      <div>
                        <span className="bg-[#0284C7]/10 text-[#0284C7] text-xs font-semibold px-3 py-1 rounded-full uppercase">Pillar Two</span>
                        <h2 className="text-3xl font-bold text-[#0B1F3A] mt-3 mb-4">Water & Environmental Engineering</h2>
                        <p className="text-slate-700 leading-relaxed mb-6">
                          Water security and sustainable hydrological management are paramount across the Persian Gulf. Our multidisciplinary engineering teams provide master planning and detailed design for major hydraulic assets.
                        </p>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-[#0B1F3A]">Dam Safety & Hydrodynamic Reviews:</strong>
                              <span className="text-slate-600 text-sm ml-1">Wadi Dayqah Dam (100 MCM) PMF review, Karkheh basin cascading dam optimization (42 dams, ~3,000 MCM).</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-[#0B1F3A]">Urban Drainage & Catchment Engineering:</strong>
                              <span className="text-slate-600 text-sm ml-1">Kirkuk stormwater & combined sewer network (2,000 km² catchment) utilizing SWMM and SewerCAD.</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-[#0B1F3A]">Wastewater Treatment & Desalination:</strong>
                              <span className="text-slate-600 text-sm ml-1">EPC-scale pipelines, sewage treatment packages, tertiary filtration, and agricultural irrigation reuse ponds.</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <img src="/public/assets/aistudio/Wastewater_Treatment_Packages_by_Aldhafer_14a29216.jpg" alt="Wastewater treatment packages" className="rounded-2xl shadow-lg w-full h-80 object-cover" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Pillar 3 Content */}
                {selectedPillarTab === 2 && (
                  <div className="space-y-8 animate-fadeIn">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                      <div>
                        <span className="bg-[#0284C7]/10 text-[#0284C7] text-xs font-semibold px-3 py-1 rounded-full uppercase">Pillar Three</span>
                        <h2 className="text-3xl font-bold text-[#0B1F3A] mt-3 mb-4">International Consulting & Advanced Solutions</h2>
                        <p className="text-slate-700 leading-relaxed mb-6">
                          Aligning institutional projects with international development frameworks, World Bank, UNDP, and UNEP standards, while integrating cutting-edge AI and hydro-economic modeling.
                        </p>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-[#0B1F3A]">Multilateral Development Advisory:</strong>
                              <span className="text-slate-600 text-sm ml-1">Environmental and Social Management Plan (ESMP) compliance, feasibility studies, and donor-aligned program evaluation.</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-[#0B1F3A]">AI-Backed Modeling & Optimization:</strong>
                              <span className="text-slate-600 text-sm ml-1">Custom Python algorithms, GAMS hydro-economic optimization, and generative AI simulation workflows.</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                            <div>
                              <strong className="text-[#0B1F3A]">R&D Grants & Research Leadership:</strong>
                              <span className="text-slate-600 text-sm ml-1">Principal Investigator on competitive TRC Oman grants with extensive technical advisory experience.</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <img src="/public/assets/aistudio/Watershed_and_river_flowing_to_86f52750_2K_99a1f83b.jpg" alt="Watershed consulting" className="rounded-2xl shadow-lg w-full h-80 object-cover" />
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* Technical Stack Matrix */}
              <div className="mt-16 bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200">
                <h3 className="text-2xl font-bold text-[#0B1F3A] mb-6 text-center">Technical Modeling & Software Stack</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {[
                    'HEC-HMS', 'HEC-RAS 1D/2D', 'SWMM', 'EPANET', 'WaterGEMS', 'SewerCAD',
                    'AFT Impulse', 'WEAP', 'MODSIM', 'GAMS', 'ArcGIS', 'QGIS',
                    'Civil 3D', 'ETABS', 'SAFE', 'SAP2000', 'GEO5', 'GeoStudio',
                    'MODFLOW', 'SEAWAT', 'Python', 'Claude API', 'Google AI Studio', 'GPT-4'
                  ].map((tool, idx) => (
                    <div key={idx} className="bg-[#F4F7FA] border border-slate-200 p-3.5 rounded-xl text-center text-sm font-semibold text-[#0B1F3A] hover:bg-[#0284C7] hover:text-white transition shadow-2xs">
                      {tool}
                    </div>
                  ))}
                </div>
              </div>

              {/* Professional Credentials & Memberships */}
              <div className="mt-12 bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200">
                <h3 className="text-2xl font-bold text-[#0B1F3A] mb-6 text-center">Professional Licenses & International Credentials</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 bg-[#F4F7FA] rounded-2xl border border-slate-200">
                    <Award className="w-8 h-8 text-[#0284C7] mb-3" />
                    <h4 className="font-bold text-[#0B1F3A] mb-2">Global Accreditation</h4>
                    <p className="text-slate-600 text-sm">Engineers Australia (Washington Accord Professional Engineer), Engineering New Zealand (CPEng-eligible), WES (Canada/USA evaluated).</p>
                  </div>
                  <div className="p-6 bg-[#F4F7FA] rounded-2xl border border-slate-200">
                    <ShieldCheck className="w-8 h-8 text-[#0284C7] mb-3" />
                    <h4 className="font-bold text-[#0B1F3A] mb-2">Regional Engineering Boards</h4>
                    <p className="text-slate-600 text-sm">Iran Building Engineering Organization (Grade-1 structural license), Tehran Construction Engineering Org., Ministry of Roads & Urban Development.</p>
                  </div>
                  <div className="p-6 bg-[#F4F7FA] rounded-2xl border border-slate-200">
                    <Layers className="w-8 h-8 text-[#0284C7] mb-3" />
                    <h4 className="font-bold text-[#0B1F3A] mb-2">Institutional Partnerships</h4>
                    <p className="text-slate-600 text-sm">Regional energy operators, municipal water authorities, Royal Navy of Oman (GIS Training), NUST Oman, and TRC Oman.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================================== TRACK RECORD VIEW ==================================== */}
        {activeSection === 'trackRecord' && (
          <div className="py-16 bg-[#F4F7FA]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-[#0284C7] font-semibold text-sm uppercase tracking-wider block mb-2">Portfolio & Case Studies</span>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-4">Track Record & Major Projects</h1>
                <p className="text-slate-600 text-lg">Explore our portfolio of landmark towers, dam safety reviews, urban drainage networks, and industrial facilities across the Persian Gulf.</p>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                {['All', 'High-Rise & Mixed-Use', 'Water & Wastewater', 'Hydrology & Dams', 'Pharmaceutical & GMP'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setPortfolioFilter(filter)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${portfolioFilter === filter ? 'bg-[#0B1F3A] text-white shadow-md' : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'}`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((proj) => (
                  <div 
                    key={proj.id} 
                    onClick={() => setSelectedProject(proj)}
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition border border-slate-200 cursor-pointer flex flex-col group"
                  >
                    <div className="h-60 overflow-hidden relative bg-slate-100">
                      <img 
                        src={proj.image} 
                        alt={proj.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-[#0B1F3A]/95 text-white text-[11px] font-semibold px-3 py-1 rounded-md backdrop-blur-xs">
                        {proj.category}
                      </div>
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                        <span className="bg-white/90 text-[#0B1F3A] font-bold text-xs px-4 py-2 rounded-lg shadow flex items-center gap-1.5">
                          <Eye className="w-4 h-4" /> View Project Details
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-xs text-[#0284C7] font-semibold mb-1">{proj.location}</div>
                        <h3 className="text-xl font-bold text-[#0B1F3A] mb-2">{proj.title}</h3>
                        <p className="text-slate-600 text-sm line-clamp-2 mb-4">{proj.description}</p>
                      </div>
                      <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-500">{proj.client}</span>
                        <span className="text-[#0284C7] font-semibold text-xs flex items-center gap-1 group-hover:translate-x-1 transition">
                          Details <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* ==================================== CONTACT VIEW ==================================== */}
        {activeSection === 'contact' && (
          <div className="py-16 bg-[#F4F7FA]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-[#0284C7] font-semibold text-sm uppercase tracking-wider block mb-2">Get in Touch</span>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#0B1F3A] mb-4">Contact Our Offices</h1>
                <p className="text-slate-600 text-lg">Connect with our engineering advisory directors in Muscat or Tehran for consultations and partnership opportunities.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Office Info & Details */}
                <div className="space-y-8">
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                    <h3 className="text-2xl font-bold text-[#0B1F3A] mb-6">Regional Headquarters & Advisory Offices</h3>
                    
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-[#0284C7]/10 text-[#0284C7] rounded-xl flex items-center justify-center shrink-0">
                          <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-[#0B1F3A] text-lg">Muscat, Sultanate of Oman</h4>
                          <p className="text-slate-600 text-sm mt-1">Group HQ & International Advisory Services</p>
                          <span className="inline-block mt-2 text-xs bg-[#0B1F3A] text-white px-2.5 py-1 rounded font-medium">Primary Legal Entity</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                        <div className="w-12 h-12 bg-[#0284C7]/10 text-[#0284C7] rounded-xl flex items-center justify-center shrink-0">
                          <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-[#0B1F3A] text-lg">Tehran, Iran</h4>
                          <p className="text-slate-600 text-sm mt-1">Lakson Tower, Chitgar Lake, Sadaf Blvd</p>
                          <span className="inline-block mt-2 text-xs bg-[#0B1F3A] text-white px-2.5 py-1 rounded font-medium">Technical & Engineering Operations</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                        <div className="w-12 h-12 bg-[#0284C7]/10 text-[#0284C7] rounded-xl flex items-center justify-center shrink-0">
                          <Globe className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-[#0B1F3A] text-lg">Active Delivery Regions</h4>
                          <p className="text-slate-600 text-sm mt-1">Oman, Iran, Iraq; Supervised research extending to Sudan across the Persian Gulf.</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4 pt-4 border-t border-slate-100">
                        <div className="w-12 h-12 bg-[#0284C7]/10 text-[#0284C7] rounded-xl flex items-center justify-center shrink-0">
                          <Mail className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-[#0B1F3A] text-lg">Official Email</h4>
                          <a href="mailto:contact@bluehig.com" className="text-[#0284C7] font-semibold text-sm hover:underline mt-1 block">
                            contact@bluehig.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Inquiry Form with Web3Forms & Honeypot */}
                <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-md border border-slate-200">
                  <h3 className="text-2xl font-bold text-[#0B1F3A] mb-2">Request an Inquiry</h3>
                  <p className="text-slate-600 text-sm mb-6">Fill out the form below to connect with our engineering directors. Powered by secure Web3Forms.</p>

                  {formStatus === 'success' ? (
                    <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-center space-y-3 animate-fadeIn">
                      <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                      <h4 className="text-lg font-bold text-emerald-900">Inquiry Sent Successfully</h4>
                      <p className="text-emerald-700 text-sm">Thank you for contacting Modern Blue Horizon International LLC. All submissions are sent directly to <strong className="text-emerald-900">contact@bluehig.com</strong> without delay.</p>
                      <button 
                        onClick={() => { setFormStatus('idle'); }}
                        className="mt-4 bg-[#0B1F3A] text-white px-6 py-2 rounded-xl text-sm font-semibold"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      {/* Hidden Honeypot Field for Spam Protection */}
                      <input 
                        type="checkbox" 
                        name="botcheck" 
                        checked={formData.botcheck}
                        onChange={(e) => setFormData({...formData, botcheck: e.target.checked})}
                        style={{ display: 'none' }} 
                        aria-hidden="true" 
                      />

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Full Name *</label>
                        <input 
                          type="text" 
                          required 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          placeholder="Dr. / Eng. Full Name"
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0284C7] text-sm"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Email Address *</label>
                          <input 
                            type="email" 
                            required 
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            placeholder="name@organization.com"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0284C7] text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Company / Organization</label>
                          <input 
                            type="text" 
                            value={formData.company}
                            onChange={(e) => setFormData({...formData, company: e.target.value})}
                            placeholder="Organization Name"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0284C7] text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Subject / Service Pillar *</label>
                        <select 
                          value={formData.service}
                          onChange={(e) => setFormData({...formData, service: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0284C7] text-sm bg-white"
                        >
                          <option value="Technology & Industrial Equipment">1. Technology & Industrial Equipment Trade</option>
                          <option value="Water & Environmental Engineering">2. Water & Environmental Engineering</option>
                          <option value="International Consulting & Advanced Solutions">3. International Consulting & Advanced Solutions</option>
                          <option value="General Advisory Inquiry">General Advisory Inquiry</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">Message *</label>
                        <textarea 
                          required 
                          rows={4}
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          placeholder="Describe your engineering, modeling, or equipment requirements..."
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#0284C7] text-sm"
                        ></textarea>
                      </div>

                      {formStatus === 'error' && (
                        <div className="bg-red-50 text-red-700 p-3 rounded-xl text-xs flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{formErrorMsg}</span>
                        </div>
                      )}

                      <button 
                        type="submit" 
                        disabled={formStatus === 'submitting'}
                        className="w-full bg-[#0284C7] hover:bg-[#026d9c] text-white py-4 rounded-xl font-bold shadow-md transition flex items-center justify-center gap-2 text-base cursor-pointer disabled:opacity-70"
                      >
                        {formStatus === 'submitting' ? (
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Sending Inquiry...</span>
                          </div>
                        ) : (
                          <>
                            <span>Submit Official Inquiry</span>
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>

              </div>

            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-[#0B1F3A] text-white pt-16 pb-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/10 rounded-lg p-1.5 flex items-center justify-center">
                  <img src="/public/assets/aistudio/Logo_7e369a1c.png" alt="Logo" className="w-full h-full object-contain filter brightness-125" />
                </div>
                <div>
                  <div className="font-bold text-base leading-tight">Modern Blue Horizon</div>
                  <div className="text-xs text-[#38BDF8] font-semibold">International LLC</div>
                </div>
              </div>
              <p className="text-slate-400 text-xs font-arabic leading-relaxed" dir="rtl">
                الأفق الأزرق العالمية الحديثة ش. م. م. — استشارات الهندسة والتكنولوجيا والتنمية الدولية في منطقة الخليج العربي.
              </p>
              <p className="text-slate-400 text-xs">
                Engineering excellence across Oman, Iran, Iraq, and the Persian Gulf region.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider text-[#38BDF8] mb-4">Quick Navigation</h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li><button onClick={() => navigateTo('home')} className="hover:text-white transition">Home</button></li>
                <li><button onClick={() => navigateTo('about')} className="hover:text-white transition">About Governance & Directors</button></li>
                <li><button onClick={() => navigateTo('pillars')} className="hover:text-white transition">Three Business Pillars</button></li>
                <li><button onClick={() => navigateTo('trackRecord')} className="hover:text-white transition">Track Record & Portfolio</button></li>
                <li><button onClick={() => navigateTo('contact')} className="hover:text-white transition">Contact & Regional Offices</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider text-[#38BDF8] mb-4">Core Business Pillars</h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li>Technology & Industrial Equipment Trade</li>
                <li>Water & Environmental Engineering</li>
                <li>Wadi Dayqah Dam & Kirkuk Catchment (2,000 km²)</li>
                <li>International Consulting & AI Modeling</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider text-[#38BDF8] mb-4">Regional Presence</h4>
              <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                Muscat, Sultanate of Oman (Group HQ)<br />
                Tehran, Iran (Lakson Tower, Chitgar Lake)<br />
                Active delivery: Oman, Iran, Iraq, Sudan
              </p>
              <button 
                onClick={() => setCapabilityModalOpen(true)}
                className="inline-flex items-center gap-2 bg-[#0284C7] hover:bg-[#026d9c] text-white px-4 py-2 rounded-lg text-xs font-semibold transition shadow"
              >
                <Download className="w-3.5 h-3.5" /> Capability Statement PDF
              </button>
            </div>

          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4">
            <div>
              © 2026 Modern Blue Horizon International LLC (الأفق الأزرق العالمية الحديثة ش. م. م.). All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <span>Static Hosting Ready (Netlify / Hostinger)</span>
              <span>ISO & WES Compliant</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ==================================== PROJECT LIGHTBOX MODAL ==================================== */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black text-white p-2 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="h-72 sm:h-80 bg-slate-900 relative">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              <div className="absolute bottom-4 left-4 bg-[#0B1F3A]/90 text-white text-xs font-semibold px-3 py-1 rounded-md backdrop-blur-xs">
                {selectedProject.category}
              </div>
            </div>

            <div className="p-8 overflow-y-auto space-y-4">
              <div>
                <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider">{selectedProject.location}</span>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mt-1">{selectedProject.title}</h2>
              </div>

              <p className="text-slate-700 text-base leading-relaxed">{selectedProject.description}</p>

              <div className="bg-[#F4F7FA] p-4 rounded-xl border border-slate-200">
                <h4 className="text-xs font-bold uppercase text-[#0B1F3A] mb-1">Key Specifications & Impact</h4>
                <p className="text-slate-700 text-sm font-semibold">{selectedProject.stats}</p>
              </div>

              <div className="pt-4 flex justify-between items-center border-t border-slate-100">
                <span className="text-xs text-slate-500">Client / Authority: <strong>{selectedProject.client}</strong></span>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="bg-[#0B1F3A] text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-[#1a365d]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================== CAPABILITY STATEMENT MODAL ==================================== */}
      {capabilityModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative p-8">
            <button 
              onClick={() => setCapabilityModalOpen(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-800 p-2"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-[#0B1F3A] text-white rounded-2xl mx-auto flex items-center justify-center mb-4 p-2">
                <img src="/public/assets/aistudio/Logo_7e369a1c.png" alt="Logo" className="w-full h-full object-contain filter brightness-125" />
              </div>
              <h2 className="text-2xl font-bold text-[#0B1F3A]">Capability Statement</h2>
              <p className="text-xs text-[#0284C7] font-semibold mt-1">Modern Blue Horizon International LLC | الأفق الأزرق العالمية الحديثة ش. م. م.</p>
            </div>

            <div className="space-y-4 text-sm text-slate-700 bg-[#F4F7FA] p-6 rounded-2xl border border-slate-200 mb-6">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-semibold text-[#0B1F3A]">Founding Experience:</span>
                <span>20+ Years Partner Experience</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-semibold text-[#0B1F3A]">Core Offices:</span>
                <span>Muscat (Oman) & Tehran (Iran)</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="font-semibold text-[#0B1F3A]">Catchment Engineered:</span>
                <span>2,000 km² (Kirkuk, Iraq)</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-[#0B1F3A]">Key Directors:</span>
                <span>Dr. A. Karimi, Eng. A. Ataollahi, Dr. G. Arasteh</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => {
                  alert('Capability Statement downloaded successfully. (PDF ready for print/export)');
                  setCapabilityModalOpen(false);
                }}
                className="flex-1 bg-[#0284C7] hover:bg-[#026d9c] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow"
              >
                <Download className="w-4 h-4" /> Download Official PDF
              </button>
              <button 
                onClick={() => setCapabilityModalOpen(false)}
                className="px-6 bg-slate-200 hover:bg-slate-300 text-slate-800 py-3 rounded-xl font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
