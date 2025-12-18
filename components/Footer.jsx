// components/Footer.jsx
import { 
  Gem, Shield, Zap, Globe, ChevronRight, 
  Twitter, Linkedin, Github, Instagram,
  Mail, Phone, MapPin, Clock,
  CheckCircle, Star, Award, Lock
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0B0F] border-t border-white/5 mt-auto">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute bottom-0 left-0 w-[500px] h-[300px] bg-[#00E5FF] opacity-10 blur-[150px]"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-[#7B61FF] opacity-10 blur-[150px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Company Info - Larger Column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00E5FF] to-[#7B61FF] blur-xl opacity-60"></div>
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#7B61FF] p-[2px]">
                  <div className="w-full h-full bg-[#0A0B0F] rounded-xl flex items-center justify-center">
                    <Gem className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#00E5FF] to-[#7B61FF] bg-clip-text text-transparent">
                FlexFlow
              </h3>
            </div>
            
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              Next-generation financial platform for India's gig economy. 
              Smart savings, instant insights, and complete control over your earnings.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full flex items-center gap-2">
                <Shield className="w-3 h-3 text-green-400" />
                <span className="text-xs text-green-400 font-medium">RBI Compliant</span>
              </div>
              <div className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center gap-2">
                <Lock className="w-3 h-3 text-blue-400" />
                <span className="text-xs text-blue-400 font-medium">Bank-Grade Security</span>
              </div>
              <div className="px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/20 rounded-full flex items-center gap-2">
                <Award className="w-3 h-3 text-yellow-400" />
                <span className="text-xs text-yellow-400 font-medium">ISO 27001</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-[#00E5FF] rounded-lg blur-md opacity-0 group-hover:opacity-50 transition-all"></div>
                <div className="relative w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center group-hover:border-[#00E5FF]/50 transition-all">
                  <Twitter className="w-4 h-4 text-white/50 group-hover:text-[#00E5FF] transition-colors" />
                </div>
              </a>
              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-[#00E5FF] rounded-lg blur-md opacity-0 group-hover:opacity-50 transition-all"></div>
                <div className="relative w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center group-hover:border-[#00E5FF]/50 transition-all">
                  <Linkedin className="w-4 h-4 text-white/50 group-hover:text-[#00E5FF] transition-colors" />
                </div>
              </a>
              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-[#00E5FF] rounded-lg blur-md opacity-0 group-hover:opacity-50 transition-all"></div>
                <div className="relative w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center group-hover:border-[#00E5FF]/50 transition-all">
                  <Github className="w-4 h-4 text-white/50 group-hover:text-[#00E5FF] transition-colors" />
                </div>
              </a>
              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-[#00E5FF] rounded-lg blur-md opacity-0 group-hover:opacity-50 transition-all"></div>
                <div className="relative w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center group-hover:border-[#00E5FF]/50 transition-all">
                  <Instagram className="w-4 h-4 text-white/50 group-hover:text-[#00E5FF] transition-colors" />
                </div>
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#00E5FF]" />
              Products
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/50 hover:text-[#00E5FF] text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Smart Vault
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-[#00E5FF] text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Goal Tracker
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-[#00E5FF] text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  AI Insights
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-[#00E5FF] text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Auto-Save
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-[#00E5FF] text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Analytics
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#7B61FF]" />
              Resources
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/50 hover:text-[#7B61FF] text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-[#7B61FF] text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  API Docs
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-[#7B61FF] text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-[#7B61FF] text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Community
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-[#7B61FF] text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Status
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-400" />
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/50 hover:text-yellow-400 text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-yellow-400 text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-yellow-400 text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Press Kit
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-yellow-400 text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Partners
                </a>
              </li>
              <li>
                <a href="#" className="text-white/50 hover:text-yellow-400 text-sm transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Card */}
        <div className="mb-12">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00E5FF]/20 via-[#7B61FF]/20 to-[#00E5FF]/20 rounded-2xl blur-xl"></div>
            <div className="relative bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#00E5FF]/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#00E5FF]" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40">Email</p>
                    <p className="text-sm text-white">support@flexflow.in</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#7B61FF]/10 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#7B61FF]" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40">Phone</p>
                    <p className="text-sm text-white">1800-FLEXFLOW</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40">Location</p>
                    <p className="text-sm text-white">Mumbai, India</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40">Support</p>
                    <p className="text-sm text-white">24/7 Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <p className="text-sm text-white/40">
                © 2024 FlexFlow. All rights reserved.
              </p>
              <div className="hidden md:flex items-center gap-4">
                <span className="text-white/20">•</span>
                <a href="#" className="text-sm text-white/40 hover:text-[#00E5FF] transition-colors">
                  Privacy Policy
                </a>
                <span className="text-white/20">•</span>
                <a href="#" className="text-sm text-white/40 hover:text-[#00E5FF] transition-colors">
                  Terms of Service
                </a>
                <span className="text-white/20">•</span>
                <a href="#" className="text-sm text-white/40 hover:text-[#00E5FF] transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-white/40">All systems operational</span>
              </div>
              <div className="text-sm text-white/40 flex items-center gap-1">
                Made with 
                <span className="text-red-400 animate-pulse">❤️</span>
                in India
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}